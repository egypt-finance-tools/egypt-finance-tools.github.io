# Graph Report - Loan-Calculator  (2026-11-22)

## Corpus Check
- 45 files · ~191,003 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: .css 5, .dat 2, .vbs 1)

## Summary
- 1536 nodes · 4125 edges · 102 communities (67 shown, 35 thin omitted)
- Extraction: 89% EXTRACTED · 11% INFERRED · 0% AMBIGUOUS · INFERRED: 453 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- make_xlsx_lib
- K
- js/datepicker.js
- add
- c
- js/logic.test.js
- decl
- js/app.js
- t
- Pl
- Io
- Vg
- sl
- js/logic.js
- js/selfsufficient.js
- na
- El
- a
- prefixed
- js/dateinput.js
- normalize
- sync
- _backup_original/js/datepicker.js
- js/ui.js
- js/collaterals.js
- _deleteIfExpired
- js/modals.js
- nc
- drawChart
- js/earlysettlement.js
- js/export.js
- js/formatters.js
- js/tooltip.js
- manifest.json
- _backup_original/js/logic.test.js
- _backup_original/js/app.js
- X_
- error
- js/history.js
- lo
- qr
- _backup_original/js/logic.js
- Vg
- async
- Pa
- js/pwa-install.js
- js/translations.js
- sw.js
- FC
- ja
- bo
- each
- gR
- ro
- Ak
- ao
- Ba
- bk
- ca
- Ia
- Za
- Io
- getProxyProcessor
- Gy
- hk
- Ma
- Wa
- nd
- nS
- OC
- prefixes
- qa
- showSourceCode
- Ua
- Vn
- WC
- cleanRaws
- ei
- _backup_original/js/selfsufficient.js
- _backup_original/js/dateinput.js
- ux-features.js
- sort
- _backup_original/js/ui.js
- _backup_original/js/collaterals.js
- _backup_original/js/modals.js
- drawChart
- _backup_original/js/earlysettlement.js
- J
- _backup_original/js/export.js
- _backup_original/js/formatters.js
- _backup_original/js/tooltip.js
- ul
- _backup_original/js/history.js
- iscore-directory.js
- _backup_original/js/pwa-install.js
- _backup_original/js/translations.js
- _backup_original/sw.js

## God Nodes (most connected - your core abstractions)
1. `make_xlsx_lib()` - 255 edges
2. `c()` - 52 edges
3. `t()` - 44 edges
4. `O()` - 41 edges
5. `runAllTests()` - 40 edges
6. `runAllTests()` - 40 edges
7. `bo()` - 39 edges
8. `S()` - 39 edges
9. `I()` - 35 edges
10. `N()` - 35 edges

## Surprising Connections (you probably didn't know these)
- `Io()` --indirect_call--> `js()`  [INFERRED]
  xlsx.mini.min.js → tailwind.js
- `yt()` --indirect_call--> `kt()`  [INFERRED]
  xlsx.mini.min.js → tailwind.js
- `Qt()` --indirect_call--> `Tl()`  [INFERRED]
  tailwind.js → xlsx.mini.min.js
- `bt()` --indirect_call--> `Rt()`  [INFERRED]
  xlsx.mini.min.js → tailwind.js
- `Lt()` --indirect_call--> `Rt()`  [INFERRED]
  xlsx.mini.min.js → tailwind.js

## Import Cycles
- None detected.

## Communities (102 total, 35 thin omitted)

### Community 1 - "make_xlsx_lib"
Cohesion: 0.05
Nodes (72): vt(), make_xlsx_lib(), Ai(), as(), Ba(), bi(), Br(), cs() (+64 more)

### Community 2 - "K"
Cohesion: 0.06
Nodes (45): _a(), ax(), Bf(), ea(), en(), ex(), Ff(), go() (+37 more)

