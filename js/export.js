// js/export.js - Export & Print Utilities (Print/PDF & Excel XLSX)
// Standalone module for handling report generation, printing, and Excel exports

(function () {
    'use strict';

    let _exportAppState = null;
    let _exportDateInputs = null;
    let xlsxLoadPromise = null;

/**
 * Initialize the Export module with application state and inputs
 * @param {Object} appState - Global application state
 * @param {Object} dateInputs - Reference to date input fields
 */
function initExport(appState, dateInputs) {
    _exportAppState = appState;
    _exportDateInputs = dateInputs;
}

// v2.9.52 (F3, warn-only): the shown result is stale when the inputs
// changed after the last Calculate. _exportAppState is the live AppState
// (initExport receives it by reference), so the flag is read live here.
function isStaleResult(appState) {
    return !!(appState && appState.isStale);
}

/**
 * Accessible polite screen-reader announcer for export actions
 * @param {string} msg - Announcement message
 */
function announceExportStatus(msg) {
    if (typeof announceLiveStatus === 'function') {
        announceLiveStatus('export-live-region', msg);
        return;
    }
    const liveRegion = document.getElementById('export-live-region');
    if (!liveRegion || !msg) return;
    liveRegion.textContent = '';
    setTimeout(() => {
        liveRegion.textContent = msg;
    }, 50);
}

/**
 * Yields execution back to the browser's main thread to prevent INP stalls
 * and allow UI components (spinners, toasts) to paint before heavy operations.
 * @returns {Promise<void>}
 */
function yieldToMain() {
    if (typeof window !== 'undefined' && 'scheduler' in window && typeof window.scheduler.yield === 'function') {
        return window.scheduler.yield();
    }
    return new Promise(resolve => setTimeout(resolve, 0));
}

/**
 * Lazy load XLSX library on first use
 * @returns {Promise} Resolves when XLSX is loaded
 */
function loadXLSX() {
    if (xlsxLoadPromise) return xlsxLoadPromise;
    if (typeof XLSX !== 'undefined') return Promise.resolve();

    xlsxLoadPromise = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = './xlsx.mini.min.js';
        script.async = true;
        script.onload = () => resolve();
        script.onerror = () => {
            xlsxLoadPromise = null; // Allow retry
            reject(new Error('Failed to load XLSX library'));
        };
        document.head.appendChild(script);
    });
    return xlsxLoadPromise;
}

// v2.9.58: A4 printable geometry (96 CSS px per inch). The schedule
// heading's page break is CONDITIONAL — the user often prints the summary
// alone (page 1 only), so a long schedule must still start on a fresh
// page; but when summary + schedule fit on one A4 page the break wastes
// half a page. Measure the print document's total height against one
// A4 page's printable height and drop the break only when everything
// fits. Any measurement failure keeps the break (pre-v2.9.58 behaviour).
const PRINT_PAGE_CONTENT_HEIGHT_PX = 1047; // A4 297mm minus 2x1cm @page margins
const PRINT_MEASURE_WIDTH_PX = 718; // A4 210mm minus 2x1cm @page margins
function applyConditionalScheduleBreak(doc) {
    if (!doc) return false;
    const h2 = doc.getElementById('print-schedule-title');
    if (!h2) return false;
    let fits = false;
    try { fits = doc.body.scrollHeight <= PRINT_PAGE_CONTENT_HEIGHT_PX; } catch (e) { fits = false; }
    if (fits) {
        h2.style.breakBefore = '';
        h2.style.pageBreakBefore = '';
    }
    return fits;
}

/**
 * Constructs and styles the printable HTML document inside the print iframe
 * Separates print DOM generation and CSS layout from print execution.
 * @param {Document} doc - iframe document
 * @param {Object} options - Cloned DOM nodes and language {summaryClone, scheduleClone, disclaimerClone, lang}
 */
