/**
 * js/ux-features.js - UX Enhancements (always on since v2.9.3)
 * The toggles panel ("UI Customization Controls") and the top solver
 * selector were removed in v2.9.3: the modern theme, live calculation,
 * quick tenor chips and mobile summary bar are now simply part of the
 * app, and the radio buttons beside each field are the single solver
 * control. The data-ux-* attributes below gate ux-modern.css and are
 * set unconditionally.
 */

(function () {
    'use strict';

    // UX Manager API (kept minimal: apply + re-localize only)
    const UXManager = {
        applyAll: function () {
            applyFeatureModernTheme();
            applyFeatureLiveCalculation();
            applyFeatureQuickTenorChips();
            applyFeatureMobileBottomBar();
            cleanupSegmentedNav();
        },
        reLocalize: function () {
            // Update localized labels without removing pre-rendered containers to prevent layout shift
            applyFeatureQuickTenorChips();
            updateMobileBottomBarLabels();
        }
    };
    window.UXManager = UXManager;

    /* -------------------------------------------------------------------------
       FEATURE 1: MODERN THEME & DE-AI-IFICATION
       ------------------------------------------------------------------------- */
    function applyFeatureModernTheme() {
        // Always on since v2.9.3 (toggles removed)
        document.documentElement.setAttribute('data-ux-modern', 'true');
    }

    function applyFeatureLiveCalculation() {
        // Always on since v2.9.3 (toggles removed)
        document.documentElement.setAttribute('data-ux-live', 'true');
    }

    /* -------------------------------------------------------------------------
       FEATURE 2: LIVE REACTIVE CALCULATION ENGINE
       ------------------------------------------------------------------------- */
    let liveCalcDebounceTimer = null;

    function triggerLiveRecalculate() {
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

    // Exposed so app.js can trigger a recalculation after the target
    // field changes (e.g. a field left empty becomes the target on blur).
    window.triggerLiveRecalculate = triggerLiveRecalculate;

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
        // Always on since v2.9.3 (toggles removed)
        let container = document.getElementById('ux-tenor-chips-wrapper');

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
        // Always on since v2.9.3 (toggles removed)
        let bar = document.getElementById('ux-mobile-bottom-bar');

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

    /* v2.9.3: top solver selector removed - the radio buttons beside
       each field are the single solver control. */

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

    /* v2.9.3: UI Customization Controls panel removed - all modern
       enhancements are now always on (see file header). */

    /* -------------------------------------------------------------------------
       BOOTSTRAP & MUTATION MONITORING
       ------------------------------------------------------------------------- */
    function initUX() {
        UXManager.applyAll();
        setupLiveCalculationListeners();

        // Listen for core calculation updates to sync bottom bar
        const origCalcBtn = document.getElementById('calculate-button');
        if (origCalcBtn) {
            origCalcBtn.addEventListener('click', () => {
                setTimeout(updateMobileBottomBarValues, 80);
            });
        }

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