### Community 3 - "js/datepicker.js"
Cohesion: 0.13
Nodes (47): attachDesktopCalendarListeners(), attachMobileCalendarListeners(), buildCalendarGrid(), clampDateToRange(), closeDesktopCalendar(), closePicker(), createDesktopCalendarModal(), createPickerModal() (+39 more)

### Community 4 - "add"
Cohesion: 0.05
Nodes (48): add(), already(), au(), calcBefore(), checkForWarning(), clean(), cleanBrackets(), cleanFromUnprefixed() (+40 more)

### Community 5 - "c"
Cohesion: 0.16
Nodes (57): B(), E(), an(), ao(), ar(), B(), bo(), c() (+49 more)

### Community 6 - "js/logic.test.js"
Cohesion: 0.09
Nodes (41): runAllTests(), testCalculateInstallmentDetails(), testCalculateLoanAmount(), testCalculateLoanInstallment(), testCalculateLoanInvalid(), testCalculateLoanPeriod(), testCalculateLoanQuarterly(), testCalculateLoanRate() (+33 more)

### Community 7 - "decl"
Cohesion: 0.08
Nodes (40): atrule(), beforeAfter(), block(), body(), checkMissedSemicolon(), Co(), colon(), comment() (+32 more)

### Community 8 - "js/app.js"
Cohesion: 0.13
Nodes (32): animateToggleBounce(), appCalculate(), checkUpdates(), clearMainCalculationResults(), closeMenu(), coreInputsFilled(), getNextEditableCoreInput(), handleKeyboard() (+24 more)

### Community 9 - "t"
Cohesion: 0.07
Nodes (30): arbitraryProperty(), create(), i(), forVariant(), gk(), info(), jC(), js() (+22 more)

### Community 10 - "Pl"
Cohesion: 0.09
Nodes (22): _2(), as(), c(), $d(), E2(), hh(), Kn(), Ld() (+14 more)

### Community 11 - "Io"
Cohesion: 0.18
Nodes (22): co(), Do(), Gr(), Hr(), hs(), Io(), jn(), Jr() (+14 more)

### Community 12 - "Vg"
Cohesion: 0.07
Nodes (29): Ae(), c2(), cy(), Dl(), dy(), f2(), Fg(), fy() (+21 more)

### Community 13 - "sl"
Cohesion: 0.16
Nodes (27): L(), Al(), bc(), El(), en(), fl(), gc(), Ha() (+19 more)

### Community 14 - "js/logic.js"
Cohesion: 0.17
Nodes (22): addMonthsClamped(), calculateEarlySettlement(), calculateInstallmentDetails(), calculateLoan(), calculatePeriodStampDutyInt(), calculateSettlementStampInt(), countCdPaymentsBeforeM1(), days360() (+14 more)

### Community 15 - "js/selfsufficient.js"
Cohesion: 0.25
Nodes (25): copySelfSufficientOffer(), fallbackCopyText(), generateSelfSufficientHtml(), getSsLang(), initSelfSufficient(), seedCd2DateFromBooking(), printSelfSufficientOffer(), refreshSelfSufficientLang() (+17 more)

### Community 16 - "na"
Cohesion: 0.10
Nodes (25): B_(), cx(), ec(), F_(), Fh(), fS(), fx(), gx() (+17 more)

### Community 17 - "El"
Cohesion: 0.08
Nodes (26): aa(), ac(), b2(), bx(), Cl(), cs(), El(), h_() (+18 more)

### Community 18 - "a"
Cohesion: 0.24
Nodes (26): a(), ae(), be(), ce(), De(), Ee(), fe(), ie() (+18 more)

### Community 19 - "prefixed"
Cohesion: 0.10
Nodes (25): check(), cloneDiv(), colorStops(), convertDirection(), fixAngle(), fixDirection(), fixRadial(), isHack() (+17 more)

### Community 20 - "js/dateinput.js"
Cohesion: 0.28
Nodes (22): DATE_CONFIG, dateBuildValue(), dateCompareISO(), dateFindSlashes(), dateGetSegmentByCursor(), dateGetSegmentByIndex(), dateIsValid(), dateIsValidZeroBased() (+14 more)

