/**
 * js/ux-features.js - Modular UX Enhancements & Rollback Controller
 * Every feature is independently toggleable via window.UX_FEATURES.
 * Settings are persisted in localStorage ('loan_calc_ux_features').
 */

(function () {
    'use strict';

    // Default configuration (all modern enhancements active by default)
    const DEFAULT_UX_FEATURES = {
        modernTheme: true,         // Feature 1: Executive slate/navy palette & de-AI-ification
        liveCalculation: true,     // Feature 2: Debounced reactive calculation on input
        quickTenorChips: true,     // Feature 3: Quick tenor stepper pills
        mobileBottomBar: true,     // Feature 4: Persistent floating summary pill on mobile
        solverSelector: true       // Feature 5: Sleek top-level solver selector
    };

    // Load persisted user preferences or fallback to defaults
    function loadSavedFeatures() {
        try {
            const saved = localStorage.getItem('loan_calc_ux_features');
            if (saved) {
                const parsed = JSON.parse(saved);
                delete parsed.segmentedNavigation;
                return Object.assign({}, DEFAULT_UX_FEATURES, parsed);
            }
        } catch (e) {
            console.warn('[UX] Failed to parse saved UX preferences', e);
        }
        return Object.assign({}, DEFAULT_UX_FEATURES);
    }

    const currentFeatures = loadSavedFeatures();
    window.UX_FEATURES = currentFeatures;

    // Save preferences
    function saveFeatures() {
        try {
            localStorage.setItem('loan_calc_ux_features', JSON.stringify(window.UX_FEATURES));
        } catch (e) {
            console.warn('[UX] Failed to save UX preferences', e);
        }
    }

    // UX Manager API
    const UXManager = {
        get: function (featureName) {
            return !!window.UX_FEATURES[featureName];
        },
        set: function (featureName, value) {
            window.UX_FEATURES[featureName] = !!value;
            saveFeatures();
            this.applyAll();
        },
        resetAllToOriginal: function () {
            Object.keys(DEFAULT_UX_FEATURES).forEach(k => {
                window.UX_FEATURES[k] = false;
            });
            saveFeatures();
            this.applyAll();
        },
        resetAllToModern: function () {
            Object.keys(DEFAULT_UX_FEATURES).forEach(k => {
                window.UX_FEATURES[k] = true;
            });
            saveFeatures();
            this.applyAll();
        },
        applyAll: function () {
            applyFeatureModernTheme();
            applyFeatureLiveCalculation();
            applyFeatureSolverSelector();
            applyFeatureQuickTenorChips();
            applyFeatureMobileBottomBar();
            cleanupSegmentedNav();
            updatePreferencesPanelUI();
        },
        reLocalize: function () {
            // Update localized labels without removing pre-rendered containers to prevent layout shift
            updateSolverSelectorLabels();
            applyFeatureQuickTenorChips();
            updateMobileBottomBarLabels();

            const prefs = document.getElementById('ux-prefs-panel');
            if (prefs) prefs.remove();
            injectPreferencesPanel();
        }
    };
    window.UXManager = UXManager;

    /* -------------------------------------------------------------------------
       FEATURE 1: MODERN THEME & DE-AI-IFICATION
       ------------------------------------------------------------------------- */
    function applyFeatureModernTheme() {
        const isModern = window.UX_FEATURES.modernTheme;
        if (isModern) {
            document.documentElement.setAttribute('data-ux-modern', 'true');
        } else {
            document.documentElement.removeAttribute('data-ux-modern');
        }
    }

    function applyFeatureLiveCalculation() {
        const isLive = window.UX_FEATURES.liveCalculation;
        if (isLive) {
            document.documentElement.setAttribute('data-ux-live', 'true');
        } else {
            document.documentElement.removeAttribute('data-ux-live');
        }
    }

    /* -------------------------------------------------------------------------
       FEATURE 2: LIVE REACTIVE CALCULATION ENGINE
       ------------------------------------------------------------------------- */
    let liveCalcDebounceTimer = null;

    function triggerLiveRecalculate() {
        if (!window.UX_FEATURES.liveCalculation) return;

        clearTimeout(liveCalcDebounceTimer);
        liveCalcDebounceTimer = setTimeout(() => {
            const calcBtn = document.getElementById('calculate-button');
            if (!calcBtn) return;

            // Check if required inputs have values
            const amountInput = document.getElementById('loan-amount');
            const rateInput = document.getElementById('interest-rate');
            const periodInput = document.getElementById('loan-period');
            const instInput = document.getElementById('monthly-installment');

            const activeRadio = document.querySelector('input[name="calc-target"]:checked');
            const activeKey = activeRadio ? activeRadio.value : 'installment';

            let canCalculate = true;
            if (activeKey !== 'amount' && (!amountInput || !amountInput.value.trim())) canCalculate = false;
            if (activeKey !== 'rate' && (!rateInput || !rateInput.value.trim())) canCalculate = false;
            if (activeKey !== 'period' && (!periodInput || !periodInput.value.trim())) canCalculate = false;
            if (activeKey !== 'installment' && (!instInput || !instInput.value.trim())) canCalculate = false;

            if (canCalculate) {
                // Silently trigger calculation without intrusive toast banner
                window.__UX_SILENT_CALC = true;
                calcBtn.click();
                setTimeout(() => {
                    window.__UX_SILENT_CALC = false;
                    updateMobileBottomBarValues();
                }, 100);
            }
        }, 220);
    }

    function setupLiveCalculationListeners() {
        const inputIds = [
            'loan-amount', 'interest-rate', 'loan-period', 'monthly-installment',
            'admin-fees', 'stamp-rate'
        ];
        inputIds.forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                el.addEventListener('input', triggerLiveRecalculate);
            }
        });
    }

    /* -------------------------------------------------------------------------
       FEATURE 3: QUICK TENOR STEPPER CHIPS
       ------------------------------------------------------------------------- */
    function isQuarterlyBasis() {
        const freqEl = document.getElementById('installment-freq');
        return !!(freqEl && freqEl.value === '3');
    }

    function applyFeatureQuickTenorChips() {
        const isEnabled = window.UX_FEATURES.quickTenorChips;
        let container = document.getElementById('ux-tenor-chips-wrapper');

        if (!isEnabled) {
            if (container) container.style.display = 'none';
            return;
        }

        const periodGroup = document.getElementById('group-period');
        if (!periodGroup) return;

        if (!container) {
            container = document.createElement('div');
            container.id = 'ux-tenor-chips-wrapper';
            container.className = 'ux-tenor-chips-container';
            periodGroup.parentNode.insertBefore(container, periodGroup.nextSibling);
        } else {
            container.style.display = '';
        }

        const isQ = isQuarterlyBasis();
        const lang = document.documentElement.lang || 'en';
        const isAr = lang === 'ar';

        // 10 tenors covering 1 to 10 years (increments of 12 months / 4 quarters) shown across all screen sizes
        // Monthly: [12, 24, 36, 48, 60, 72, 84, 96, 108, 120]
        // Quarterly: [4, 8, 12, 16, 20, 24, 28, 32, 36, 40]
        const tenors = isQ
            ? [4, 8, 12, 16, 20, 24, 28, 32, 36, 40]
            : [12, 24, 36, 48, 60, 72, 84, 96, 108, 120];

        const suffix = isQ
            ? (isAr ? 'ر' : 'q')
            : (isAr ? 'ش' : 'm');

        const unitName = isQ
            ? (isAr ? 'أرباع' : 'quarters')
            : (isAr ? 'شهر' : 'months');

        const existingChips = container.querySelectorAll('.ux-tenor-chip');

        if (existingChips.length === tenors.length) {
            // In-place update: ZERO DOM node recreation, ZERO height collapse, ZERO layout shift
            existingChips.forEach((chip, idx) => {
                const val = tenors[idx];
                const newText = val + suffix;
                if (chip.textContent !== newText) {
                    chip.textContent = newText;
                }
                chip.dataset.tenor = String(val);
                const years = isQ ? (val / 4) : (val / 12);
                chip.title = `${val} ${unitName} (${years} ${isAr ? 'سنوات' : 'yrs'})`;

                if (!chip.__ux_bound) {
                    chip.__ux_bound = true;
                    chip.addEventListener('click', () => {
                        const periodInput = document.getElementById('loan-period');
                        if (periodInput) {
                            periodInput.value = val;
                            periodInput.dispatchEvent(new Event('input', { bubbles: true }));
                            updateActiveTenorChip(val);
                            if (typeof window.updateLoanEndDateHint === 'function') window.updateLoanEndDateHint();
                            triggerLiveRecalculate();
                        }
                    });
                }
            });
        } else {
            container.innerHTML = '';
            tenors.forEach(val => {
                const chip = document.createElement('button');
                chip.type = 'button';
                chip.className = 'ux-tenor-chip';
                chip.textContent = val + suffix;
                chip.dataset.tenor = String(val);

                const years = isQ ? (val / 4) : (val / 12);
                chip.title = `${val} ${unitName} (${years} ${isAr ? 'سنوات' : 'yrs'})`;

                chip.__ux_bound = true;
                chip.addEventListener('click', () => {
                    const periodInput = document.getElementById('loan-period');
                    if (periodInput) {
                        periodInput.value = val;
                        periodInput.dispatchEvent(new Event('input', { bubbles: true }));
                        updateActiveTenorChip(val);
                        if (typeof window.updateLoanEndDateHint === 'function') window.updateLoanEndDateHint();
                        triggerLiveRecalculate();
                    }
                });
                container.appendChild(chip);
            });
        }

        // Sync active state
        const periodInput = document.getElementById('loan-period');
        if (periodInput) {
            updateActiveTenorChip(parseInt(periodInput.value, 10));
        }
    }

    function updateActiveTenorChip(currentVal) {
        const chips = document.querySelectorAll('.ux-tenor-chip');
        chips.forEach(chip => {
            const t = parseInt(chip.dataset.tenor, 10);
            chip.classList.toggle('is-active', t === currentVal);
        });
    }

    /* -------------------------------------------------------------------------
       FEATURE 4: MOBILE FLOATING BOTTOM SUMMARY BAR
       ------------------------------------------------------------------------- */
    function applyFeatureMobileBottomBar() {
        const isEnabled = window.UX_FEATURES.mobileBottomBar;
        let bar = document.getElementById('ux-mobile-bottom-bar');

        if (!isEnabled) {
            document.documentElement.removeAttribute('data-ux-bottom-bar');
            if (bar) bar.style.display = 'none';
            return;
        }

        document.documentElement.setAttribute('data-ux-bottom-bar', 'true');

        if (!bar) {
            bar = document.createElement('div');
            bar.id = 'ux-mobile-bottom-bar';
            bar.className = 'ux-mobile-bottom-bar';

            const isAr = document.documentElement.lang === 'ar';
            const isQ = isQuarterlyBasis();
            const instTitle = isQ
                ? (isAr ? 'القسط الربع سنوي' : 'Quarterly Inst.')
                : (isAr ? 'القسط الشهري' : 'Monthly Inst.');
            const detailsText = isAr ? 'التفاصيل ↑' : 'Details ↑';

            bar.innerHTML = `
                <div>
                    <span class="ux-bar-inst-label">${instTitle}</span>
                    <div id="ux-bar-inst-val" class="ux-bar-inst-val">-</div>
                </div>
                <button type="button" id="ux-bar-scroll-btn" class="ux-bar-action-btn">
                    <span>${detailsText}</span>
                </button>
            `;

            document.body.appendChild(bar);

            const scrollBtn = bar.querySelector('#ux-bar-scroll-btn');
            if (scrollBtn) {
                scrollBtn.addEventListener('click', () => {
                    const summary = document.getElementById('summary-section');
                    if (summary) {
                        summary.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                });
            }

            // Hide bottom bar when summary card is already in view (on mobile)
            const summarySec = document.getElementById('summary-section');
            if (summarySec && 'IntersectionObserver' in window) {
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        bar.style.opacity = entry.isIntersecting ? '0' : '1';
                        bar.style.pointerEvents = entry.isIntersecting ? 'none' : 'auto';
                    });
                }, { threshold: 0.2 });
                observer.observe(summarySec);
            }
        } else {
            bar.style.display = ''; // Defers strictly to CSS media query (@media max-width: 1023px)
        }

        updateMobileBottomBarLabels();
        updateMobileBottomBarValues();
    }

    function updateMobileBottomBarLabels() {
        const bar = document.getElementById('ux-mobile-bottom-bar');
        if (!bar) return;
        const isAr = document.documentElement.lang === 'ar';
        const isQ = isQuarterlyBasis();
        const labelEl = bar.querySelector('.ux-bar-inst-label');
        if (labelEl) {
            labelEl.textContent = isQ
                ? (isAr ? 'القسط الربع سنوي' : 'Quarterly Inst.')
                : (isAr ? 'القسط الشهري' : 'Monthly Inst.');
        }
    }

    function updateMobileBottomBarValues() {
        const barVal = document.getElementById('ux-bar-inst-val');
        if (!barVal) return;

        const mainInst = document.getElementById('summary-std-inst') || document.getElementById('monthly-installment');
        if (mainInst && mainInst.textContent && mainInst.textContent.trim() !== '-') {
            barVal.textContent = mainInst.textContent.trim();
        } else if (mainInst && mainInst.value && mainInst.value.trim()) {
            barVal.textContent = mainInst.value.trim();
        } else {
            barVal.textContent = '-';
        }
    }

    /* -------------------------------------------------------------------------
       FEATURE 5: MODERN TARGET SOLVER SELECTOR
       ------------------------------------------------------------------------- */
    function getSolverLabels() {
        const isQ = isQuarterlyBasis();
        const isAr = document.documentElement.lang === 'ar';

        return {
            installment: isQ ? (isAr ? 'القسط الربع سنوي' : 'Quarterly Inst.') : (isAr ? 'القسط الشهري' : 'Installment'),
            amount: isAr ? 'مبلغ القرض' : 'Loan Amount',
            rate: isAr ? 'سعر الفائدة' : 'Interest Rate',
            period: isQ ? (isAr ? 'المدة (أرباع)' : 'Period (qtrs)') : (isAr ? 'المدة (شهور)' : 'Period (mos)')
        };
    }

    function updateSolverSelectorLabels() {
        const selector = document.getElementById('ux-solver-selector');
        if (!selector) return;

        const isAr = document.documentElement.lang === 'ar';
        const labelEl = selector.querySelector('.ux-solver-label');
        if (labelEl) {
            labelEl.textContent = isAr ? 'المطلوب حسابه:' : 'Solve For:';
        }

        const labels = getSolverLabels();
        selector.querySelectorAll('.ux-solver-btn').forEach(btn => {
            const k = btn.dataset.target;
            if (labels[k]) {
                btn.textContent = labels[k];
            }
        });
    }

    function applyFeatureSolverSelector() {
        const isEnabled = window.UX_FEATURES.solverSelector;
        let selector = document.getElementById('ux-solver-selector');

        if (!isEnabled) {
            document.documentElement.removeAttribute('data-ux-solver');
            if (selector) selector.style.display = 'none';
            return;
        }

        document.documentElement.setAttribute('data-ux-solver', 'true');

        if (!selector) {
            const formCard = document.querySelector('#input-section > .bg-white');
            if (!formCard) return;

            const isAr = document.documentElement.lang === 'ar';
            const labelText = isAr ? 'المطلوب حسابه:' : 'Solve For:';
            const labels = getSolverLabels();

            selector = document.createElement('div');
            selector.id = 'ux-solver-selector';
            selector.className = 'ux-solver-container';

            const targets = [
                { key: 'installment', text: labels.installment },
                { key: 'amount', text: labels.amount },
                { key: 'rate', text: labels.rate },
                { key: 'period', text: labels.period }
            ];

            let buttonsHtml = '';
            targets.forEach(t => {
                buttonsHtml += `<button type="button" class="ux-solver-btn" data-target="${t.key}">${t.text}</button>`;
            });

            selector.innerHTML = `
                <div class="ux-solver-header">
                    <span class="ux-solver-label">${labelText}</span>
                </div>
                <div class="ux-solver-grid">${buttonsHtml}</div>
            `;

            // Insert above loan inputs
            const firstInput = document.getElementById('group-amount')?.parentElement;
            if (firstInput && firstInput.parentElement) {
                firstInput.parentElement.insertBefore(selector, firstInput);
            }
        } else {
            selector.style.display = 'block';
            updateSolverSelectorLabels();
        }

        // Wire button clicks (ensures pre-rendered buttons in index.html are bound)
        selector.querySelectorAll('.ux-solver-btn').forEach(btn => {
            if (!btn._uxBound) {
                btn._uxBound = true;
                btn.addEventListener('click', () => {
                    const targetKey = btn.dataset.target;
                    const radio = document.querySelector(`input[name="calc-target"][value="${targetKey}"]`);
                    if (radio) {
                        radio.checked = true;
                        radio.dispatchEvent(new Event('change', { bubbles: true }));
                        syncSolverSelectorActive();
                        triggerLiveRecalculate();
                    }
                });
            }
        });

        syncSolverSelectorActive();
    }

    function syncSolverSelectorActive() {
        const activeRadio = document.querySelector('input[name="calc-target"]:checked');
        const activeKey = activeRadio ? activeRadio.value : 'installment';

        const buttons = document.querySelectorAll('.ux-solver-btn');
        buttons.forEach(btn => {
            btn.classList.toggle('is-active', btn.dataset.target === activeKey);
        });
    }

    /* -------------------------------------------------------------------------
       SEGMENTED WORKFLOW NAVIGATION (DISABLED)
       ------------------------------------------------------------------------- */
    function cleanupSegmentedNav() {
        document.documentElement.removeAttribute('data-ux-nav');
        const tabsBar = document.getElementById('ux-workflow-tabs-bar');
        if (tabsBar) tabsBar.remove();

        const esCard = document.getElementById('early-settlement-section')?.closest('.hover-card');
        const ssCard = document.getElementById('self-sufficient-section')?.closest('.hover-card');
        if (esCard) esCard.classList.remove('ux-segmented-hidden');
        if (ssCard) ssCard.classList.remove('ux-segmented-hidden');
    }

    /* -------------------------------------------------------------------------
       UX PREFERENCES IN ABOUT MODAL (FOR INSTANT IN-APP REVERT / PREVIEW)
       ------------------------------------------------------------------------- */
    function injectPreferencesPanel() {
        const aboutBody = document.querySelector('#about-modal .overflow-y-auto');
        if (!aboutBody) return;

        let panel = document.getElementById('ux-prefs-panel');
        if (!panel) {
            panel = document.createElement('div');
            panel.id = 'ux-prefs-panel';
            panel.className = 'ux-prefs-card';
            aboutBody.appendChild(panel);
        }

        const isAr = (document.documentElement.lang || localStorage.getItem('language') || 'en') === 'ar';
        const panelTitle = isAr ? 'خيارات تخصيص الواجهة' : 'UI Customization Controls';
        const resetText = isAr ? 'استعادة الشكل الأصلي' : 'Revert to Original';
        const modernText = isAr ? 'تفعيل جميع التحسينات' : 'Enable All Modern Enhancements';

        const featureLabels = {
            modernTheme: isAr ? 'المظهر العصري (تصميم هادئ وبدون تشتيت)' : 'Modern Executive Theme',
            liveCalculation: isAr ? 'الحساب التلقائي المباشر أثناء الكتابة' : 'Live Recalculation on Typing',
            quickTenorChips: isAr ? 'أزرار سريعة لاختيار المدة بالشهور' : 'Quick Tenor Stepper Pills',
            mobileBottomBar: isAr ? 'شريط الملخص العائم للهواتف' : 'Mobile Sticky Summary Bar',
            solverSelector: isAr ? 'محدد المطلوب حسابه (بديل أزرار الراديو)' : 'Top Solver Selector'
        };

        let itemsHtml = '';
        Object.keys(DEFAULT_UX_FEATURES).forEach(key => {
            const label = featureLabels[key] || key;
            const isOn = !!window.UX_FEATURES[key];
            itemsHtml += `
                <div class="ux-prefs-item">
                    <span>${label}</span>
                    <button type="button" class="ux-prefs-toggle ${isOn ? 'is-on' : ''}" dir="ltr" data-feature="${key}" role="switch" aria-checked="${isOn}" aria-label="${label}">
                        <span class="ux-prefs-toggle-thumb"></span>
                    </button>
                </div>
            `;
        });

        panel.innerHTML = `
            <div class="ux-prefs-header">
                <span class="ux-prefs-title">
                    <svg class="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    ${panelTitle}
                </span>
                <button type="button" id="ux-revert-all-btn" class="ux-prefs-reset">${resetText}</button>
            </div>
            <div>${itemsHtml}</div>
            <div class="mt-2 pt-2 border-t border-gray-200 dark:border-gray-800 flex justify-end">
                <button type="button" id="ux-modern-all-btn" class="text-xs text-indigo-600 dark:text-indigo-400 font-semibold hover:underline">${modernText}</button>
            </div>
        `;

        // Wire toggle switches
        panel.querySelectorAll('.ux-prefs-toggle').forEach(tgl => {
            tgl.addEventListener('click', (e) => {
                e.stopPropagation();
                const fKey = tgl.dataset.feature;
                const nextVal = !window.UX_FEATURES[fKey];
                UXManager.set(fKey, nextVal);
            });
        });

        // Wire revert buttons
        const revertBtn = panel.querySelector('#ux-revert-all-btn');
        if (revertBtn) {
            revertBtn.addEventListener('click', () => {
                UXManager.resetAllToOriginal();
            });
        }

        const modernAllBtn = panel.querySelector('#ux-modern-all-btn');
        if (modernAllBtn) {
            modernAllBtn.addEventListener('click', () => {
                UXManager.resetAllToModern();
            });
        }
    }

    function updatePreferencesPanelUI() {
        const panel = document.getElementById('ux-prefs-panel');
        if (!panel) return;

        panel.querySelectorAll('.ux-prefs-toggle').forEach(tgl => {
            const fKey = tgl.dataset.feature;
            const isOn = !!window.UX_FEATURES[fKey];
            tgl.classList.toggle('is-on', isOn);
            tgl.setAttribute('aria-checked', isOn ? 'true' : 'false');
        });
    }

    /* -------------------------------------------------------------------------
       BOOTSTRAP & MUTATION MONITORING
       ------------------------------------------------------------------------- */
    function initUX() {
        UXManager.applyAll();
        setupLiveCalculationListeners();
        injectPreferencesPanel();

        // Listen for core calculation updates to sync bottom bar
        const origCalcBtn = document.getElementById('calculate-button');
        if (origCalcBtn) {
            origCalcBtn.addEventListener('click', () => {
                setTimeout(updateMobileBottomBarValues, 80);
            });
        }

        // Listen for radio button target switches to sync solver selector
        document.querySelectorAll('input[name="calc-target"]').forEach(radio => {
            radio.addEventListener('change', () => {
                syncSolverSelectorActive();
            });
        });

        // Listen for period input changes to sync active tenor chip
        const periodInput = document.getElementById('loan-period');
        if (periodInput) {
            periodInput.addEventListener('input', () => {
                updateActiveTenorChip(parseInt(periodInput.value, 10));
            });
        }

        // Listen for installment frequency / accrual basis changes (Monthly vs Quarterly)
        const freqSelect = document.getElementById('installment-freq');
        if (freqSelect) {
            freqSelect.addEventListener('change', () => {
                updateSolverSelectorLabels();
                applyFeatureQuickTenorChips();
                updateMobileBottomBarLabels();
            });
        }

        const colMonthlyBtn = document.getElementById('col-basis-monthly-btn');
        const colQuarterlyBtn = document.getElementById('col-basis-quarterly-btn');
        [colMonthlyBtn, colQuarterlyBtn].forEach(btn => {
            if (btn) {
                btn.addEventListener('click', () => {
                    setTimeout(() => {
                        updateSolverSelectorLabels();
                        applyFeatureQuickTenorChips();
                        updateMobileBottomBarLabels();
                    }, 60);
                });
            }
        });

        // Watch for language changes on <html> to dynamically re-localize UX components
        if ('MutationObserver' in window) {
            let lastObservedLang = document.documentElement.lang;
            let lastObservedDir = document.documentElement.dir;
            const langObserver = new MutationObserver(() => {
                const curLang = document.documentElement.lang;
                const curDir = document.documentElement.dir;
                if (curLang !== lastObservedLang || curDir !== lastObservedDir) {
                    lastObservedLang = curLang;
                    lastObservedDir = curDir;
                    UXManager.reLocalize();
                }
            });
            langObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initUX);
    } else {
        initUX();
    }

})();