function buildPrintReportHtmlDocument(doc, { summaryClone, scheduleClone, disclaimerClone, lang, stale }) {
    const safeLang = lang === 'ar' ? 'ar' : 'en';
    const html = doc.documentElement;
    html.lang = safeLang;
    html.dir = safeLang === 'ar' ? 'rtl' : 'ltr';
    html.className = 'light';

    const head = doc.head;
    const meta = doc.createElement('meta');
    meta.setAttribute('charset', 'UTF-8');
    head.appendChild(meta);

    const title = doc.createElement('title');
    title.textContent = 'Loan Report';
    head.appendChild(title);

    // Clone styles
    document.querySelectorAll('link[rel="stylesheet"]').forEach(link => head.appendChild(link.cloneNode(true)));
    document.querySelectorAll('style').forEach(style => head.appendChild(style.cloneNode(true)));

    const printStyles = doc.createElement('style');
    printStyles.textContent = `
        body { background-color: white !important; color: black !important; padding: 2rem; font-family: system-ui; }
        html { background-color: #ffffff !important; }
        .print-container { max-width: 800px; margin: 0 auto; display: block; }
        * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
        #summary-section { background: white !important; border: 2px solid #000; border-radius: 12px; color: black !important; box-shadow: none !important; margin-bottom: 2rem; }
        #summary-section * { color: black !important; text-shadow: none !important; }
        #summary-section .absolute { display: none !important; }
        
        /* Added Disclaimer Styling */
        #assumptions-panel { 
            border: 1px solid #e5e7eb !important; 
            background-color: #f9fafb !important; 
            margin-bottom: 2rem !important; 
            page-break-inside: avoid;
            color: #6b7280 !important;
            font-size: 0.75rem !important;
        }

        .summary-divider { background-color: #ccc !important; height: 1px !important; margin: 8px 0 !important; }
        
        /* Reset Tailwind CSS shadow variables */
        * {
            --tw-shadow: 0 0 #0000 !important;
            --tw-ring-shadow: 0 0 #0000 !important;
            --tw-ring-offset-shadow: 0 0 #0000 !important;
        }
        
        /* Reset ONLY container DIVs - NOT table/tr/td/th */
        #schedule-container,
        #schedule-container > div,
        #schedule-container > div > div,
        .table-container { 
            border: none !important; 
            box-shadow: none !important; 
            overflow: visible !important; 
            max-height: none !important;
        }
        
        /* Remove divide-y effect (border-top on rows) */
        tbody tr { border-top: none !important; }
        table { border-collapse: collapse; width: 100%; border: none !important; font-size: 10pt; }
        thead, tbody, tr, th, td { position: static !important; overflow: visible !important; }
        thead { display: table-header-group !important; }
        tbody { display: table-row-group !important; }
        tr { display: table-row !important; break-inside: avoid; page-break-inside: avoid; }
        th, td { display: table-cell !important; }
        thead th { 
            background-color: #f3f4f6 !important; 
            color: #000 !important; 
            border-bottom: 2px solid #000 !important; 
            font-weight: bold !important; 
            text-align: center !important; 
        }
        tbody td { border-bottom: 1px solid #e5e7eb !important; padding: 6px 8px !important; text-align: center !important; }
        thead th:not(:first-child), tbody td:not(:first-child) { text-align: right !important; }
        table th.hidden, table td.hidden { display: table-cell !important; }
        .info-icon,
        #period-reconcile-card,
        #target-reconcile-card,
        #calculation-fingerprint,
        .sched-detail-row,
        button {
            display: none !important;
        }
        .summary-collapse-wrapper:not(.expanded) {
            display: none !important;
            height: 0 !important;
            margin: 0 !important;
            padding: 0 !important;
            overflow: hidden !important;
        }
        #close-schedule-btn, #copy-summary-btn { display: none !important; }
        [data-stamp-col] { color: #7c3aed !important; }
        .bg-purple-50, .bg-purple-100\\/50 { background-color: #faf5ff !important; }
        .text-purple-600, .text-purple-700, .text-purple-400 { color: #7c3aed !important; }
        @page { size: A4; margin: 1cm; }
        .no-print { display: none !important; }
        .stale-print-note { border: 2px solid #d97706 !important; background-color: #fffbeb !important; color: #92400e !important; font-weight: bold !important; padding: 0.75rem 1rem !important; border-radius: 8px !important; margin-bottom: 1.5rem !important; text-align: center !important; font-size: 0.875rem !important; }
    `;
    head.appendChild(printStyles);

    const body = doc.body;
    body.className = 'lang-ready';

    // Clean up summaryClone and scheduleClone for a clean, professional printed document
    summaryClone.querySelectorAll('.info-icon').forEach(el => el.remove());
    summaryClone.querySelectorAll('.summary-collapse-wrapper:not(.expanded)').forEach(el => el.remove());
    summaryClone.querySelectorAll('button').forEach(el => el.remove());
    summaryClone.querySelector('#period-reconcile-card')?.remove();
    summaryClone.querySelector('#target-reconcile-card')?.remove();
    summaryClone.querySelector('#summary-final-inst-container')?.remove(); // v2.9.60: screen-only note
    summaryClone.querySelector('#calculation-fingerprint')?.remove();

    scheduleClone.querySelectorAll('.info-icon').forEach(el => el.remove());
    scheduleClone.querySelectorAll('.sched-detail-row').forEach(el => el.remove());
    scheduleClone.querySelectorAll('button').forEach(el => el.remove());

    const container = doc.createElement('div');
    container.className = 'print-container';

    // Add Header
    const h2 = doc.createElement('h2');
    h2.id = 'print-schedule-title';
    h2.className = 'text-xl font-bold mb-4 mt-8';
    h2.style.cssText = 'text-align: center; break-before: page; page-break-before: always;';
    h2.textContent = t(lang, 'scheduleTitle');

    // v2.9.52 (F3, warn-only): the printed report carries the stale
    // marker at the top, so a stale printout can never be presented as current.
    if (stale) {
        const note = doc.createElement('div');
        note.className = 'stale-print-note';
        note.textContent = t(lang, 'staleExportWarning');
        container.appendChild(note);
    }

    container.appendChild(summaryClone);
    if (disclaimerClone) container.appendChild(disclaimerClone);
    container.appendChild(h2);

    const tableWrapper = doc.createElement('div');
    tableWrapper.className = 'w-full';
    tableWrapper.appendChild(scheduleClone);
    container.appendChild(tableWrapper);

    // Footer
    const footer = doc.createElement('div');
    footer.style.cssText = 'margin-top: 2rem; padding-top: 1rem; text-align: center; font-size: 0.75rem; color: #64748b; border-top: 1px solid #cbd5e1; font-family: inherit;';

    const dateFormatted = formatDateTime(new Date());

    const isAr = safeLang === 'ar';
    const appTitle = isAr ? 'حاسبة القروض' : 'Loan Calculator';
    const genLabel = isAr ? 'تم الاستخراج بواسطة' : 'Generated by';
    const dateLabel = isAr ? 'تاريخ الطباعة:' : 'Printed:';

    footer.innerHTML = `<span>${genLabel} <strong>${appTitle}</strong></span> • <span>${dateLabel} <bdi dir="ltr" style="font-weight: 600; font-family: inherit;">${dateFormatted}</bdi></span>`;
    container.appendChild(footer);

    body.appendChild(container);
}