### Community 21 - "normalize"
Cohesion: 0.12
Nodes (21): append(), Cc(), constructor(), createTokenizer(), group(), index(), insertAfter(), insertBefore() (+13 more)

### Community 22 - "sync"
Cohesion: 0.24
Nodes (15): dp(), getAsyncError(), handleError(), L_(), messages(), pp(), prepareVisitors(), ri() (+7 more)

### Community 23 - "_backup_original/js/datepicker.js"
Cohesion: 0.13
Nodes (47): attachDesktopCalendarListeners(), attachMobileCalendarListeners(), buildCalendarGrid(), clampDateToRange(), closeDesktopCalendar(), closePicker(), createDesktopCalendarModal(), createPickerModal() (+39 more)

### Community 24 - "js/ui.js"
Cohesion: 0.18
Nodes (14): applyTheme(), closeScheduleUI(), ensureDropdownFocusStyles(), escapeHtml(), haptic, hideToast(), initPWA(), initSwipeToClose() (+6 more)

### Community 25 - "js/collaterals.js"
Cohesion: 0.28
Nodes (15): announceCollateralStatus(), applyMaxLoanAmount(), applySelfCoveringLoanAmount(), calculateSelfCoveringLoanAmount(), getCollateralSummary(), initCollaterals(), recalcCollateralMetrics(), renderCollaterals() (+7 more)

### Community 26 - "_deleteIfExpired"
Cohesion: 0.13
Nodes (17): delete(), _deleteIfExpired(), _emitEvictions(), _entriesAscending(), entriesAscending(), entriesDescending(), get(), _getItemValue() (+9 more)

### Community 27 - "js/modals.js"
Cohesion: 0.20
Nodes (11): attachModalSwipeDismiss(), closeTopModal(), disable(), enable(), forceUnlock(), init(), isAnyModalOrPickerOpen(), isMobileOrTouch() (+3 more)

### Community 28 - "nc"
Cohesion: 0.19
Nodes (13): ac(), dc(), ec(), hc(), ic(), ko(), lc(), nc() (+5 more)

### Community 29 - "drawChart"
Cohesion: 0.29
Nodes (6): _describeDonutSegment(), drawChart(), checkInView(), startAnimation(), step(), _polarToCartesian()

### Community 30 - "js/earlysettlement.js"
Cohesion: 0.42
Nodes (7): dateToISOString(), getLoanPeriod(), initEarlySettlement(), resetEarlySettlement(), setEarlySettlementState(), syncEarlySettlementConstraints(), updateEarlySettlement()

### Community 31 - "js/export.js"
Cohesion: 0.42
Nodes (7): announceExportStatus(), buildPrintReportHtmlDocument(), exportExcel(), loadXLSX(), printReport(), triggerPrintWithAndroidFallback(), yieldToMain()

### Community 32 - "js/formatters.js"
Cohesion: 0.28
Nodes (4): autoFitAllInputs(), autoFitInputText(), formatCurrencyInput(), restoreCursorPosition()

### Community 33 - "js/tooltip.js"
Cohesion: 0.47
Nodes (8): ensureEl(), getObstructedTop(), getViewport(), hide(), position(), schedulePosition(), show(), syncText()

### Community 34 - "manifest.json"
Cohesion: 0.22
Nodes (8): background_color, display, icons, name, orientation, short_name, start_url, theme_color

### Community 35 - "_backup_original/js/logic.test.js"
Cohesion: 0.09
Nodes (41): runAllTests(), testCalculateInstallmentDetails(), testCalculateLoanAmount(), testCalculateLoanInstallment(), testCalculateLoanInvalid(), testCalculateLoanPeriod(), testCalculateLoanQuarterly(), testCalculateLoanRate() (+33 more)

