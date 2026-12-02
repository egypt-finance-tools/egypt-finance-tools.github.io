// js/datepicker.js - Hybrid date picker
// Mobile: calendar grid by default, tap the month/year header to switch to a scroll wheel.
// Desktop: calendar popup with typed input.
// v3.0 - Hybrid mobile picker (builds on v2.0: AbortController cleanup, accessibility, pointer events)

(function () {
    'use strict';

    // ═══════════════════════════════════════════════════════════════════════════
    // CONSTANTS & STATE
    // ═══════════════════════════════════════════════════════════════════════════

    const DEFAULT_ITEM_HEIGHT = 44; // Fallback if measurement fails
    const VISIBLE_ITEMS = 5;
    const YEAR_RANGE = [2000, 2099];

    // State variables
    let currentLang = 'en';
    let pickerModal = null;
    let onConfirmCallback = null;
    let selectedDate = new Date();
    let launcherElement = null; // #8: Track which element opened the picker
    let isPickerOpen = false;   // #8: Guard against double-open

    // #1 & #3: AbortController map + date constraints
    const columnAbortControllers = new Map();
    let minDate = null;
    let maxDate = null;

    // #5: Cached item heights per column
    const columnItemHeights = new Map();

    /**
     * Identifies the optimal element to receive restored focus on modal close.
     * Prefers explicit trigger buttons over form inputs to avoid triggering mobile keyboards.
     */
    function resolveLauncherElement(inputEl, options = {}) {
        if (options && options.launcher && typeof options.launcher.focus === 'function') {
            return options.launcher;
        }
        if (document.activeElement && (document.activeElement.tagName === 'BUTTON' || document.activeElement.getAttribute('role') === 'button')) {
            return document.activeElement;
        }
        if (inputEl && inputEl.parentElement) {
            const siblingBtn = inputEl.parentElement.querySelector('button');
            if (siblingBtn) return siblingBtn;
        }
        return inputEl;
    }

    /**
     * Restores focus safely on modal close without triggering mobile virtual keyboards.
     */
    function restoreFocusToLauncher() {
        if (!launcherElement) return;
        const target = launcherElement;
        launcherElement = null;

        const isInput = (typeof HTMLInputElement !== 'undefined' && target instanceof HTMLInputElement) ||
                        (typeof HTMLTextAreaElement !== 'undefined' && target instanceof HTMLTextAreaElement);
        const isTouchOrMobile = window.innerWidth < 768 || (window.matchMedia && window.matchMedia('(pointer: coarse)').matches);

        // Never focus text/numeric inputs on touch/mobile devices as it opens the virtual keyboard
        if (isInput && isTouchOrMobile) {
            const siblingBtn = target.parentElement?.querySelector('button');
            if (siblingBtn && typeof siblingBtn.focus === 'function') {
                try { siblingBtn.focus({ preventScroll: true }); } catch (_) {}
            } else if (document.activeElement && typeof document.activeElement.blur === 'function') {
                document.activeElement.blur();
            }
            return;
        }

        if (typeof target.focus === 'function') {
            try {
                target.focus({ preventScroll: true });
            } catch (_) {
                target.focus();
            }
        }
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // TRANSLATION HELPERS
    // ═══════════════════════════════════════════════════════════════════════════

    function getMonthNames(lang) {
        if (typeof txt !== 'undefined' && txt[lang]?.monthNames) {
            return txt[lang].monthNames;
        }
        return lang === 'ar'
            ? ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"]
            : ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    }

    function getDayNamesShort(lang) {
        if (typeof txt !== 'undefined' && txt[lang]?.dayNamesShort) {
            return txt[lang].dayNamesShort;
        }
        return lang === 'ar'
            ? ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"]
            : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    }

    function getTranslation(key) {
        if (typeof t === 'function') {
            return t(currentLang, key);
        }
        const fallbacks = {
            confirmDate: currentLang === 'ar' ? 'تأكيد' : 'Confirm',
            cancelDate: currentLang === 'ar' ? 'إلغاء' : 'Cancel',
            todayDate: currentLang === 'ar' ? 'اليوم' : 'Today',
            lblYear: currentLang === 'ar' ? 'السنة' : 'Year',
            lblMonth: currentLang === 'ar' ? 'الشهر' : 'Month',
            lblDay: currentLang === 'ar' ? 'اليوم' : 'Day',
            lblDayOfWeek: currentLang === 'ar' ? 'اليوم في الأسبوع' : 'Day of Date',
            selectDate: currentLang === 'ar' ? 'اختر التاريخ' : 'Select date',
            clearDate: currentLang === 'ar' ? 'مسح' : 'Clear',
            prevMonth: currentLang === 'ar' ? 'الشهر السابق' : 'Previous month',
            nextMonth: currentLang === 'ar' ? 'الشهر التالي' : 'Next month',
            switchToWheel: currentLang === 'ar' ? 'اختر الشهر والسنة' : 'Choose month and year',
            switchToCalendar: currentLang === 'ar' ? 'عرض التقويم' : 'Show calendar',
            invalidDateHint: currentLang === 'ar' ? 'تاريخ غير صحيح. استخدم يوم/شهر/سنة.' : 'Invalid date. Use DD/MM/YYYY.',
            dateRangeHint: currentLang === 'ar' ? 'التاريخ يجب أن يكون بين {min} و {max}.' : 'Date must be between {min} and {max}.'
        };
        return fallbacks[key] || key;
    }

    function getDayNamesFull(lang) {
        if (typeof txt !== 'undefined' && txt[lang]?.dayNamesFull) {
            return txt[lang].dayNamesFull;
        }
        return lang === 'ar'
            ? ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"]
            : ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // SHARED UTILITIES (used by both desktop and mobile renderers)
    // ═══════════════════════════════════════════════════════════════════════════





    function isPointerFine() {
        return matchMedia('(pointer: fine)').matches &&
            !matchMedia('(pointer: coarse)').matches;
    }

    function getFirstDayOfWeek() {
        // Always start with Sunday (0) for consistent UX (correct for
        // Egypt); the parameter was ignored, so it is dropped.
        return 0;
    }


    // ═══════════════════════════════════════════════════════════════════════════
    // DATE UTILITIES
    // ═══════════════════════════════════════════════════════════════════════════

    function getDaysInMonth(year, month) {
        return new Date(year, month + 1, 0).getDate();
    }

    function getDayName(year, month, day) {
        const date = new Date(year, month, day);
        const dayIndex = date.getDay();
        return getDayNamesShort(currentLang)[dayIndex];
    }


    // #3: Check if a date is within min/max bounds
    function isDateInRange(year, month, day) {
        const date = new Date(year, month, day);
        if (minDate && date < minDate) return false;
        if (maxDate && date > maxDate) return false;
        return true;
    }

    // #3: Clamp date to min/max range
    function clampDateToRange(date) {
        if (minDate && date < minDate) return new Date(minDate);
        if (maxDate && date > maxDate) return new Date(maxDate);
        return date;
    }

    // #5: Dynamically measure item height
    function measureItemHeight(scrollEl) {
        const item = scrollEl.querySelector('.date-picker-item:not(.padding)');
        if (item) {
            const height = item.getBoundingClientRect().height;
            if (height > 0) return height;
        }
        return DEFAULT_ITEM_HEIGHT;
    }

    function getItemHeight(columnId) {
        return columnItemHeights.get(columnId) || DEFAULT_ITEM_HEIGHT;
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // MODAL CREATION
    // ═══════════════════════════════════════════════════════════════════════════

    function createPickerModal() {
        const backdrop = document.createElement('div');
        backdrop.className = 'date-picker-backdrop';
        backdrop.id = 'date-picker-backdrop';

        const modal = document.createElement('div');
        modal.className = 'date-picker-modal';
        modal.id = 'date-picker-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-labelledby', 'date-picker-title');

        const isRTL = document.documentElement.dir === 'rtl';

        modal.innerHTML = `
            <div class="date-picker-drag-handle md:hidden" aria-hidden="true">
                <div class="w-12 h-1.5 bg-gray-300 dark:bg-gray-600 rounded-full mx-auto"></div>
            </div>
            <div class="date-picker-header">
                <button type="button" class="date-picker-btn cancel" id="date-picker-cancel">
                    ${getTranslation('cancelDate')}
                </button>
                <button type="button" class="date-picker-btn today" id="date-picker-today">
                    ${getTranslation('todayDate')}
                </button>
                <button type="button" class="date-picker-btn confirm" id="date-picker-confirm">
                    ${getTranslation('confirmDate')}
                </button>
            </div>
            <div class="date-picker-title-bar">
                <span class="date-picker-title" id="date-picker-title" aria-live="polite"></span>
            </div>
            <div class="mdp-nav" id="mdp-nav" data-view="calendar" dir="ltr">
                <button type="button" class="mdp-nav-btn" id="mdp-prev" aria-label="${getTranslation('prevMonth')}">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
                </button>
                <button type="button" class="mdp-view-toggle" id="mdp-view-toggle" aria-expanded="false" aria-label="${getTranslation('switchToWheel')}">
                    <span id="mdp-nav-text"></span>
                    <svg class="mdp-chevron" viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M7 10l5 5 5-5z"/></svg>
                </button>
                <button type="button" class="mdp-nav-btn" id="mdp-next" aria-label="${getTranslation('nextMonth')}">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
                </button>
            </div>
            <div class="date-picker-body">
                <div class="mdp-calendar-view" id="mdp-calendar-view" dir="ltr">
                    <div class="mdp-weekdays" id="mdp-weekdays"></div>
                    <div class="mdp-grid" id="mdp-grid" role="grid"></div>
                </div>
                <div class="mdp-wheel-view" id="mdp-wheel-view" hidden>
                    <div class="date-picker-highlight" aria-hidden="true"></div>
                    <div class="date-picker-columns ${isRTL ? 'rtl' : 'ltr'}">
                        <div class="date-picker-column" id="col-day" data-type="day" tabindex="0" role="listbox" aria-label="${getTranslation('lblDay')}">
                            <div class="date-picker-scroll" id="scroll-day"></div>
                        </div>
                        <div class="date-picker-column" id="col-month" data-type="month" tabindex="0" role="listbox" aria-label="${getTranslation('lblMonth')}">
                            <div class="date-picker-scroll" id="scroll-month"></div>
                        </div>
                        <div class="date-picker-column" id="col-year" data-type="year" tabindex="0" role="listbox" aria-label="${getTranslation('lblYear')}">
                            <div class="date-picker-scroll" id="scroll-year"></div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        backdrop.appendChild(modal);
        document.body.appendChild(backdrop);

        // ─────────────────────────────────────────────────────────────────────
        // MODAL-LEVEL EVENT LISTENERS (permanent, attached once)
        // ─────────────────────────────────────────────────────────────────────

        backdrop.addEventListener('click', (e) => {
            if (e.target === backdrop) closePicker(false);
        });

        // Prevent background scrolling while the mobile modal is open
        backdrop.addEventListener('touchmove', (e) => {
            if (e.target === backdrop) {
                if (e.cancelable) e.preventDefault();
                return;
            }
            const isScrollable = e.target.closest('.date-picker-column');
            if (!isScrollable && e.cancelable) {
                e.preventDefault();
            }
        }, { passive: false });

        document.getElementById('date-picker-cancel').addEventListener('click', () => closePicker(false));
        document.getElementById('date-picker-confirm').addEventListener('click', () => closePicker(true));
        document.getElementById('date-picker-today').addEventListener('click', () => {
            if (typeof haptic !== 'undefined') haptic('medium');
            selectToday();
        });

        // #4: Escape to close + focus trap
        modal.addEventListener('keydown', handleModalKeydown);

        // Swipe-to-close gesture handling
        setupSwipeToClose(modal);

        return backdrop;
    }

    // #4: Modal keyboard handler (Escape, Tab trap)
    function handleModalKeydown(e) {
        if (e.key === 'Escape') {
            e.preventDefault();
            e.stopPropagation(); // Prevent bubbling to app's global Escape handler
            closePicker(false);
            return;
        }

        // Focus trap: Tab cycles within modal
        if (e.key === 'Tab') {
            const modal = document.getElementById('date-picker-modal');
            const focusables = Array.from(modal.querySelectorAll('button, [tabindex="0"]'))
                .filter(el => !el.disabled && !el.closest('[hidden]'));
            if (focusables.length === 0) return;
            const first = focusables[0];
            const last = focusables[focusables.length - 1];

            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        }
    }

    function setupSwipeToClose(modal) {
        let swipeStartY = 0;
        let swipeCurrentY = 0;
        let isSwipeDragging = false;
        // F15 (audit §5): a boolean tracks whether a swipe is in progress.
        // The old `swipeStartY === 0` sentinel mistook a touch legitimately
        // starting at y=0 for "not tracking".
        let isTracking = false;

        const resetSwipe = () => {
            swipeStartY = 0;
            swipeCurrentY = 0;
            isSwipeDragging = false;
            isTracking = false;
            modal.style.transition = '';
            modal.style.transform = '';
        };

        modal.addEventListener('touchstart', (e) => {
            if (window.innerWidth >= 768) return;
            const target = e.target;
            const header = modal.querySelector('.date-picker-header');
            const dragHandle = modal.querySelector('.date-picker-drag-handle');
            if (!header.contains(target) && !dragHandle?.contains(target)) return;

            swipeStartY = e.touches[0].clientY;
            swipeCurrentY = swipeStartY;
            isSwipeDragging = false;
            isTracking = true;
            modal.style.transition = 'none';
        }, { passive: true });

        modal.addEventListener('touchmove', (e) => {
            if (window.innerWidth >= 768) return;
            if (!isTracking) return;

            swipeCurrentY = e.touches[0].clientY;
            const diff = swipeCurrentY - swipeStartY;

            if (diff > 25) {
                isSwipeDragging = true;
                if (e.cancelable) e.preventDefault();
                modal.style.transform = `translateY(${diff}px)`;
            }
        }, { passive: false });

        // F15 (audit §5): an interrupted touch (incoming call, alert,
        // gesture takeover) must reset the swipe state instead of leaving
        // a stale transform behind.
        modal.addEventListener('touchcancel', () => {
            if (window.innerWidth >= 768) return;
            resetSwipe();
        }, { passive: true });

        modal.addEventListener('touchend', () => {
            if (window.innerWidth >= 768) return;
            if (!isTracking) return;
            if (!isSwipeDragging) {
                resetSwipe();
                return;
            }

            const diff = swipeCurrentY - swipeStartY;

            if (diff > 100) {
                modal.style.transition = 'transform 0.3s ease-out';
                modal.style.transform = 'translateY(100%)';
                if (typeof haptic !== 'undefined') haptic('light');
                setTimeout(() => {
                    closePicker(false, true);
                    modal.style.transform = '';
                    modal.style.transition = '';
                }, 300);
            } else {
                modal.style.transition = 'transform 0.3s ease-out';
                modal.style.transform = '';
            }

            isSwipeDragging = false;
            isTracking = false;
            swipeStartY = 0;
        });
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // COLUMN POPULATION (with AbortController cleanup)
    // ═══════════════════════════════════════════════════════════════════════════

    // #1 & #6: Unified, leak-free column population
    function populateColumn(scrollEl, items, selectedIndex, onSelect, options = {}) {
        const columnEl = scrollEl.parentElement;
        const columnId = columnEl.id;

        // #1: Abort any existing listeners for this column
        if (columnAbortControllers.has(columnId)) {
            columnAbortControllers.get(columnId).abort();
        }
        const controller = new AbortController();
        columnAbortControllers.set(columnId, controller);
        const signal = controller.signal;

        // Clear content
        scrollEl.innerHTML = '';

        const fragment = document.createDocumentFragment();

        // Add padding items for scroll centering
        const paddingCount = Math.floor(VISIBLE_ITEMS / 2);

        for (let i = 0; i < paddingCount; i++) {
            const padItem = document.createElement('div');
            padItem.className = 'date-picker-item padding';
            fragment.appendChild(padItem);
        }

        // #4: Add items with proper ARIA semantics
        items.forEach((item, index) => {
            const itemEl = document.createElement('div');
            itemEl.className = 'date-picker-item';
            itemEl.textContent = item.label;
            itemEl.dataset.value = item.value;
            itemEl.dataset.index = index;
            itemEl.id = `${columnId}-option-${index}`;
            itemEl.setAttribute('role', 'option');
            itemEl.setAttribute('aria-selected', index === selectedIndex ? 'true' : 'false');

            // #3: Mark disabled items
            if (item.disabled) {
                itemEl.classList.add('disabled');
                itemEl.setAttribute('aria-disabled', 'true');
            }

            fragment.appendChild(itemEl);
        });

        for (let i = 0; i < paddingCount; i++) {
            const padItem = document.createElement('div');
            padItem.className = 'date-picker-item padding';
            fragment.appendChild(padItem);
        }

        scrollEl.appendChild(fragment);

        // #5: Measure actual item height & Align Scroll (Fix #1 & #2)
        // Ensure snap is enabled initially
        columnEl.style.scrollSnapType = 'y mandatory';
        columnEl.style.scrollBehavior = 'auto';

        requestAnimationFrame(() => {
            const measuredHeight = measureItemHeight(scrollEl);
            columnItemHeights.set(columnId, measuredHeight);
            // Precise alignment using valid height
            columnEl.scrollTop = selectedIndex * measuredHeight;
        });

        // ─────────────────────────────────────────────────────────────────────
        // INPUT-AWARE SNAPPING: Disable snap during active input, snap on idle
        // ─────────────────────────────────────────────────────────────────────

        let isInteracting = false;
        let idleSnapTimer = null;
        let keyboardTargetIndex = selectedIndex;
        let lastHapticIndex = selectedIndex;

        function beginInteraction() {
            isInteracting = true;
            clearTimeout(idleSnapTimer);
            // Disable snap while user is driving the scroll
            columnEl.style.scrollSnapType = 'none';
            columnEl.style.scrollBehavior = 'auto';
        }

        function endInteractionAndSnap() {
            if (signal.aborted) return;
            isInteracting = false;

            const h = getItemHeight(columnId);
            const rawIndex = Math.round(columnEl.scrollTop / h);
            let finalIndex = Math.max(0, Math.min(rawIndex, items.length - 1));

            // Skip disabled items (search nearest enabled)
            if (items[finalIndex]?.disabled) {
                let up = finalIndex - 1, down = finalIndex + 1, found = -1;
                while (up >= 0 || down < items.length) {
                    if (up >= 0 && !items[up].disabled) { found = up; break; }
                    if (down < items.length && !items[down].disabled) { found = down; break; }
                    up--; down++;
                }
                if (found !== -1) finalIndex = found;
            }

            // Update keyboard target
            keyboardTargetIndex = finalIndex;

            // Re-enable snap AFTER instant scroll (avoids animation fighting)
            columnEl.style.scrollBehavior = 'auto';
            columnEl.scrollTo({ top: finalIndex * h, behavior: 'auto' });
            columnEl.style.scrollSnapType = 'y mandatory';

            // Commit selection once
            if (onSelect && !items[finalIndex]?.disabled) {
                onSelect(items[finalIndex].value, finalIndex);
            }
        }

        function scheduleIdleSnap(delay = 140) {
            clearTimeout(idleSnapTimer);
            idleSnapTimer = setTimeout(endInteractionAndSnap, delay);
        }

        // ─────────────────────────────────────────────────────────────────────
        // POINTER EVENTS (replaces mouse events, unifies mouse+touch+stylus)
        // ─────────────────────────────────────────────────────────────────────

        let isDragging = false;
        let startY;
        let startScrollTop;
        let lastY;
        let lastTime = 0;

        columnEl.addEventListener('pointerdown', (e) => {
            if (e.button !== 0) return;

            beginInteraction();
            isDragging = true;
            startY = e.clientY;
            lastY = startY;
            lastTime = Date.now();
            startScrollTop = columnEl.scrollTop;

            columnEl.setPointerCapture(e.pointerId);
            columnEl.style.cursor = 'grabbing';
            columnEl.focus();

            e.preventDefault();
        }, { signal });

        columnEl.addEventListener('pointermove', (e) => {
            if (!isDragging) return;

            const y = e.clientY;
            const now = Date.now();

            const walk = (y - startY) * 1.5;
            columnEl.scrollTop = startScrollTop - walk;

            lastY = y;
            lastTime = now;
        }, { signal });

        columnEl.addEventListener('pointerup', (e) => {
            if (!isDragging) return;

            isDragging = false;
            columnEl.releasePointerCapture(e.pointerId);
            columnEl.style.cursor = 'grab';

            // One controlled snap (no inertia - cleaner UX)
            endInteractionAndSnap();
        }, { signal });

        columnEl.addEventListener('pointercancel', (e) => {
            if (isDragging) {
                isDragging = false;
                columnEl.releasePointerCapture(e.pointerId);
                columnEl.style.cursor = 'grab';
                endInteractionAndSnap();
            }
        }, { signal });

        // ─────────────────────────────────────────────────────────────────────
        // WHEEL EVENT HANDLER
        // ─────────────────────────────────────────────────────────────────────

        columnEl.addEventListener('wheel', (e) => {
            e.preventDefault();
            beginInteraction();

            const h = getItemHeight(columnId);
            const maxScroll = Math.max(0, (items.length - 1) * h);
            columnEl.scrollTop = Math.max(0, Math.min(columnEl.scrollTop + e.deltaY, maxScroll));

            scheduleIdleSnap(240); // Longer delay for trackpads
        }, { passive: false, signal });

        // ─────────────────────────────────────────────────────────────────────
        // KEYBOARD SUPPORT
        // ─────────────────────────────────────────────────────────────────────

        columnEl.addEventListener('keydown', (e) => {
            const h = getItemHeight(columnId);

            if (e.key === 'Escape') {
                e.preventDefault();
                e.stopPropagation();
                closePicker(false);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                e.stopPropagation();
                keyboardTargetIndex = Math.max(0, keyboardTargetIndex - 1);
                columnEl.scrollTo({ top: keyboardTargetIndex * h, behavior: 'auto' });
                scheduleIdleSnap(200);
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                e.stopPropagation();
                keyboardTargetIndex = Math.min(items.length - 1, keyboardTargetIndex + 1);
                columnEl.scrollTo({ top: keyboardTargetIndex * h, behavior: 'auto' });
                scheduleIdleSnap(200);
            } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
                e.preventDefault();
                e.stopPropagation();
                // RTL-aware navigation
                const isRTL = document.documentElement.dir === 'rtl';
                const goPrev = (e.key === 'ArrowLeft' && !isRTL) || (e.key === 'ArrowRight' && isRTL);
                const target = goPrev ? columnEl.previousElementSibling : columnEl.nextElementSibling;
                if (target && target.getAttribute('tabindex') === '0') target.focus();
            } else if (e.key === 'Enter') {
                e.preventDefault();
                e.stopPropagation();
                closePicker(true);
            }
        }, { signal });

        // Sync keyboardTargetIndex when scroll ends
        columnEl.addEventListener('scrollend', () => {
            const h = getItemHeight(columnId);
            keyboardTargetIndex = Math.round(columnEl.scrollTop / h);
        }, { signal });

        // ─────────────────────────────────────────────────────────────────────
        // SCROLL HANDLER (haptic + aria only; snap is handled by idle timer)
        // ─────────────────────────────────────────────────────────────────────

        columnEl.addEventListener('scroll', () => {
            const h = getItemHeight(columnId);
            const currentIndex = Math.round(columnEl.scrollTop / h);
            const clampedIndex = Math.max(0, Math.min(currentIndex, items.length - 1));

            // Haptic feedback when passing through a new item
            if (clampedIndex !== lastHapticIndex) {
                if (typeof haptic !== 'undefined') haptic('light');
                lastHapticIndex = clampedIndex;

                // Update aria-selected
                scrollEl.querySelectorAll('[role="option"]').forEach((opt, i) => {
                    opt.setAttribute('aria-selected', i === clampedIndex ? 'true' : 'false');
                });
                columnEl.setAttribute('aria-activedescendant', `${columnId}-option-${clampedIndex}`);
            }

            // Guard: do NOT snap while user is interacting
            if (isInteracting) return;

            // Safety snap for programmatic scrolls (e.g., initial load)
            scheduleIdleSnap(120);
        }, { passive: true, signal });
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // COLUMN UPDATE FUNCTIONS
    // ═══════════════════════════════════════════════════════════════════════════

    function updateDayColumn() {
        const year = selectedDate.getFullYear();
        const month = selectedDate.getMonth();
        const daysInMonth = getDaysInMonth(year, month);
        let currentDay = selectedDate.getDate();

        if (currentDay > daysInMonth) {
            currentDay = daysInMonth;
            selectedDate.setDate(currentDay);
        }

        const days = [];
        for (let d = 1; d <= daysInMonth; d++) {
            const isDisabled = !isDateInRange(year, month, d);
            days.push({
                label: datePadSegment(String(d), 2),
                value: d,
                disabled: isDisabled
            });
        }

        const scrollEl = document.getElementById('scroll-day');
        populateColumn(scrollEl, days, currentDay - 1, (value) => {
            selectedDate.setDate(value);
            updateTitle();
        });
    }

    function populateMonthColumn() {
        const monthNames = getMonthNames(currentLang);
        const year = selectedDate.getFullYear();

        const months = monthNames.map((name, i) => {
            // #3: Check if any day in this month is selectable
            let isDisabled = false;
            if (minDate || maxDate) {
                const monthStart = new Date(year, i, 1);
                const monthEnd = new Date(year, i + 1, 0);
                if (minDate && monthEnd < minDate) isDisabled = true;
                if (maxDate && monthStart > maxDate) isDisabled = true;
            }
            return { label: name, value: i, disabled: isDisabled };
        });

        const scrollEl = document.getElementById('scroll-month');
        populateColumn(scrollEl, months, selectedDate.getMonth(), (value) => {
            const currentDay = selectedDate.getDate();
            selectedDate.setDate(1);
            selectedDate.setMonth(value);
            const maxDays = getDaysInMonth(selectedDate.getFullYear(), selectedDate.getMonth());
            selectedDate.setDate(Math.min(currentDay, maxDays));

            // Fix #8: Smart clamp day to valid range
            selectedDate = clampDateToRange(selectedDate);

            updateDayColumn();
            updateTitle();
        });
    }

    function populateYearColumn() {
        const years = [];
        for (let y = YEAR_RANGE[0]; y <= YEAR_RANGE[1]; y++) {
            // #3: Check if this year has any selectable dates
            let isDisabled = false;
            if (minDate || maxDate) {
                const yearStart = new Date(y, 0, 1);
                const yearEnd = new Date(y, 11, 31);
                if (minDate && yearEnd < minDate) isDisabled = true;
                if (maxDate && yearStart > maxDate) isDisabled = true;
            }
            years.push({ label: String(y), value: y, disabled: isDisabled });
        }

        const currentYearIndex = selectedDate.getFullYear() - YEAR_RANGE[0];

        const scrollEl = document.getElementById('scroll-year');
        populateColumn(scrollEl, years, currentYearIndex, (value) => {
            const currentDay = selectedDate.getDate();
            selectedDate.setDate(1);
            selectedDate.setFullYear(value);
            const maxDays = getDaysInMonth(selectedDate.getFullYear(), selectedDate.getMonth());
            selectedDate.setDate(Math.min(currentDay, maxDays));

            // Fix #8: Smart clamp day to valid range
            selectedDate = clampDateToRange(selectedDate);

            updateDayColumn();
            updateTitle();
        });
    }

    function updateTitle() {
        const titleEl = document.getElementById('date-picker-title');
        if (titleEl) {
            const y = selectedDate.getFullYear();
            const dayName = getDayName(y, selectedDate.getMonth(), selectedDate.getDate());
            titleEl.textContent = `${dayName}, ${formatDisplayDate(selectedDate)}`;
        }
        updateMobileNavLabel();
    }

    function selectToday() {
        GridController.goToToday();

        if (mobileView === 'wheel') {
            populateYearColumn();
            populateMonthColumn();
            updateDayColumn();
        } else {
            renderMobileCalendar();
        }
        updateTitle();
        if (mobileView !== 'wheel') focusActiveMobileTarget();
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // MOBILE HYBRID PICKER - calendar grid view + wheel view
    // ═══════════════════════════════════════════════════════════════════════════

    let mobileView = 'calendar';          // 'calendar' | 'wheel'
    let mobileCalAbort = null;            // AbortController for grid/nav listeners

    function isSameDay(a, b) {
        return !!a && !!b &&
            a.getFullYear() === b.getFullYear() &&
            a.getMonth() === b.getMonth() &&
            a.getDate() === b.getDate();
    }

    // Thin shell entry: the controller owns the grid model; this only paints it.
    function renderMobileCalendar(direction = null) {
        paintMobileCalendar(GridController.computeGrid(), direction);
    }

    function paintMobileCalendar(data, direction = null) {
        const gridEl = document.getElementById('mdp-grid');
        const weekdaysEl = document.getElementById('mdp-weekdays');
        if (!gridEl || !weekdaysEl) return;

        const monthNames = getMonthNames(currentLang);
        const dayNamesFull = getDayNamesFull(currentLang);

        let weekdaysHTML = '';
        for (let i = 0; i < 7; i++) {
            weekdaysHTML += `<div class="mdp-weekday" aria-hidden="true">${data.weekdayLabels[i]}</div>`;
        }
        weekdaysEl.innerHTML = weekdaysHTML;

        const cells = data.cells;

        // Ensure exactly one cell is tabbable: the active one, else selected, else first enabled in-month day
        let tabbableIndex = cells.findIndex(c => isSameDay(c.date, data.activeDate));
        if (tabbableIndex === -1) tabbableIndex = cells.findIndex(c => c.isSelected);
        if (tabbableIndex === -1) tabbableIndex = cells.findIndex(c => c.isInMonth && !c.isDisabled);

        let html = '';
        cells.forEach((cell, i) => {
            const classes = ['mdp-day'];
            if (!cell.isInMonth) classes.push('outside-month');
            if (cell.isToday) classes.push('today');
            if (cell.isSelected) classes.push('selected');
            if (cell.isDisabled) classes.push('disabled');
            const label = `${dayNamesFull[cell.date.getDay()]}, ${cell.day} ${monthNames[cell.date.getMonth()]} ${cell.date.getFullYear()}`;
            html += `<div class="${classes.join(' ')}" role="gridcell"
                data-date="${formatISODate(cell.date)}"
                tabindex="${i === tabbableIndex ? '0' : '-1'}"
                aria-label="${label}"
                aria-selected="${cell.isSelected}"
                ${cell.isDisabled ? 'aria-disabled="true"' : ''}>${cell.day}</div>`;
        });
        gridEl.innerHTML = html;

        // Subtle slide animation when changing month (CSS honours prefers-reduced-motion)
        gridEl.classList.remove('mdp-slide-next', 'mdp-slide-prev');
        if (direction === 'next' || direction === 'prev') {
            void gridEl.offsetWidth; // restart animation
            gridEl.classList.add(`mdp-slide-${direction}`);
        }

        updateMobileNavLabel();
    }

    function updateMobileNavLabel() {
        const textEl = document.getElementById('mdp-nav-text');
        const toggleEl = document.getElementById('mdp-view-toggle');
        const navEl = document.getElementById('mdp-nav');
        if (!textEl || !toggleEl || !navEl) return;

        const monthNames = getMonthNames(currentLang);
        const isWheel = mobileView === 'wheel';
        const y = isWheel ? selectedDate.getFullYear() : GridController.viewYear;
        const m = isWheel ? selectedDate.getMonth() : GridController.viewMonth;

        textEl.textContent = `${monthNames[m]} ${y}`;
        toggleEl.setAttribute('aria-expanded', isWheel ? 'true' : 'false');
        toggleEl.setAttribute('aria-label', getTranslation(isWheel ? 'switchToCalendar' : 'switchToWheel'));
        navEl.dataset.view = isWheel ? 'wheel' : 'calendar';

        // Disable arrows at the edges of the allowed range (controller navState)
        const prevBtn = document.getElementById('mdp-prev');
        const nextBtn = document.getElementById('mdp-next');
        if (prevBtn && nextBtn) {
            const nav = GridController.navState();
            prevBtn.disabled = !nav.canPrev;
            nextBtn.disabled = !nav.canNext;
        }
    }

    function focusActiveMobileTarget() {
        const target = mobileView === 'wheel'
            ? document.getElementById('col-day')
            : document.querySelector('#mdp-grid .mdp-day[tabindex="0"]');
        if (!target) return;
        try { target.focus({ preventScroll: true }); } catch (_) { target.focus(); }
    }

    function setMobileView(view, opts = {}) {
        if (view === mobileView) return;
        const calEl = document.getElementById('mdp-calendar-view');
        const wheelEl = document.getElementById('mdp-wheel-view');
        if (!calEl || !wheelEl) return;

        mobileView = view;

        if (view === 'wheel') {
            calEl.hidden = true;
            wheelEl.hidden = false;
            // Columns measure item height, so they must be built AFTER the wheel is visible
            populateYearColumn();
            populateMonthColumn();
            updateDayColumn();
        } else {
            columnAbortControllers.forEach((controller) => controller.abort());
            columnAbortControllers.clear();
            columnItemHeights.clear();
            wheelEl.hidden = true;
            calEl.hidden = false;
            GridController.resetFrom(selectedDate);
            renderMobileCalendar();
        }

        updateMobileNavLabel();
        if (!opts.silent && typeof haptic !== 'undefined') haptic('light');
        if (!opts.noFocus) focusActiveMobileTarget();
    }

    // Mobile shell helper: move the roving cell via the controller, then
    // repaint + refocus (the controller itself never touches the DOM).
    function mobileMove(move) {
        const direction = GridController.moveActive(move);
        if (direction !== false) {
            renderMobileCalendar(direction);
            focusActiveMobileTarget();
        }
    }

    function attachMobileCalendarListeners(signal) {
        const gridEl = document.getElementById('mdp-grid');
        const toggleEl = document.getElementById('mdp-view-toggle');
        const prevBtn = document.getElementById('mdp-prev');
        const nextBtn = document.getElementById('mdp-next');
        if (!gridEl || !toggleEl || !prevBtn || !nextBtn) return;

        toggleEl.addEventListener('click', () => {
            setMobileView(mobileView === 'wheel' ? 'calendar' : 'wheel');
        }, { signal });

        prevBtn.addEventListener('click', () => {
            if (mobileView !== 'calendar') return;
            const direction = GridController.shiftMonth(-1);
            if (direction) { renderMobileCalendar(direction); if (typeof haptic !== 'undefined') haptic('light'); }
        }, { signal });
        nextBtn.addEventListener('click', () => {
            if (mobileView !== 'calendar') return;
            const direction = GridController.shiftMonth(1);
            if (direction) { renderMobileCalendar(direction); if (typeof haptic !== 'undefined') haptic('light'); }
        }, { signal });

        // Swipe horizontally to change month. A swipe must not also register as a tap.
        let swipeStartX = 0, swipeStartY = 0, swipeTracking = false, swallowClick = false;

        gridEl.addEventListener('pointerdown', (e) => {
            swipeTracking = true;
            swipeStartX = e.clientX;
            swipeStartY = e.clientY;
        }, { signal });

        gridEl.addEventListener('pointerup', (e) => {
            if (!swipeTracking) return;
            swipeTracking = false;
            const dx = e.clientX - swipeStartX;
            const dy = e.clientY - swipeStartY;
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
                swallowClick = true;
                setTimeout(() => { swallowClick = false; }, 0);
                const direction = GridController.shiftMonth(dx < 0 ? 1 : -1); // grid is always LTR
                if (direction) { renderMobileCalendar(direction); if (typeof haptic !== 'undefined') haptic('light'); }
            }
        }, { signal });

        gridEl.addEventListener('pointercancel', () => { swipeTracking = false; }, { signal });

        gridEl.addEventListener('click', (e) => {
            if (swallowClick) return;
            const cell = e.target.closest('.mdp-day');
            if (!cell || cell.classList.contains('disabled')) return;
            const direction = GridController.select(parseISODate(cell.dataset.date));
            if (direction !== false) {
                renderMobileCalendar(direction);
                updateTitle();
                focusActiveMobileTarget();
                if (typeof haptic !== 'undefined') haptic('light');
            }
        }, { signal });

        gridEl.addEventListener('keydown', (e) => {
            const resolved = GridController.resolveKey(e.key, e);
            if (resolved.action === 'none') return;
            e.preventDefault();
            e.stopPropagation();
            const base = GridController.activeDate || selectedDate;
            switch (resolved.action) {
                case 'move':
                    mobileMove(resolved);
                    break;
                case 'move-week':
                    mobileMove({ days: resolved.to === 'start' ? -base.getDay() : 6 - base.getDay() });
                    break;
                case 'select':
                    if (GridController.selectActive() !== false) {
                        renderMobileCalendar();
                        updateTitle();
                        focusActiveMobileTarget();
                        if (typeof haptic !== 'undefined') haptic('light');
                    }
                    break;
                case 'confirm':
                    if (GridController.selectActive() !== false) closePicker(true);
                    break;
            }
        }, { signal });
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // OPEN / CLOSE
    // ═══════════════════════════════════════════════════════════════════════════

    // ═══════════════════════════════════════════════════════════════════════════
    // DESKTOP CALENDAR PICKER
    // ═══════════════════════════════════════════════════════════════════════════

    let desktopModal = null;
    let desktopAbortController = null;
    // v2.9.17 (#20): the one hidden native input initDateInput is bound
    // to, reused across opens. Re-creating it per open stacked a fresh
    // set of handlers on the shared display input (N opens = N sets).
    let desktopDateTempNative = null;


    function buildCalendarGrid(year, month, firstDayOfWeek) {
        const firstOfMonth = new Date(year, month, 1);
        const lastOfMonth = new Date(year, month + 1, 0);
        const daysInMonth = lastOfMonth.getDate();

        // Find the start date (back up to firstDayOfWeek)
        const startDayOfWeek = firstOfMonth.getDay();
        let offset = startDayOfWeek - firstDayOfWeek;
        if (offset < 0) offset += 7;
        const startDate = new Date(year, month, 1 - offset);

        const cells = [];
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        for (let i = 0; i < 42; i++) {
            const date = new Date(startDate);
            date.setDate(startDate.getDate() + i);
            cells.push({
                date,
                day: date.getDate(),
                isInMonth: date.getMonth() === month,
                isToday: date.getTime() === today.getTime(),
                isSelected: selectedDate &&
                    date.getFullYear() === selectedDate.getFullYear() &&
                    date.getMonth() === selectedDate.getMonth() &&
                    date.getDate() === selectedDate.getDate(),
                isDisabled: !isDateInRange(date.getFullYear(), date.getMonth(), date.getDate())
            });
        }
        return cells;
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // GRID CONTROLLER — one calendar-grid controller for both shells (F15,
    // v2.9.26). Owns view state, navigation, selection, clamping and keyboard
    // semantics. It never touches the DOM: it returns data / directions and
    // the mobile and desktop shell adapters paint. Only one picker is ever
    // open (isPickerOpen guard), so a single instance is correct.
    // ═══════════════════════════════════════════════════════════════════════════
    const GridController = {
        viewYear: new Date().getFullYear(),
        viewMonth: new Date().getMonth(),
        activeDate: null, // Date | null — roving-focus cell

        /** (Re)initialise the view from a date (called on every open, and
            when the mobile picker switches back from wheel to calendar). */
        resetFrom(date) {
            const d = date instanceof Date && !Number.isNaN(date.getTime()) ? date : new Date();
            this.viewYear = d.getFullYear();
            this.viewMonth = d.getMonth();
            this.activeDate = new Date(d);
        },

        /** Grid data model — the only thing renderers consume. */
        computeGrid() {
            const firstDayOfWeek = getFirstDayOfWeek();
            const dayNamesShort = getDayNamesShort(currentLang);
            const weekdayLabels = [];
            for (let i = 0; i < 7; i++) {
                weekdayLabels.push(dayNamesShort[(firstDayOfWeek + i) % 7]);
            }
            return {
                cells: buildCalendarGrid(this.viewYear, this.viewMonth, firstDayOfWeek),
                weekdayLabels,
                nav: this.navState(),
                activeDate: this.activeDate,
                viewYear: this.viewYear,
                viewMonth: this.viewMonth,
            };
        },

        /** { canPrev, canNext } — drives both shells' nav-button disabled state. */
        navState() {
            return { canPrev: this.canShiftMonth(-1), canNext: this.canShiftMonth(1) };
        },

        /** Can the view shift by delta months? (YEAR_RANGE + min/max month-end guards.) */
        canShiftMonth(delta) {
            const next = new Date(this.viewYear, this.viewMonth + delta, 1);
            const y = next.getFullYear();
            if (y < YEAR_RANGE[0] || y > YEAR_RANGE[1]) return false;
            if (delta < 0 && minDate && new Date(y, next.getMonth() + 1, 0) < minDate) return false;
            if (delta > 0 && maxDate && next > maxDate) return false;
            return true;
        },

        /** Shift the view by delta months. Returns 'prev' | 'next', or false when refused. */
        shiftMonth(delta) {
            if (!this.canShiftMonth(delta)) return false;
            const next = new Date(this.viewYear, this.viewMonth + delta, 1);
            this.viewYear = next.getFullYear();
            this.viewMonth = next.getMonth();
            // Keep roving focus inside the new month.
            const day = Math.min((this.activeDate || selectedDate).getDate(), getDaysInMonth(this.viewYear, this.viewMonth));
            this.activeDate = new Date(this.viewYear, this.viewMonth, day);
            return delta > 0 ? 'next' : 'prev';
        },

        /** Jump straight to a month (month/year dropdowns). Clamps to
            YEAR_RANGE and the min/max month bounds. Returns the slide
            direction, or null when the target is the current month. */
        jumpTo(year, month) {
            let y = Math.min(Math.max(year, YEAR_RANGE[0]), YEAR_RANGE[1]);
            let m = Math.min(Math.max(month, 0), 11);
            if (minDate) {
                const minY = minDate.getFullYear(), minM = minDate.getMonth();
                if (y < minY || (y === minY && m < minM)) { y = minY; m = minM; }
            }
            if (maxDate) {
                const maxY = maxDate.getFullYear(), maxM = maxDate.getMonth();
                if (y > maxY || (y === maxY && m > maxM)) { y = maxY; m = maxM; }
            }
            const viewStart = new Date(this.viewYear, this.viewMonth, 1);
            const targetStart = new Date(y, m, 1);
            const direction = targetStart > viewStart ? 'next' : (targetStart < viewStart ? 'prev' : null);
            this.viewYear = y;
            this.viewMonth = m;
            const day = Math.min((this.activeDate || selectedDate).getDate(), getDaysInMonth(y, m));
            this.activeDate = new Date(y, m, day);
            return direction;
        },

        /** Move the roving-focus cell. Months/years via addMonthsClamped
            (#18: Jan 31 + 1 month lands on Feb 28, not Mar 3); days via
            setDate. Then clamps to range (D5). Returns the slide direction,
            null when the target stays in the current month, or false when
            the target falls outside YEAR_RANGE. */
        moveActive({ days = 0, months = 0, years = 0 } = {}) {
            const base = new Date(this.activeDate || selectedDate);
            let target;
            if (months || years) {
                const delta = months + years * 12;
                target = (typeof addMonthsClamped === 'function')
                    ? addMonthsClamped(base, delta)
                    : new Date(base.getFullYear(), base.getMonth() + delta, Math.min(base.getDate(), 28));
            } else {
                target = new Date(base.getFullYear(), base.getMonth(), base.getDate() + days);
            }
            target = clampDateToRange(target);
            const ty = target.getFullYear();
            if (ty < YEAR_RANGE[0] || ty > YEAR_RANGE[1]) return false;
            const viewStart = new Date(this.viewYear, this.viewMonth, 1);
            const targetMonthStart = new Date(ty, target.getMonth(), 1);
            const direction = targetMonthStart > viewStart ? 'next' : (targetMonthStart < viewStart ? 'prev' : null);
            this.activeDate = target;
            this.viewYear = ty;
            this.viewMonth = target.getMonth();
            return direction;
        },

        /** Today, clamped to range; sets selection + view. Returns the slide
            direction, or null when today is in the current month. */
        goToToday() {
            let today = new Date();
            today.setHours(0, 0, 0, 0);
            today = clampDateToRange(today);
            selectedDate = today;
            const viewStart = new Date(this.viewYear, this.viewMonth, 1);
            const targetStart = new Date(today.getFullYear(), today.getMonth(), 1);
            const direction = targetStart > viewStart ? 'next' : (targetStart < viewStart ? 'prev' : null);
            this.viewYear = today.getFullYear();
            this.viewMonth = today.getMonth();
            this.activeDate = new Date(today);
            return direction;
        },

        /** Full select: range check, sets selectedDate + activeDate, moves
            the view to the selected month. Returns the slide direction
            ('prev' | 'next' | null), or false when the date is out of range.
            (Mobile click, keyboard Space/Enter.) The shell paints afterwards.
            NOTE: callers must test `!== false` — null is a successful
            same-month select, not a failure. */
        select(date) {
            if (!date || !isDateInRange(date.getFullYear(), date.getMonth(), date.getDate())) return false;
            const viewStart = new Date(this.viewYear, this.viewMonth, 1);
            const monthStart = new Date(date.getFullYear(), date.getMonth(), 1);
            const direction = monthStart > viewStart ? 'next' : (monthStart < viewStart ? 'prev' : null);
            selectedDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
            this.activeDate = new Date(selectedDate);
            this.viewYear = selectedDate.getFullYear();
            this.viewMonth = selectedDate.getMonth();
            return direction;
        },

        /** Quiet select: range check, sets selectedDate + activeDate, does
            NOT touch the view and does NOT re-render. Returns true/false.
            (Desktop click only — a full re-render between the two clicks of
            a dblclick would replace the clicked node and break the
            confirm-on-dblclick contract, D2.) */
        selectQuiet(date) {
            if (!date || !isDateInRange(date.getFullYear(), date.getMonth(), date.getDate())) return false;
            selectedDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
            this.activeDate = new Date(selectedDate);
            return true;
        },

        /** Select the active cell (Enter path). Returns what select() returns. */
        selectActive() {
            return this.select(this.activeDate || selectedDate);
        },

        /** Resolve a grid keydown to an action. Pure: no DOM, no side effects.
            Returns one of:
              { action: 'move', days, months, years }   // arrows, PageUp/Down (+Shift = year)
              { action: 'move-week', to: 'start'|'end' } // Home / End
              { action: 'select' }                        // Space
              { action: 'confirm' }                       // Enter
              { action: 'none' }                          // anything else
            ArrowLeft/Right = ±1 day, ArrowUp/Down = ±7 (grids are LTR in both
            shells, D12). Home/End move to the start/end of the active cell's
            week. Escape is NOT resolved here — the modal-level handlers own it. */
        resolveKey(key, { shiftKey = false } = {}) {
            switch (key) {
                case 'ArrowLeft': return { action: 'move', days: -1, months: 0, years: 0 };
                case 'ArrowRight': return { action: 'move', days: 1, months: 0, years: 0 };
                case 'ArrowUp': return { action: 'move', days: -7, months: 0, years: 0 };
                case 'ArrowDown': return { action: 'move', days: 7, months: 0, years: 0 };
                case 'PageUp': return shiftKey
                    ? { action: 'move', days: 0, months: 0, years: -1 }
                    : { action: 'move', days: 0, months: -1, years: 0 };
                case 'PageDown': return shiftKey
                    ? { action: 'move', days: 0, months: 0, years: 1 }
                    : { action: 'move', days: 0, months: 1, years: 0 };
                case 'Home': return { action: 'move-week', to: 'start' };
                case 'End': return { action: 'move-week', to: 'end' };
                case ' ': return { action: 'select' };
                case 'Enter': return { action: 'confirm' };
                default: return { action: 'none' };
            }
        },
    };

    function createDesktopCalendarModal() {
        const backdrop = document.createElement('div');
        backdrop.className = 'date-picker-backdrop';
        backdrop.id = 'desktop-calendar-backdrop';

        const modal = document.createElement('div');
        modal.className = 'desktop-calendar-modal';
        modal.id = 'desktop-calendar-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-labelledby', 'desktop-calendar-title');

        // Force LTR layout for consistent UX - only text is translated, not layout
        modal.setAttribute('dir', 'ltr');

        modal.innerHTML = `
            <div class="desktop-calendar-header">
                <h2 id="desktop-calendar-title">${getTranslation('selectDate')}</h2>
                <button type="button" class="desktop-calendar-close" id="desktop-calendar-close" 
                        aria-label="${getTranslation('cancelDate')}">✕</button>
            </div>
            <div class="desktop-calendar-input-row">
                <input type="text" 
                       id="desktop-calendar-input" 
                       class="desktop-calendar-input" 
                       placeholder="DD/MM/YYYY"
                       maxlength="10"
                       autocomplete="off">
                <div id="desktop-calendar-error" class="desktop-calendar-error" aria-live="polite"></div>
            </div>
            <div class="desktop-calendar-nav">
                <button type="button" id="desktop-cal-prev" class="desktop-calendar-nav-btn" 
                        aria-label="${getTranslation('prevMonth')}">◀</button>
                <div class="dcal-select-wrapper" style="position:relative;">
                    <button type="button" id="dcal-month-trigger" class="dcal-custom-trigger" aria-label="Month">
                        <span id="dcal-month-text"></span>
                        <svg class="dcal-chevron" fill="none" stroke="currentColor" viewBox="0 0 24 24" width="14" height="14">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                        </svg>
                    </button>
                    <div id="dcal-month-dropdown" class="dcal-custom-dropdown hidden"></div>
                </div>
                <div class="dcal-select-wrapper" style="position:relative;">
                    <button type="button" id="dcal-year-trigger" class="dcal-custom-trigger" aria-label="Year">
                        <span id="dcal-year-text"></span>
                        <svg class="dcal-chevron" fill="none" stroke="currentColor" viewBox="0 0 24 24" width="14" height="14">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                        </svg>
                    </button>
                    <div id="dcal-year-dropdown" class="dcal-custom-dropdown hidden"></div>
                </div>
                <button type="button" id="desktop-cal-next" class="desktop-calendar-nav-btn" 
                        aria-label="${getTranslation('nextMonth')}">▶</button>
            </div>
            <div class="desktop-calendar-weekdays" id="desktop-cal-weekdays"></div>
            <div class="desktop-calendar-grid" id="desktop-cal-grid" role="grid" tabindex="0"></div>
            <div class="desktop-calendar-footer">
                <button type="button" class="desktop-calendar-btn today" id="desktop-cal-today">
                    ${getTranslation('todayDate')}
                </button>
                <div class="desktop-calendar-footer-right">
                    <button type="button" class="desktop-calendar-btn cancel" id="desktop-cal-cancel">
                        ${getTranslation('cancelDate')}
                    </button>
                    <button type="button" class="desktop-calendar-btn confirm" id="desktop-cal-confirm">
                        ${getTranslation('confirmDate')}
                    </button>
                </div>
            </div>
        `;

        backdrop.appendChild(modal);
        document.body.appendChild(backdrop);
        return backdrop;
    }

    function renderDesktopCalendar(direction = null) {
        if (!desktopModal) return;
        paintDesktopCalendar(GridController.computeGrid(), direction);
    }

    // Desktop shell painter: weekdays + dropdowns + view-swap grid animation.
    function paintDesktopCalendar(data, direction = null) {
        const monthNames = getMonthNames(currentLang);

        // Weekday headers
        const weekdaysEl = document.getElementById('desktop-cal-weekdays');
        let weekdaysHTML = '';
        for (let i = 0; i < 7; i++) {
            weekdaysHTML += `<div class="desktop-calendar-weekday">${data.weekdayLabels[i]}</div>`;
        }
        weekdaysEl.innerHTML = weekdaysHTML;

        // Month dropdown
        const monthDropdown = document.getElementById('dcal-month-dropdown');
        const monthText = document.getElementById('dcal-month-text');

        let monthDropdownHTML = '';

        monthNames.forEach((name, i) => {
            const isSelected = i === data.viewMonth;
            if (isSelected && monthText) monthText.textContent = name;
            monthDropdownHTML += `<div class="dcal-dropdown-option ${isSelected ? 'selected' : ''}" data-value="${i}">${name}</div>`;
        });
        if (monthDropdown) monthDropdown.innerHTML = monthDropdownHTML;

        // Year dropdown (dynamic based on min/max)
        const yearDropdown = document.getElementById('dcal-year-dropdown');
        const yearText = document.getElementById('dcal-year-text');

        const minYear = minDate ? minDate.getFullYear() : YEAR_RANGE[0];
        const maxYear = maxDate ? maxDate.getFullYear() : YEAR_RANGE[1];

        let yearDropdownHTML = '';

        for (let y = minYear; y <= maxYear; y++) {
            const isSelected = y === data.viewYear;
            if (isSelected && yearText) yearText.textContent = y;
            yearDropdownHTML += `<div class="dcal-dropdown-option ${isSelected ? 'selected' : ''}" data-value="${y}">${y}</div>`;
        }
        if (yearDropdown) yearDropdown.innerHTML = yearDropdownHTML;

        // Calendar grid
        const gridEl = document.getElementById('desktop-cal-grid');
        const cells = data.cells;
        const dayNamesFull = getDayNamesFull(currentLang);

        const nextView = document.createElement('div');
        nextView.className = 'desktop-calendar-view';

        let gridHTML = '';
        cells.forEach((cell, i) => {
            const classes = ['desktop-calendar-day'];
            if (!cell.isInMonth) classes.push('outside-month');
            if (cell.isToday) classes.push('today');
            if (cell.isSelected) classes.push('selected');
            if (cell.isDisabled) classes.push('disabled');

            const isActive = data.activeDate &&
                cell.date.getTime() === data.activeDate.getTime();
            if (isActive) classes.push('active');

            // Full date label for screen readers
            const dateLabel = `${dayNamesFull[cell.date.getDay()]}, ${cell.day} ${monthNames[cell.date.getMonth()]} ${cell.date.getFullYear()}`;

            gridHTML += `<div class="${classes.join(' ')}" 
                data-date="${formatISODate(cell.date)}"
                role="gridcell"
                tabindex="${isActive ? '0' : '-1'}"
                aria-label="${dateLabel}"
                aria-selected="${cell.isSelected}"
                ${cell.isDisabled ? 'aria-disabled="true"' : ''}>
                ${cell.day}
            </div>`;
        });
        nextView.innerHTML = gridHTML;

        // Animation logic
        // #10: Cleanup any zombie views from rapid clicking
        const views = gridEl.querySelectorAll('.desktop-calendar-view');
        let currentView = null;
        if (views.length > 0) {
            // Keep the last one (most recent) as current
            currentView = views[views.length - 1];
            // Remove others immediately
            for (let i = 0; i < views.length - 1; i++) {
                views[i].remove();
            }
            // Strip animation classes from survivor to ensure clean state
            currentView.className = 'desktop-calendar-view';
        }

        // Only animate if we have a current view and a valid direction ('prev' or 'next')
        if (currentView && direction && direction !== 'none') {
            gridEl.appendChild(nextView);

            // Prepare animation classes
            nextView.classList.add(`anim-${direction}-enter`);
            currentView.classList.add(`anim-${direction}-exit`);

            // Force reflow
            void nextView.offsetWidth;

            // Trigger animation
            requestAnimationFrame(() => {
                nextView.classList.add(`anim-${direction}-enter-active`);
                currentView.classList.add(`anim-${direction}-exit-active`);
            });

            // Cleanup after animation (250ms matches CSS)
            setTimeout(() => {
                // Check if currentView is still in DOM before removing (it might have been removed by a subsequent render)
                if (currentView.isConnected) {
                    currentView.remove();
                }
                if (nextView.isConnected) {
                    nextView.classList.remove(`anim-${direction}-enter`, `anim-${direction}-enter-active`);
                }
            }, 260);
        } else {
            gridEl.innerHTML = '';
            gridEl.appendChild(nextView);
        }

        // F15: disable nav buttons at the range edges (controller navState).
        const navPrevBtn = document.getElementById('desktop-cal-prev');
        const navNextBtn = document.getElementById('desktop-cal-next');
        if (navPrevBtn && navNextBtn) {
            navPrevBtn.disabled = !data.nav.canPrev;
            navNextBtn.disabled = !data.nav.canNext;
        }
    }

    function closeDesktopCalendar(confirmed) {
        if (!desktopModal || !isPickerOpen) return;

        desktopModal.classList.remove('visible');
        isPickerOpen = false;

        setTimeout(() => {
            if (typeof ScrollLock !== 'undefined') ScrollLock.disable();
            else document.body.classList.remove('scroll-lock');
        }, 300);

        if (desktopAbortController) {
            desktopAbortController.abort();
            desktopAbortController = null;
        }

        if (confirmed && onConfirmCallback && selectedDate) {
            const finalDate = clampDateToRange(new Date(selectedDate));
            onConfirmCallback(finalDate);
            if (typeof autoFitAllInputs === 'function') autoFitAllInputs();
        } else if (onConfirmCallback) {
            onConfirmCallback(null);
        }

        onConfirmCallback = null;

        restoreFocusToLauncher();
        minDate = null;
        maxDate = null;

        if (typeof BackHandler !== 'undefined') {
            BackHandler.pop('date-picker');
        }

        if (typeof haptic !== 'undefined') haptic('light');
    }

    function attachDesktopCalendarListeners(inputField, signal) {
        desktopModal.addEventListener('click', (e) => {
            if (e.target === desktopModal) {
                closeDesktopCalendar(false);
                return;
            }

            const monthDropdown = document.getElementById('dcal-month-dropdown');
            const monthTrigger = document.getElementById('dcal-month-trigger');
            const yearDropdown = document.getElementById('dcal-year-dropdown');
            const yearTrigger = document.getElementById('dcal-year-trigger');

            const openDropdown = (dropdown, trigger) => {
                dropdown.classList.remove('hidden');
                dropdown.style.opacity = '0';
                dropdown.style.transform = 'scaleY(0.95) translateY(-4px)';
                void dropdown.offsetHeight; // force reflow
                dropdown.style.opacity = '1';
                dropdown.style.transform = 'scaleY(1) translateY(0)';
                if (trigger) trigger.querySelector('.dcal-chevron').style.transform = 'rotate(180deg)';

                // Scroll selected into view
                const selected = dropdown.querySelector('.selected');
                if (selected) setTimeout(() => selected.scrollIntoView({ block: 'center' }), 10);
            };

            const closeDropdown = (dropdown, trigger) => {
                if (!dropdown || dropdown.classList.contains('hidden')) return;
                dropdown.style.opacity = '0';
                dropdown.style.transform = 'scaleY(0.95) translateY(-4px)';
                setTimeout(() => dropdown.classList.add('hidden'), 150);
                if (trigger) trigger.querySelector('.dcal-chevron').style.transform = '';
            };

            const isMonthTrigger = monthTrigger && (e.target === monthTrigger || monthTrigger.contains(e.target));
            const isYearTrigger = yearTrigger && (e.target === yearTrigger || yearTrigger.contains(e.target));

            // Close dropdowns if clicking outside
            if (!isMonthTrigger && !isYearTrigger) {
                closeDropdown(monthDropdown, monthTrigger);
                closeDropdown(yearDropdown, yearTrigger);
            }

            if (isMonthTrigger) {
                const isHidden = monthDropdown.classList.contains('hidden');
                closeDropdown(yearDropdown, yearTrigger); // Close the other one
                if (isHidden) {
                    openDropdown(monthDropdown, monthTrigger);
                } else {
                    closeDropdown(monthDropdown, monthTrigger);
                }
                return;
            }

            if (isYearTrigger) {
                const isHidden = yearDropdown.classList.contains('hidden');
                closeDropdown(monthDropdown, monthTrigger); // Close the other one
                if (isHidden) {
                    openDropdown(yearDropdown, yearTrigger);
                } else {
                    closeDropdown(yearDropdown, yearTrigger);
                }
                return;
            }

            // Option clicks
            const option = e.target.closest('.dcal-dropdown-option');
            if (option) {
                if (monthDropdown && monthDropdown.contains(option)) {
                    GridController.jumpTo(GridController.viewYear, Number.parseInt(option.dataset.value, 10));
                    renderDesktopCalendar('none');
                    closeDropdown(monthDropdown, monthTrigger);
                } else if (yearDropdown && yearDropdown.contains(option)) {
                    GridController.jumpTo(Number.parseInt(option.dataset.value, 10), GridController.viewMonth);
                    renderDesktopCalendar('none');
                    closeDropdown(yearDropdown, yearTrigger);
                }
            }
        }, { signal });

        document.getElementById('desktop-calendar-close').addEventListener('click', () => closeDesktopCalendar(false), { signal });
        document.getElementById('desktop-cal-cancel').addEventListener('click', () => closeDesktopCalendar(false), { signal });
        document.getElementById('desktop-cal-confirm').addEventListener('click', () => closeDesktopCalendar(true), { signal });

        document.getElementById('desktop-cal-today').addEventListener('click', () => {
            GridController.goToToday();
            // Set the display value (plain DD/MM/YYYY since v2.9.24 F13); also update dataset.iso
            inputField.value = formatDisplayDate(selectedDate);
            inputField.dataset.iso = formatISODate(selectedDate);
            document.getElementById('desktop-calendar-error').textContent = '';
            renderDesktopCalendar('none'); // No animation for 'today' button
        }, { signal });

        // Mousewheel navigation for calendar grid
        let mousewheelTimeout = null;
        document.getElementById('desktop-cal-grid').addEventListener('wheel', (e) => {
            e.preventDefault(); // Prevent page scrolling
            if (mousewheelTimeout) clearTimeout(mousewheelTimeout);

            mousewheelTimeout = setTimeout(() => {
                // Scroll down → next month, up → prev month (the controller
                // refuses at the range edges; navState disables the buttons).
                const direction = GridController.shiftMonth(e.deltaY > 0 ? 1 : -1);
                if (direction) renderDesktopCalendar(direction);
            }, 50); // 50ms debounce for smooth scrolling
        }, { signal });

        document.getElementById('desktop-cal-prev').addEventListener('click', () => {
            const direction = GridController.shiftMonth(-1);
            if (direction) renderDesktopCalendar(direction);
        }, { signal });

        document.getElementById('desktop-cal-next').addEventListener('click', () => {
            const direction = GridController.shiftMonth(1);
            if (direction) renderDesktopCalendar(direction);
        }, { signal });

        // Handle click and double-click on calendar days
        const gridContainer = document.getElementById('desktop-cal-grid');

        // Inline selection paint (no re-render — preserves the DOM node for
        // a following dblclick). Shared by the click handler and Space.
        const paintDesktopSelection = (dayEl) => {
            gridContainer.querySelectorAll('.desktop-calendar-day.selected').forEach(el => {
                el.classList.remove('selected');
                el.setAttribute('aria-selected', 'false');
            });
            dayEl.classList.add('selected');
            dayEl.setAttribute('aria-selected', 'true');
            // Sync the typed-input row with the new selection.
            inputField.value = formatDisplayDate(selectedDate);
            inputField.dataset.iso = formatISODate(selectedDate);
        };

        gridContainer.addEventListener('click', (e) => {
            const dayEl = e.target.closest('.desktop-calendar-day');
            if (!dayEl || dayEl.classList.contains('disabled')) return;

            const clickedDate = parseISODate(dayEl.dataset.date);
            if (!GridController.selectQuiet(clickedDate)) return;

            // Move the roving-focus marker to the clicked cell, then paint
            // the selection inline without re-rendering (preserves DOM for dblclick).
            gridContainer.querySelectorAll('.desktop-calendar-day.active').forEach(el => {
                el.classList.remove('active');
                el.setAttribute('tabindex', '-1');
            });
            dayEl.classList.add('active');
            dayEl.setAttribute('tabindex', '0');
            paintDesktopSelection(dayEl);
        }, { signal });

        // Double-click to confirm immediately
        gridContainer.addEventListener('dblclick', (e) => {
            const dayEl = e.target.closest('.desktop-calendar-day');
            if (!dayEl || dayEl.classList.contains('disabled')) return;
            if (GridController.selectQuiet(parseISODate(dayEl.dataset.date))) closeDesktopCalendar(true);
        }, { signal });

        const gridEl = document.getElementById('desktop-cal-grid');
        gridEl.addEventListener('keydown', (e) => {
            if (!GridController.activeDate) return;
            const resolved = GridController.resolveKey(e.key, e);
            if (resolved.action === 'none') return;
            e.preventDefault();
            // Escape is NOT resolved here — it bubbles to the modal-level
            // handler, which closes the picker (same as before: the old
            // grid-level Escape close and the modal-level close both ran).
            const base = GridController.activeDate || selectedDate;
            switch (resolved.action) {
                case 'move':
                case 'move-week': {
                    const move = resolved.action === 'move'
                        ? resolved
                        : { days: resolved.to === 'start' ? -base.getDay() : 6 - base.getDay(), months: 0, years: 0 };
                    const direction = GridController.moveActive(move);
                    if (direction !== false) {
                        renderDesktopCalendar(direction);
                        requestAnimationFrame(() => {
                            const activeCell = gridEl.querySelector('.desktop-calendar-day.active');
                            if (activeCell) activeCell.focus();
                        });
                    }
                    break;
                }
                case 'select': {
                    // Space selects the active cell without confirming (new
                    // on desktop); inline paint, no re-render (dblclick contract).
                    if (GridController.selectActive() !== false) {
                        const activeCell = gridEl.querySelector('.desktop-calendar-day.active');
                        if (activeCell) paintDesktopSelection(activeCell);
                    }
                    break;
                }
                case 'confirm':
                    if (GridController.selectActive() !== false) closeDesktopCalendar(true);
                    break;
            }
        }, { signal });

        // Use initDateInput if available for consistent date input behavior
        // Otherwise fall back to basic auto-slash formatting
        if (typeof initDateInput === 'function') {
            // v2.9.17 (#20): bind initDateInput ONCE, on first open, and
            // reuse the same hidden native input. Re-binding on every
            // open stacked a fresh set of keydown/beforeinput handlers
            // on the shared display input, each closing over a different
            // temp input. The per-open constraints are re-applied below.
            if (!desktopDateTempNative) {
                desktopDateTempNative = document.createElement('input');
                desktopDateTempNative.type = 'date';
                initDateInput(inputField, desktopDateTempNative);
            }
            const tempNativeInput = desktopDateTempNative;
            // Use local date components (not toISOString) to avoid UTC off-by-one in non-UTC timezones
            if (minDate) {
                tempNativeInput.min = formatISODate(minDate);
            }
            if (maxDate) {
                tempNativeInput.max = formatISODate(maxDate);
            }

            // Sync changes back to calendar (re-attached per open; the
            // signal aborts it on close so it never stacks on the
            // reused temp input).
            tempNativeInput.addEventListener('change', () => {
                if (tempNativeInput.value) {
                    const parsed = parseISODate(tempNativeInput.value);
                    if (parsed && isDateInRange(parsed.getFullYear(), parsed.getMonth(), parsed.getDate())) {
                        // No-op when the date is unchanged. The display input
                        // re-syncs the same value on blur (handleDateBlur),
                        // and after grid keyboard navigation that blur fires
                        // with the still-selected date: resetting the view
                        // here would silently discard the navigation and
                        // jump back to the selected month (F15).
                        if (selectedDate && parsed.getTime() === selectedDate.getTime()) return;
                        selectedDate = parsed;
                        GridController.resetFrom(parsed);
                        document.getElementById('desktop-calendar-error').textContent = '';
                        renderDesktopCalendar();
                    }
                }
            }, { signal });
        } else {
            // Fallback: auto-insert slashes and validate
            inputField.addEventListener('input', () => {
                const errorEl = document.getElementById('desktop-calendar-error');
                let val = inputField.value.replace(/[^0-9]/g, '');

                // Auto-insert slashes
                if (val.length > 2) val = val.slice(0, 2) + '/' + val.slice(2);
                if (val.length > 5) val = val.slice(0, 5) + '/' + val.slice(5);
                if (val.length > 10) val = val.slice(0, 10);
                inputField.value = val;

                // Validate when complete
                if (val.length === 10) {
                    const parsed = parseDisplayDate(val);
                    if (!parsed) {
                        errorEl.textContent = getTranslation('invalidDateHint');
                    } else if (!isDateInRange(parsed.getFullYear(), parsed.getMonth(), parsed.getDate())) {
                        let hint = getTranslation('dateRangeHint');
                        if (minDate) hint = hint.replace('{min}', formatDisplayDate(minDate));
                        if (maxDate) hint = hint.replace('{max}', formatDisplayDate(maxDate));
                        errorEl.textContent = hint;
                    } else {
                        errorEl.textContent = '';
                        selectedDate = parsed;
                        GridController.resetFrom(parsed);
                        renderDesktopCalendar();
                    }
                } else {
                    errorEl.textContent = '';
                }
            }, { signal });
        }

        inputField.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const errorEl = document.getElementById('desktop-calendar-error');
                const parsed = parseDisplayDate(inputField.value);
                // #8: Show error instead of silently ignoring
                if (!parsed) {
                    errorEl.textContent = getTranslation('invalidDateHint');
                } else if (!isDateInRange(parsed.getFullYear(), parsed.getMonth(), parsed.getDate())) {
                    let hint = getTranslation('dateRangeHint');
                    if (minDate) hint = hint.replace('{min}', formatDisplayDate(minDate));
                    if (maxDate) hint = hint.replace('{max}', formatDisplayDate(maxDate));
                    errorEl.textContent = hint;
                } else {
                    selectedDate = parsed;
                    closeDesktopCalendar(true);
                }
            }
        }, { signal });

        // #1: Modal-level keydown handler for Escape + Tab focus trap
        const modalContent = desktopModal.querySelector('.desktop-calendar-modal');
        const focusableSelector = 'button:not([disabled]), select:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

        modalContent.addEventListener('keydown', (e) => {
            // Escape anywhere in modal closes it
            if (e.key === 'Escape') {
                e.preventDefault();
                e.stopPropagation();
                closeDesktopCalendar(false);
                return;
            }

            // Tab focus trap
            if (e.key === 'Tab') {
                const focusables = Array.from(modalContent.querySelectorAll(focusableSelector)).filter(el => {
                    return el.offsetParent !== null && !el.disabled && getComputedStyle(el).visibility !== 'hidden';
                });
                if (focusables.length === 0) return;

                const first = focusables[0];
                const last = focusables[focusables.length - 1];

                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        }, { signal });
    }

    function openDesktopCalendar(inputEl, lang, callback, options = {}) {
        if (isPickerOpen) {
            console.warn('DatePicker: Already open');
            return;
        }

        currentLang = lang || 'en';
        onConfirmCallback = callback;
        launcherElement = resolveLauncherElement(inputEl, options);

        // #3 & #4: Normalize constraints to midnight, support Date or string
        minDate = normalizeConstraint(options.minDate);
        maxDate = normalizeConstraint(options.maxDate);

        let parsedDate = parseDisplayDate(inputEl?.value);
        selectedDate = parsedDate || new Date();
        selectedDate = clampDateToRange(selectedDate);

        GridController.resetFrom(selectedDate);

        if (!desktopModal) {
            desktopModal = createDesktopCalendarModal();
        } else {
            // Update text for current language (keep LTR layout always)
            document.getElementById('desktop-calendar-title').textContent = getTranslation('selectDate');
            document.getElementById('desktop-cal-today').textContent = getTranslation('todayDate');
            document.getElementById('desktop-cal-cancel').textContent = getTranslation('cancelDate');
            document.getElementById('desktop-cal-confirm').textContent = getTranslation('confirmDate');
            // Keep dir="ltr" for consistent layout
        }

        const inputField = document.getElementById('desktop-calendar-input');
        // Set initial value as plain DD/MM/YYYY (initDateInput not yet called)
        // but pre-populate dataset.iso so arrow keys work right after open.
        inputField.value = formatDisplayDate(selectedDate);
        inputField.dataset.iso = formatISODate(selectedDate);
        document.getElementById('desktop-calendar-error').textContent = '';

        renderDesktopCalendar(); // Initial render, no animation

        desktopAbortController = new AbortController();
        const signal = desktopAbortController.signal;

        attachDesktopCalendarListeners(inputField, signal);

        if (typeof ScrollLock !== 'undefined') ScrollLock.enable();
        else document.body.classList.add('scroll-lock');

        void desktopModal.offsetHeight;
        desktopModal.classList.add('visible');
        isPickerOpen = true;

        requestAnimationFrame(() => {
            try {
                inputField.focus({ preventScroll: true });
            } catch (_) {
                inputField.focus();
            }
        });

        if (typeof BackHandler !== 'undefined') {
            BackHandler.push('date-picker', () => closeDesktopCalendar(false));
        }

        if (typeof haptic !== 'undefined') haptic('light');
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // MOBILE HYBRID PICKER (calendar grid + wheel) - called by openDatePicker
    // ═══════════════════════════════════════════════════════════════════════════

    function openMobileHybridPicker(inputEl, lang, callback, options = {}) {
        // Ensure any active text input is blurred so mobile virtual keyboard dismisses
        if (document.activeElement && typeof document.activeElement.blur === 'function' &&
            (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA')) {
            try { document.activeElement.blur(); } catch (_) {}
        }

        currentLang = lang || 'en';
        onConfirmCallback = callback;
        launcherElement = resolveLauncherElement(inputEl, options);

        // Normalize constraints (Date or string to midnight)
        minDate = normalizeConstraint(options.minDate);
        maxDate = normalizeConstraint(options.maxDate);

        let parsedDate = null;
        if (inputEl && inputEl.value) {
            // F12: parseDisplayDate validates (incl. rollover) itself.
            parsedDate = parseDisplayDate(inputEl.value);
        }

        selectedDate = parsedDate || new Date();
        selectedDate = clampDateToRange(selectedDate);

        if (!pickerModal) {
            pickerModal = createPickerModal();
        } else {
            document.getElementById('date-picker-cancel').textContent = getTranslation('cancelDate');
            document.getElementById('date-picker-confirm').textContent = getTranslation('confirmDate');
            document.getElementById('date-picker-today').textContent = getTranslation('todayDate');
            document.getElementById('mdp-prev').setAttribute('aria-label', getTranslation('prevMonth'));
            document.getElementById('mdp-next').setAttribute('aria-label', getTranslation('nextMonth'));
            const columnsEl = document.querySelector('.date-picker-columns');
            const isRTL = document.documentElement.dir === 'rtl';
            columnsEl.className = `date-picker-columns ${isRTL ? 'rtl' : 'ltr'}`;
        }

        // Hybrid picker setup: start on the calendar (or wheel if requested)
        GridController.resetFrom(selectedDate);

        if (mobileCalAbort) mobileCalAbort.abort();
        mobileCalAbort = new AbortController();
        attachMobileCalendarListeners(mobileCalAbort.signal);

        updateTitle();
        mobileView = null; // force setMobileView to apply
        setMobileView(options.mobileStartView === 'wheel' ? 'wheel' : 'calendar', { silent: true, noFocus: true });

        void pickerModal.offsetHeight;
        pickerModal.classList.add('visible');
        isPickerOpen = true;

        requestAnimationFrame(() => focusActiveMobileTarget());

        if (typeof BackHandler !== 'undefined') {
            BackHandler.push('date-picker', () => closePicker(false, true));
        }

        if (typeof haptic !== 'undefined') haptic('light');
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // MAIN ENTRY POINT - Chooses desktop or mobile based on pointer type
    // ═══════════════════════════════════════════════════════════════════════════

    /**
     * Open the date picker (auto-selects desktop calendar or mobile wheel)
     * @param {HTMLInputElement} inputEl - Input element that triggered the picker
     * @param {string} lang - Language code ('en' or 'ar')
     * @param {Function} callback - Called with Date or null on close
     * @param {Object} options - { minDate, maxDate, forceMode: 'desktop'|'mobile' }
     */
    function openDatePicker(inputEl, lang, callback, options = {}) {
        // Guard against double-open
        if (isPickerOpen) {
            console.warn('DatePicker: Already open, ignoring duplicate open call');
            return;
        }

        // Choose mode: desktop calendar or mobile wheel picker
        const forceMode = options.forceMode;
        const useDesktop = forceMode === 'desktop' ||
            (forceMode !== 'mobile' && isPointerFine());

        if (useDesktop) {
            openDesktopCalendar(inputEl, lang, callback, options);
        } else {
            openMobileHybridPicker(inputEl, lang, callback, options);
        }
    }

    function closePicker(confirmed, skipHaptic = false) {
        if (!pickerModal || !isPickerOpen) return;

        pickerModal.classList.remove('visible');
        isPickerOpen = false;

        // #1: Abort all column controllers to clean up listeners
        columnAbortControllers.forEach((controller) => controller.abort());
        columnAbortControllers.clear();
        columnItemHeights.clear();

        // Hybrid picker: tear down calendar listeners and reset view state
        if (mobileCalAbort) {
            mobileCalAbort.abort();
            mobileCalAbort = null;
        }
        mobileView = 'calendar';

        if (confirmed && onConfirmCallback) {
            // Fix #4: Final safety clamp on confirm
            const finalDate = clampDateToRange(new Date(selectedDate));
            onConfirmCallback(finalDate);
            if (typeof autoFitAllInputs === 'function') autoFitAllInputs();
        } else if (onConfirmCallback) {
            onConfirmCallback(null);
        }

        onConfirmCallback = null;

        // #8: Restore focus safely to trigger launcher without opening mobile keyboard
        restoreFocusToLauncher();
        minDate = null;
        maxDate = null;

        // Unregister from BackHandler
        if (typeof BackHandler !== 'undefined') {
            BackHandler.pop('date-picker');
        }

        if (!skipHaptic && typeof haptic !== 'undefined') haptic('light');
    }

    // Expose globally
    window.openDatePicker = openDatePicker;
    window.isDatePickerOpen = () => isPickerOpen;

})();