/**
 * Executes print with Android WebView bridge fallback.
 * Inside native Android WebViews, iframe.contentWindow.print() often fails silently.
 * This bridge projects the styled printable HTML into #android-native-print-host
 * and invokes top-level window.print(), cleaning up on afterprint.
 * @param {HTMLIFrameElement} printFrame - The print iframe
 * @param {Document} printDoc - The prepared iframe document
 */
function triggerPrintWithAndroidFallback(printFrame, printDoc) {
    const isAndroidWebView = /wv|Android.*Version\/[0-9]+\.[0-9]+|Capacitor/i.test(navigator.userAgent);

    const executeAndroidPrint = () => {
        let printHost = document.getElementById('android-native-print-host');
        if (!printHost) {
            printHost = document.createElement('div');
            printHost.id = 'android-native-print-host';
            document.body.appendChild(printHost);
        }

        const stylesHtml = Array.from(printDoc.head.querySelectorAll('style, link[rel="stylesheet"]'))
            .map(el => el.outerHTML)
            .join('\n');

        printHost.innerHTML = stylesHtml + printDoc.body.innerHTML;
        document.body.classList.add('is-printing-android');

        const cleanup = () => {
            document.body.classList.remove('is-printing-android');
            if (printHost) printHost.innerHTML = '';
            window.removeEventListener('afterprint', cleanup);
        };

        window.addEventListener('afterprint', cleanup);
        window.print();
        setTimeout(cleanup, 2500);
    };

    if (isAndroidWebView) {
        executeAndroidPrint();
    } else {
        try {
            printFrame.contentWindow.focus();
            printFrame.contentWindow.print();
        } catch (printErr) {
            console.warn("Iframe print failed, falling back to Android/native print bridge:", printErr);
            executeAndroidPrint();
        }
    }
}