### Community 36 - "_backup_original/js/app.js"
Cohesion: 0.13
Nodes (31): animateToggleBounce(), appCalculate(), checkUpdates(), clearMainCalculationResults(), closeMenu(), coreInputsFilled(), getNextEditableCoreInput(), handleKeyboard() (+23 more)

### Community 37 - "X_"
Cohesion: 0.29
Nodes (7): cm(), dm(), eE(), hm(), mm(), rE(), X_()

### Community 38 - "error"
Cohesion: 0.38
Nodes (7): error(), fromOffset(), origin(), positionBy(), positionInside(), rangeBy(), Wr()

### Community 39 - "js/history.js"
Cohesion: 0.67
Nodes (5): deleteHistoryItem(), initHistory(), loadHistory(), renderHistoryList(), saveHistory()

### Community 40 - "lo"
Cohesion: 0.14
Nodes (34): bl(), Bn(), bs(), bt(), Ci(), cl(), dl(), eo() (+26 more)

### Community 41 - "qr"
Cohesion: 0.33
Nodes (6): blueGray(), coolGray(), lightBlue(), qr(), trueGray(), warmGray()

### Community 42 - "_backup_original/js/logic.js"
Cohesion: 0.17
Nodes (22): addMonthsClamped(), calculateEarlySettlement(), calculateInstallmentDetails(), calculateLoan(), calculatePeriodStampDutyInt(), calculateSettlementStampInt(), countCdPaymentsBeforeM1(), days360() (+14 more)

### Community 43 - "Vg"
Cohesion: 0.43
Nodes (7): Ah(), g_(), IS(), jo(), pr(), Sh(), y_()

### Community 44 - "async"
Cohesion: 0.50
Nodes (4): async(), catch(), finally(), then()

### Community 45 - "Pa"
Cohesion: 0.50
Nodes (3): OA(), Pa(), wk()

### Community 49 - "FC"
Cohesion: 0.67
Nodes (3): BC(), FC(), RootExit()

### Community 50 - "ja"
Cohesion: 0.67
Nodes (3): bd(), ja(), Jk()

### Community 51 - "bo"
Cohesion: 0.67
Nodes (3): bo(), TC(), Ue()

### Community 52 - "each"
Cohesion: 0.67
Nodes (3): each(), getIterator(), walk()

### Community 53 - "gR"
Cohesion: 1.00
Nodes (3): gR(), M0(), Yu()

### Community 54 - "ro"
Cohesion: 0.67
Nodes (3): LS(), ro(), To()

### Community 80 - "_backup_original/js/selfsufficient.js"
Cohesion: 0.25
Nodes (25): copySelfSufficientOffer(), fallbackCopyText(), generateSelfSufficientHtml(), getSsLang(), initSelfSufficient(), seedCd2DateFromBooking(), printSelfSufficientOffer(), refreshSelfSufficientLang() (+17 more)

### Community 81 - "_backup_original/js/dateinput.js"
Cohesion: 0.28
Nodes (22): DATE_CONFIG, dateBuildValue(), dateCompareISO(), dateFindSlashes(), dateGetSegmentByCursor(), dateGetSegmentByIndex(), dateIsValid(), dateIsValidZeroBased() (+14 more)

### Community 82 - "ux-features.js"
Cohesion: 0.20
Nodes (14): applyFeatureMobileBottomBar(), applyFeatureQuickTenorChips(), applyFeatureSolverSelector(), getSolverLabels(), initUX(), injectPreferencesPanel(), isQuarterlyBasis(), setupLiveCalculationListeners() (+6 more)

### Community 83 - "sort"
Cohesion: 0.22
Nodes (9): applyVariantOffset(), compare(), Lh(), qh(), recalculateVariantOffsets(), remapArbitraryVariantOffsets(), select(), sort() (+1 more)

### Community 84 - "_backup_original/js/ui.js"
Cohesion: 0.18
Nodes (14): applyTheme(), closeScheduleUI(), ensureDropdownFocusStyles(), escapeHtml(), haptic, hideToast(), initPWA(), initSwipeToClose() (+6 more)