/**
 * Handle print action for loan schedule and summary report
 */
async function printReport() {
    const appState = _exportAppState || (typeof AppState !== 'undefined' ? AppState : null);
    if (!appState || !appState.schedule || !appState.schedule.rows || appState.schedule.rows.length === 0) return;
    const frame = document.getElementById('print-frame');
    if (!frame) return;

    // Flush any pending schedule chunk renders before cloning DOM
    const schedBody = document.getElementById('schedule-body');
    if (schedBody && typeof schedBody._flushChunking === 'function') {
        schedBody._flushChunking();
    }

    const pdfBtn = document.getElementById('export-pdf-button');
    const spinner = pdfBtn?.querySelector('.export-spinner');
    const icon = pdfBtn?.querySelector('.export-icon');
    const textSpan = pdfBtn?.querySelector('.export-text');

    const setPdfLoading = (loading) => {
        if (!pdfBtn) return;
        pdfBtn.disabled = loading;
        pdfBtn.setAttribute('aria-busy', loading ? 'true' : 'false');
        if (spinner) spinner.classList.toggle('hidden', !loading);
        if (icon) icon.classList.toggle('hidden', loading);
        if (textSpan) textSpan.textContent = t(appState.lang, loading ? 'exportingPdf' : 'exportPdfButton');
    };

    setPdfLoading(true);
    await yieldToMain();

    try {
        const doc = frame.contentWindow.document;
        const summaryClone = document.getElementById('summary-section').cloneNode(true);
        const scheduleClone = document.getElementById('schedule-container').cloneNode(true);
        const disclaimerClone = document.getElementById('assumptions-panel')?.cloneNode(true);

        // v2.9.28 (§1.7): the old class-based query matched nothing
        // (the header div carries different padding classes), so the
        // printout kept the on-screen close button. Remove by id instead.
        const existingHeader = scheduleClone.querySelector('#schedule-header');
        if (existingHeader) existingHeader.remove();

        scheduleClone.classList.remove('hidden', 'max-h-0', 'opacity-0');
        scheduleClone.classList.add('block', 'opacity-100');
        scheduleClone.style.marginTop = '2rem';

        const tableContainer = scheduleClone.querySelector('.table-container');
        if (tableContainer) {
            tableContainer.style.maxHeight = 'none';
            tableContainer.style.overflow = 'visible';
            tableContainer.style.border = 'none';
        }

        // Safe DOM Construction for Print (Avoids doc.write XSS sink)
        doc.open();
        doc.write('<!DOCTYPE html><html><head></head><body></body></html>');
        doc.close();

        buildPrintReportHtmlDocument(doc, {
            summaryClone,
            scheduleClone,
            disclaimerClone,
            lang: appState.lang,
            stale: isStaleResult(appState)
        });

        // v2.9.58: conditional schedule break — size the iframe to the
        // A4 printable width so the measurement matches the printed
        // layout, wait for the cloned stylesheets, measure, restore.
        // Any failure keeps the break (the safe default).
        try {
            const prevFrameWidth = frame.style.width;
            frame.style.width = PRINT_MEASURE_WIDTH_PX + 'px';
            await new Promise(resolve => {
                let done = false;
                const finish = () => { if (!done) { done = true; resolve(); } };
                try {
                    if (doc.readyState === 'complete') finish();
                    else frame.addEventListener('load', finish, { once: true });
                } catch (e) { finish(); }
                setTimeout(finish, 500);
            });
            applyConditionalScheduleBreak(doc);
            frame.style.width = prevFrameWidth;
        } catch (e) { /* keep the break */ }

        // Show success toast before opening print dialog so it is clearly visible as dialog opens.
        // v2.9.52 (F3, warn-only): a stale print still prints, but the toast
        // warns instead of congratulating — and the printed file itself
        // carries the marker (buildPrintReportHtmlDocument, below).
        if (isStaleResult(appState)) {
            showToast(t(appState.lang, 'staleExportWarning'), 'warning');
            announceExportStatus(t(appState.lang, 'staleExportWarning'));
        } else {
            showToast(t(appState.lang, 'exportPdfSuccess'), "success");
            announceExportStatus(t(appState.lang, 'exportPdfSuccess'));
        }

        // Allow UI to repaint toast and restore button state before browser modal print dialog pauses JS execution
        setTimeout(() => {
            setPdfLoading(false);
            try {
                triggerPrintWithAndroidFallback(frame, doc);
            } catch (printErr) {
                console.error("Print dialog error:", printErr);
                showToast(t(appState.lang, 'exportPdfError'), "error");
            }
        }, 250);
    } catch (e) {
        console.error(e);
        showToast(t(appState.lang, 'exportPdfError'), "error");
        setPdfLoading(false);
        announceExportStatus(t(appState.lang, 'exportPdfError'));
    }
}

/**
 * Handle Excel (.xlsx) export of loan summary, schedule, and assumptions
 */
async function exportExcel() {
    const appState = _exportAppState || (typeof AppState !== 'undefined' ? AppState : null);
    if (!appState || !appState.schedule || !appState.schedule.rows || appState.schedule.rows.length === 0) return;

    const xlsxBtn = document.getElementById('export-xlsx-button');
    const spinner = xlsxBtn?.querySelector('.export-spinner');
    const icon = xlsxBtn?.querySelector('.export-icon');
    const textSpan = xlsxBtn?.querySelector('.export-text');

    const setXlsxLoading = (loading) => {
        if (!xlsxBtn) return;
        xlsxBtn.disabled = loading;
        xlsxBtn.setAttribute('aria-busy', loading ? 'true' : 'false');
        if (spinner) spinner.classList.toggle('hidden', !loading);
        if (icon) icon.classList.toggle('hidden', loading);
        if (textSpan) textSpan.textContent = t(appState.lang, loading ? 'exportingXlsx' : 'exportXlsxButton');
    };

    setXlsxLoading(true);
    showToast(t(appState.lang, 'exportXlsxStarting'));
    announceExportStatus(t(appState.lang, 'exportXlsxStarting'));
    await yieldToMain();

    try {
        try {
            await loadXLSX();
        } catch (e) {
            showToast(t(appState.lang, 'exportXlsxError'), "error");
            setXlsxLoading(false);
            announceExportStatus(t(appState.lang, 'exportXlsxError'));
            return;
        }

        const l = appState.lang;
        const res = appState.lastRes;
        const isRTL = l === 'ar';

        // 1. Prepare Loan Summary Data
        // Structure: [Label, "", "", "", "", Value] (Value in Col 5 for alignment)
        const summaryData = [
            [t(l, 'summaryTitle')], // Row 0: Title
            [t(l, 'loanAmountLabel'), "", "", "", "", res.P],
            [t(l, 'interestRateLabel'), "", "", "", "", res.R / 100], // Pass as decimal for % format
            [t(l, 'loanPeriodLabel'), "", "", "", "", res.N],
            [t(l, 'monthlyInstallmentLabel'), "", "", "", "", res.M],
            [t(l, 'totalInterestLabel'), "", "", "", "", res.TI],
            [t(l, 'totalSumLabel'), "", "", "", "", res.P + res.TI],
            [t(l, 'flatRateLabel'), "", "", "", "", res.FR / 100] // Pass as decimal for % format
        ];
        // v2.9.28 (§1.3): kind of each summary value, parallel to
        // summaryData — formats are keyed to the kind, not the row index,
        // so inserting a row can never mis-format another.
        const summaryKinds = ['text', 'currency', 'rate', 'int', 'currency', 'currency', 'currency', 'rate'];

        const isAdvanced = document.getElementById('advanced-toggle')?.checked;
        if (isAdvanced) {
            const adminVal = Number.parseFloat(document.getElementById('admin-fees')?.value) || 0;
            const fees = (res.P * adminVal) / 100;
            const netLoan = res.P - fees;

            summaryData.push([t(l, 'adminFeesLabel'), "", "", "", "", fees]);
            summaryKinds.push('currency');
            summaryData.push([t(l, 'netLoanLabel'), "", "", "", "", netLoan]);
            summaryKinds.push('currency');
            summaryData.push([t(l, 'firstInstAmountLabel'), "", "", "", "", res.m1_Payment]);
            summaryKinds.push('currency');

            // Add total stamp if present
            if (res.totalStamp && res.totalStamp > 0) {
                summaryData.push([t(l, 'totalStampLabel'), "", "", "", "", res.totalStamp]);
            summaryKinds.push('currency');
            }

            const dateLabelKey = isAdvanced ? 'bookingDateLabel' : 'startDateLabel';
            const dateVal = _exportDateInputs?.startNative?.value || document.getElementById('start-date-native')?.value;
            if (dateVal) {
                summaryData.push([t(l, dateLabelKey), "", "", "", "", dateVal]);
            summaryKinds.push('date');
            }
        }

        summaryData.push([]);
        summaryKinds.push('text');

        // 2. Prepare Schedule Data
        const scheduleTitleRow = [t(l, 'scheduleTitle')];

        // Check if any rows have stamps
        const hasAnyStamps = appState.schedule.rows.some(r => r.hasStamp && r.stamp > 0);

        // Build headers - add Stamp column if stamps exist
        const headers = hasAnyStamps
            ? [t(l, 'colMonth'), t(l, 'colDate'), t(l, 'colInstallment'), t(l, 'colBalance'), t(l, 'colInterest'), t(l, 'colPrincipal'), t(l, 'colRemaining'), t(l, 'totalStampLabel')]
            : [t(l, 'colMonth'), t(l, 'colDate'), t(l, 'colInstallment'), t(l, 'colBalance'), t(l, 'colInterest'), t(l, 'colPrincipal'), t(l, 'colRemaining')];

        const scheduleRows = appState.schedule.rows.map(r => {
            const locale = isRTL ? 'ar-EG-u-nu-latn' : 'en-US';
            const isAdv = document.getElementById('advanced-toggle')?.checked;
            let dateStr;
            if (isAdv) {
                dateStr = formatDisplayDate(r.rawDate);
            } else {
                dateStr = r.rawDate.toLocaleDateString(locale, { month: 'short', year: 'numeric' });
            }

            const instVal = r.inst !== undefined ? r.inst : (r.prin + r.int);

            // Base row data
            const rowData = [r.m, dateStr, Number.parseFloat(instVal.toFixed(2)), Number.parseFloat(r.bal.toFixed(2)), Number.parseFloat(r.int.toFixed(2)), Number.parseFloat(r.prin.toFixed(2)), Number.parseFloat(r.rem.toFixed(2))];

            // Add stamp column if stamps exist
            if (hasAnyStamps) {
                rowData.push(r.hasStamp && r.stamp > 0 ? Number.parseFloat(r.stamp.toFixed(2)) : '');
            }

            return rowData;
        });

        // 3a. Prepare Assumptions Data for Audit Trail
        // v2.9.28 (§1.5): the stamp/fees lines assert claims that are only
        // true when the corresponding input is non-zero — omit them
        // otherwise. The day-count line was reworded after checking
        // logic.js: regular accrual is R/12 per period on the reducing
        // balance; 30/360 applies only to the first period (advanced mode)
        // and to early-settlement accrual.
        const assumptionsData = [
            [],
            [t(l, 'assumptionsTitle')],
            [l === 'ar' ? '• طريقة احتساب الفائدة: الرصيد المتناقص (الأقساط المتساوية)' : '• Interest Calculation Method: Reducing Balance (Annuity)'],
            [l === 'ar' ? '• احتساب الفائدة: المعدل السنوي / 12 لكل فترة على الرصيد المتناقص، والفترة الأولى بالأيام 30/360 (في الوضع المتقدم)' : '• Interest accrual: annual rate / 12 per period on the reducing balance; first period day-counted 30/360 (advanced mode)'],
            [l === 'ar' ? '• التقريب: منزلتان عشريتان لكل قسط' : '• Rounding: 2 decimal places per installment'],
        ];
        const stampRateVal = Number.parseFloat(document.getElementById('stamp-rate')?.value) || 0;
        if (stampRateVal > 0 && res.totalStamp > 0) {
            assumptionsData.push([l === 'ar' ? '• الدمغة: ربع سنوية على أعلى رصيد مستحق' : '• Stamp: Quarterly on highest principal balance']);
        }
        const adminFeesVal = Number.parseFloat(document.getElementById('admin-fees')?.value) || 0;
        if (isAdvanced && adminFeesVal > 0) {
            assumptionsData.push([l === 'ar' ? '• الرسوم: تُخصم مقدماً، لا يتم إطفاؤها' : '• Fees: Deducted upfront, not amortized']);
        }
        assumptionsData.push(
            [],
            [l === 'ar' ? 'هذه الحاسبة توفر تقديرات فقط. النتائج ليست موافقة نهائية على القرض.' : 'This calculator provides estimates only. Results are not final loan approval.']
        );

        // 3b. Combine All Data
        // v2.9.52 (F3, warn-only): a stale export still exports, but the
        // file carries its own marker row at the very end — appended, never
        // inserted, so no existing cell moves and the fresh golden (143
        // cells) is untouched.
        const stale = isStaleResult(appState);
        const ws_data = [...summaryData, scheduleTitleRow, headers, ...scheduleRows, ...assumptionsData];
        if (stale) {
            ws_data.push([], [t(l, 'staleExportWarning')]);
        }
        const ws = XLSX.utils.aoa_to_sheet(ws_data);

        // v2.9.28 (§1.4): real Excel dates in both modes. aoa_to_sheet
        // leaves the date strings as text (unsortable; non-advanced mode
        // also dropped the day entirely), so overwrite the cells
        // explicitly. Display stays dd/mm/yyyy, so the file looks the
        // same as today's advanced-mode text.
        const schedFirstRowIdx = summaryData.length + 2;
        appState.schedule.rows.forEach((r, i) => {
            ws[XLSX.utils.encode_cell({ r: schedFirstRowIdx + i, c: 1 })] = { t: 'd', v: new Date(r.rawDate), z: 'dd/mm/yyyy' };
        });
        const summaryDateRowIdx = summaryKinds.indexOf('date');
        if (summaryDateRowIdx > 0) {
            const dateCellRef = XLSX.utils.encode_cell({ r: summaryDateRowIdx, c: 5 });
            const dateCell = ws[dateCellRef];
            if (dateCell && typeof dateCell.v === 'string') {
                const d = parseISODate(dateCell.v);
                if (d) ws[dateCellRef] = { t: 'd', v: d, z: 'dd/mm/yyyy' };
            }
        }

        // 4. MERGES
        if (!ws['!merges']) ws['!merges'] = [];

        // Determine last column based on whether stamps exist
        const lastCol = hasAnyStamps ? 6 : 5;

        // Merge Summary Title
        ws['!merges'].push({ s: { r: 0, c: 0 }, e: { r: 0, c: lastCol } });

        // Merge Summary Rows (Label A-E) - Value is in F (Col 5)
        for (let i = 1; i < summaryData.length - 1; i++) {
            ws['!merges'].push({ s: { r: i, c: 0 }, e: { r: i, c: 4 } });
        }

        // Merge Schedule Title
        const schedTitleRowIdx = summaryData.length;
        ws['!merges'].push({ s: { r: schedTitleRowIdx, c: 0 }, e: { r: schedTitleRowIdx, c: lastCol } });

        // v2.9.52 (F3): merge + style the stale marker row (the last row
        // of ws_data when stale; absent when fresh).
        if (stale) {
            const markerRowIdx = ws_data.length - 1;
            ws['!merges'].push({ s: { r: markerRowIdx, c: 0 }, e: { r: markerRowIdx, c: lastCol } });
            const markerCell = ws[XLSX.utils.encode_cell({ r: markerRowIdx, c: 0 })];
            if (markerCell) {
                markerCell.s = { font: { bold: true }, fill: { fgColor: { rgb: 'FFF3CD' } }, alignment: { horizontal: isRTL ? 'right' : 'left' } };
            }
        }

        // 5. STYLES & FORMATS
        const centerBoldStyle = { alignment: { horizontal: "center", vertical: "center" }, font: { bold: true, sz: 14 } };
        const labelStyle = { alignment: { horizontal: isRTL ? "right" : "left" }, font: { bold: true } };
        // For numbers, we rely on Excel's default right alignment for numbers, but ensure format
        const valueStyle = { alignment: { horizontal: "right" } }; // Force right
        const headerStyle = { alignment: { horizontal: "center", vertical: "center" }, font: { bold: true }, fill: { fgColor: { rgb: "F3F4F6" } } };

        // Apply Styles to Summary
        let cell = ws[XLSX.utils.encode_cell({ r: 0, c: 0 })];
        if (cell) cell.s = centerBoldStyle;

        for (let i = 1; i < summaryData.length; i++) {
            // Label Style
            let lbl = ws[XLSX.utils.encode_cell({ r: i, c: 0 })];
            if (lbl) lbl.s = labelStyle;

            // Value Format & Style
            let val = ws[XLSX.utils.encode_cell({ r: i, c: 5 })];
            if (val) {
                val.s = valueStyle;
                // Apply Number Formats by kind (see summaryKinds) — never
                // by row index. date/text rows get no number format.
                if (typeof val.v === 'number') {
                    const kind = summaryKinds[i];
                    if (kind === 'rate') {
                        val.z = '0.00%';
                    } else if (kind === 'int') {
                        val.z = '0';
                    } else if (kind === 'currency') {
                        val.z = '#,##0.00';
                    }
                }
            }
        }

        // Apply Styles to Schedule Title
        cell = ws[XLSX.utils.encode_cell({ r: schedTitleRowIdx, c: 0 })];
        if (cell) cell.s = centerBoldStyle;

        // Apply Styles to Headers
        const headerRowIdx = schedTitleRowIdx + 1;
        for (let c = 0; c < headers.length; c++) {
            cell = ws[XLSX.utils.encode_cell({ r: headerRowIdx, c: c })];
            if (cell) cell.s = headerStyle;
        }

        // 6. SETUP SHEET PROPERTIES
        ws['!dir'] = isRTL ? 'rtl' : 'ltr';
        // v2.9.28 (§1.2): one width per column — the base six, plus
        // Remaining, plus Stamp when stamps exist (7 / 8 total).
        ws['!cols'] = [{ wch: 6 }, { wch: 15 }, { wch: 15 }, { wch: 12 }, { wch: 12 }, { wch: 15 }, { wch: 15 }];
        if (hasAnyStamps) ws['!cols'].push({ wch: 15 });

        // 7. WRITE FILE
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Loan Calculation");
        XLSX.writeFile(wb, `Loan_Calculation_${Date.now()}.xlsx`);
        // v2.9.52 (F3, warn-only): warn instead of congratulating when stale.
        if (stale) {
            showToast(t(appState.lang, 'staleExportWarning'), 'warning');
            announceExportStatus(t(appState.lang, 'staleExportWarning'));
        } else {
            showToast(t(appState.lang, 'exportXlsxSuccess'), "success");
            announceExportStatus(t(appState.lang, 'exportXlsxSuccess'));
        }

    } catch (e) {
        console.error(e);
        showToast(t(appState.lang, 'exportXlsxError'), "error");
        announceExportStatus(t(appState.lang, 'exportXlsxError'));
    } finally {
        // v2.9.28 (§1.6): no deliberate delay — the spinner paints during
        // the real work (yieldToMain + the cached XLSX load).
        setXlsxLoading(false);
    }
}

// Global exposure
window.initExport = initExport;
window.printReport = printReport;
window.exportExcel = exportExcel;
window.loadXLSX = loadXLSX;
window.buildPrintReportHtmlDocument = buildPrintReportHtmlDocument;
window.applyConditionalScheduleBreak = applyConditionalScheduleBreak;
window.ExportManager = {
    init: initExport,
    printReport,
    exportExcel,
    loadXLSX,
    buildPrintReportHtmlDocument,
    applyConditionalScheduleBreak
};

// v2.9.60: Ctrl/Cmd+P runs the exact Print-button flow (the iframe clone)
// instead of the browser's native print, so both entry points produce one
// identical document — same curated sections, same footer, same conditional
// break, same stale marker. The @media print block in app.css stays as the
// fallback for menu-initiated prints, which cannot be intercepted.
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key && e.key.toLowerCase() === 'p') {
        e.preventDefault();
        window.printReport();
    }
});
})();