### Community 85 - "_backup_original/js/collaterals.js"
Cohesion: 0.29
Nodes (14): announceCollateralStatus(), applyMaxLoanAmount(), applySelfCoveringLoanAmount(), calculateSelfCoveringLoanAmount(), getCollateralSummary(), initCollaterals(), recalcCollateralMetrics(), renderCollaterals() (+6 more)

### Community 86 - "_backup_original/js/modals.js"
Cohesion: 0.20
Nodes (11): attachModalSwipeDismiss(), closeTopModal(), disable(), enable(), forceUnlock(), init(), isAnyModalOrPickerOpen(), isMobileOrTouch() (+3 more)

### Community 87 - "drawChart"
Cohesion: 0.29
Nodes (6): _describeDonutSegment(), drawChart(), checkInView(), startAnimation(), step(), _polarToCartesian()

### Community 88 - "_backup_original/js/earlysettlement.js"
Cohesion: 0.42
Nodes (7): dateToISOString(), getLoanPeriod(), initEarlySettlement(), resetEarlySettlement(), setEarlySettlementState(), syncEarlySettlementConstraints(), updateEarlySettlement()

### Community 90 - "J"
Cohesion: 0.10
Nodes (25): Bh(), cr(), dr(), E_(), Eh(), _h(), I_(), J() (+17 more)

### Community 91 - "_backup_original/js/export.js"
Cohesion: 0.42
Nodes (7): announceExportStatus(), buildPrintReportHtmlDocument(), exportExcel(), loadXLSX(), printReport(), triggerPrintWithAndroidFallback(), yieldToMain()

### Community 92 - "_backup_original/js/formatters.js"
Cohesion: 0.28
Nodes (4): autoFitAllInputs(), autoFitInputText(), formatCurrencyInput(), restoreCursorPosition()

### Community 93 - "_backup_original/js/tooltip.js"
Cohesion: 0.47
Nodes (8): ensureEl(), getObstructedTop(), getViewport(), hide(), position(), schedulePosition(), show(), syncText()

### Community 94 - "ul"
Cohesion: 0.16
Nodes (14): br(), d2(), dx(), h2(), I2(), K_(), kt(), ly() (+6 more)

### Community 99 - "_backup_original/js/history.js"
Cohesion: 0.67
Nodes (5): deleteHistoryItem(), initHistory(), loadHistory(), renderHistoryList(), saveHistory()

### Community 101 - "iscore-directory.js"
Cohesion: 0.27
Nodes (12): baseMatch(), closeIscoreMenu(), counts(), exportCsv(), hl(), initListeners(), isIscoreMenuOpen(), onOpen() (+4 more)

## Knowledge Gaps
- **35 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `make_xlsx_lib()` connect `make_xlsx_lib` to `c`, `lo`, `Io`, `sl`, `a`, `normalize`, `nc`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Are the 38 inferred relationships involving `make_xlsx_lib()` (e.g. with `ac()` and `ae()`) actually correct?**
  _`make_xlsx_lib()` has 38 INFERRED edges - model-reasoned connections that need verification._
- **Should `tailwind.js` be split into smaller, more focused modules?**
  _Cohesion score 0.022988505747126436 - nodes in this community are weakly interconnected._
- **Why does `bt()` connect `lo` to `make_xlsx_lib`, `c`, `Io`, `Vg`, `sl`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Are the 18 inferred relationships involving `c()` (e.g. with `make_xlsx_lib()` and `bo()`) actually correct?**
  _`c()` has 18 INFERRED edges - model-reasoned connections that need verification._
- **Should `make_xlsx_lib` be split into smaller, more focused modules?**
  _Cohesion score 0.05092592592592592 - nodes in this community are weakly interconnected._
- **Why does `vt()` connect `make_xlsx_lib` to `tailwind.js`, `lo`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._