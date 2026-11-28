/**
 * js/iscore-directory.js - i-Score Entity Directory (DPID Codes Lookup)
 * Comprehensive offline database of 447 Egyptian financial institutions, banks,
 * leasing companies, consumer finance, mortgage, microfinance and regulatory bodies.
 * 
 * Data compiled & verified by Ayman Alsebaey (Updated Nov 2026).
 * Integrated natively into Loan Calculator PWA.
 */

(function () {
    'use strict';

    const records = [
  {"code": "CB01280001", "ar": "المصرف المتحد", "en": "THE UNITED BANK", "category": "بنوك مصرية (مؤسسة في مصر)"},
  {"code": "CB13000001", "ar": "البنك التجاري الدولي – مصر", "en": "COMMERCIAL INTERNATIONAL BANK (CIB)", "category": "بنوك مصرية (مؤسسة في مصر)"},
  {"code": "CB14000001", "ar": "بنك بلوم – مصر", "en": "BLOM BANK EGYPT S.A.E.", "category": "بنوك مصرية (مؤسسة في مصر)", "note": "اندمج قانونيًا في بنك ABC مصر (IB49000001) مطلع 2023 — قد يظهر الكود في التقارير التاريخية", "status": "historical"},
  {"code": "CB15000001", "ar": "بنك الإمارات دبي الوطني – مصر", "en": "EMIRATES NBD EGYPT", "category": "بنوك مصرية (مؤسسة في مصر)"},
  {"code": "CB17000001", "ar": "بنك قناة السويس", "en": "SUEZ CANAL BANK", "category": "بنوك مصرية (مؤسسة في مصر)"},
  {"code": "CB19000001", "ar": "بنك أبوظبي الأول مصر", "en": "FIRST ABU DHABI BANK MISR (FABMISR)", "category": "بنوك مصرية (مؤسسة في مصر)", "alias": "بنك عودة Audi"},
  {"code": "CB20000001", "ar": "بنك بيت التمويل الكويتي – مصر (الأهلي المتحد سابقًا)", "en": "KUWAIT FINANCE HOUSE BANK - EGYPT (FORMERLY AHLI UNITED BANK EGYPT)", "category": "بنوك مصرية (مؤسسة في مصر)"},
  {"code": "CB23000001", "ar": "بنك فيصل الإسلامي المصري", "en": "FAISAL ISLAMIC BANK OF EGYPT", "category": "بنوك مصرية (مؤسسة في مصر)"},
  {"code": "CB24000001", "ar": "البنك الأهلي الكويتي – مصر", "en": "AL AHLI BANK OF KUWAIT - EGYPT", "category": "بنوك مصرية (مؤسسة في مصر)"},
  {"code": "CB25010001", "ar": "مصرف أبوظبي الإسلامي – مصر", "en": "ABU DHABI ISLAMIC BANK - EGYPT", "category": "بنوك مصرية (مؤسسة في مصر)"},
  {"code": "CB26000001", "ar": "بنك البركة مصر", "en": "AL BARAKA BANK EGYPT", "category": "بنوك مصرية (مؤسسة في مصر)"},
  {"code": "CB27000001", "ar": "بنك الكويت الوطني – مصر", "en": "NATIONAL BANK OF KUWAIT - EGYPT", "category": "بنوك مصرية (مؤسسة في مصر)"},
  {"code": "CB30000001", "ar": "بنك أبوظبي التجاري – مصر", "en": "ABU DHABI COMMERCIAL BANK - EGYPT (ADCB)", "category": "بنوك مصرية (مؤسسة في مصر)", "alias": "بنك الاتحاد الوطني UNB"},
  {"code": "CB32000001", "ar": "البنك المصري الخليجي", "en": "EGYPTIAN GULF BANK (EGBANK)", "category": "بنوك مصرية (مؤسسة في مصر)"},
  {"code": "CB33000001", "ar": "بنك إتش إس بي سي مصر", "en": "HSBC BANK EGYPT", "category": "بنوك مصرية (مؤسسة في مصر)"},
  {"code": "CB34000001", "ar": "بنك العمال المصري", "en": "EGYPTIAN WORKERS BANK", "category": "بنوك مصرية (مؤسسة في مصر)", "note": "دُمج عام 2008 مع بنك التنمية الصناعية (SB80000001) — كود تاريخي", "status": "historical"},
  {"code": "CC00010001", "ar": "بريميوم إنترناشيونال لخدمات الائتمان (بريميوم كارد)", "en": "PREMIUM INTERNATIONAL FOR CREDIT SERVICES", "category": "بطاقات وائتمان"},
  {"code": "CC96010001", "ar": "أمريكان إكسبريس مصر", "en": "AMEX EGYPT COMPANY", "category": "بطاقات وائتمان"},
  {"code": "FB36000001", "ar": "بنك نوفا سكوشا", "en": "THE BANK OF NOVA SCOTIA", "category": "فروع بنوك أجنبية", "note": "أنهى نشاطه وتخارج من السوق المصري — كود تاريخي", "status": "historical"},
  {"code": "FB37000001", "ar": "بنك عُمان الوطني", "en": "NATIONAL BANK OF OMAN", "category": "فروع بنوك أجنبية", "note": "أنهى نشاطه وتصفية فروعه في مصر — كود تاريخي", "status": "historical"},
  {"code": "FB38000001", "ar": "بنك المشرق", "en": "MASHREQBANK", "category": "فروع بنوك أجنبية"},
  {"code": "FB39000001", "ar": "البنك العربي", "en": "ARAB BANK", "category": "فروع بنوك أجنبية"},
  {"code": "FB51000001", "ar": "بنك أبوظبي الأول (فرع أجنبي سابقًا)", "en": "FIRST ABU DHABI BANK", "category": "فروع بنوك أجنبية", "note": "دُمجت فروعه مع بنك عودة في بنك أبوظبي الأول مصر FABMISR (CB19000001)", "alias": "بنك أبوظبي الوطني NBAD", "status": "historical"},
  {"code": "FB53000001", "ar": "سيتي بنك", "en": "CITIBANK N.A.", "category": "فروع بنوك أجنبية"},
  {"code": "FB57000001", "ar": "البنك الأهلي اليوناني", "en": "NATIONAL BANK OF GREECE (NBG)", "category": "فروع بنوك أجنبية", "note": "تخارج من السوق المصري — كود تاريخي", "status": "historical"},
  {"code": "FS00010001", "ar": "الشركة المصرية للتخصيم (إيجيبت فاكتورز)", "en": "EGYPT FACTORS", "category": "تخصيم واستثمار"},
  {"code": "FS00020001", "ar": "كاتاليست بارتنرز", "en": "CATALYST PARTNERS", "category": "تخصيم واستثمار"},
  {"code": "FS00030001", "ar": "تشارتر للاستشارات المالية", "en": "CHARTER FINANCIAL CONSULTANTS", "category": "تخصيم واستثمار"},
  {"code": "FS00040001", "ar": "شركة القاهرة للتخصيم (كايرو فاكتورز)", "en": "CAIRO FACTORS COMPANY", "category": "تخصيم واستثمار"},
  {"code": "FS00060001", "ar": "شركة مصر لرأس المال المخاطر", "en": "EGYPT VENTURE CAPITAL COMPANY (EVCC)", "category": "تخصيم واستثمار"},
  {"code": "FS00080001", "ar": "بيت الخبرة للتخصيم (تكنوفاكتورنج)", "en": "BEIT EL KHEBRA TECHNO FACTORING", "category": "تخصيم واستثمار"},
  {"code": "FS00100001", "ar": "بلتون لرأس المال المخاطر", "en": "BELTONE VENTURE CAPITAL", "category": "تخصيم واستثمار"},
  {"code": "FS00110001", "ar": "توسع للتخصيم", "en": "TAWASOA FOR FACTORING", "category": "تخصيم واستثمار"},
  {"code": "FS00120001", "ar": "كونتكت للتخصيم", "en": "CONTACT FACTORING", "category": "تخصيم واستثمار"},
  {"code": "FS00130001", "ar": "شركة ضمان مخاطر الائتمان (CGC)", "en": "CREDIT GUARANTEE COMPANY (CGC EGYPT)", "category": "تخصيم واستثمار"},
  {"code": "FS00140001", "ar": "كريديتور للتكنولوجيا المالية", "en": "CREDITOR FOR FINANCIAL TECHNOLOGY", "category": "تخصيم واستثمار"},
  {"code": "FS00150001", "ar": "QNB للتخصيم", "en": "QNB FACTORING", "category": "تخصيم واستثمار"},
  {"code": "FS00160001", "ar": "جلوبال كورب للتخصيم", "en": "GLOBAL CORP FACTORING", "category": "تخصيم واستثمار"},
  {"code": "FS98890001", "ar": "إندورس للتمويل والخدمات المالية غير المصرفية", "en": "ENDORSE FINANCE AND NON-BANKING FINANCIAL SERVICES", "category": "تخصيم واستثمار", "note": "ألغت الهيئة العامة للرقابة المالية الترخيص في فبراير 2024 — كود تاريخي", "status": "historical"},
  {"code": "HS00010001", "ar": "مدينة مصر للإسكان والتعمير (مدينة نصر سابقًا)", "en": "MADINET MASR FOR HOUSING AND DEVELOPMENT (FORMERLY MADINAT NASR)", "category": "عقارات وتطوير"},
  {"code": "HS00020001", "ar": "مجموعة عامر القابضة (عامر جروب)", "en": "AMER GROUP HOLDING COMPANY", "category": "عقارات وتطوير"},
  {"code": "HS00040001", "ar": "أشجار سيتي للتنمية والتطوير", "en": "ASHGAR CITY DEVELOPMENTS", "category": "عقارات وتطوير"},
  {"code": "HS00050001", "ar": "بالم هيلز للتعمير", "en": "PALM HILLS DEVELOPMENTS", "category": "عقارات وتطوير"},
  {"code": "HS00060001", "ar": "إيه آي سي فاينانس للتجارة", "en": "AIC-FINANCE FOR TRADING", "category": "عقارات وتطوير"},
  {"code": "HS00070001", "ar": "مجموعة مطاوع للاستثمار العقاري والسياحي (مطاوع جروب)", "en": "MOTAWEE GROUP FOR REAL ESTATE AND TOURISTIC INVESTMENT", "category": "عقارات وتطوير"},
  {"code": "HS00080001", "ar": "الدولية للتنمية العقارية وإدارة المشروعات", "en": "EL DAWLIA FOR REAL ESTATE DEVELOPMENT AND PROJECTS MANAGEMENT", "category": "عقارات وتطوير"},
  {"code": "HS00090001", "ar": "شركة البطل للإسكان والتعمير", "en": "AL BATAL FOR HOUSING AND DEVELOPMENT", "category": "عقارات وتطوير"},
  {"code": "HS00091001", "ar": "ماونتن فيو للتنمية والاستثمار العقاري", "en": "MOUNTAIN VIEW", "category": "عقارات وتطوير"},
  {"code": "HS00092001", "ar": "مجموعة بورتو القابضة (بورتو جروب)", "en": "PORTO GROUP", "category": "عقارات وتطوير"},
  {"code": "HS00093001", "ar": "الشركة الخليجية للإنشاء والتعمير", "en": "GULF BUILDING AND CONSTRUCTION", "category": "عقارات وتطوير"},
  {"code": "IB41000001", "ar": "التجاري وفا بنك إيجيبت", "en": "ATTIJARIWAFA BANK EGYPT", "category": "بنوك مصرية (مؤسسة في مصر)", "alias": "بنك باركليز Barclays"},
  {"code": "IB42000001", "ar": "ميدبنك", "en": "MIDBANK", "category": "بنوك مصرية (مؤسسة في مصر)"},
  {"code": "IB43000001", "ar": "بنك الشركة المصرفية العربية الدولية (saib)", "en": "SOCIETE ARABE INTERNATIONALE DE BANQUE (SAIB)", "category": "بنوك مصرية (مؤسسة في مصر)"},
  {"code": "IB44000001", "ar": "بنك كريدي أجريكول مصر", "en": "CREDIT AGRICOLE EGYPT", "category": "بنوك مصرية (مؤسسة في مصر)"},
  {"code": "IB45000001", "ar": "بنك قطر الوطني", "en": "QNB", "category": "بنوك مصرية (مؤسسة في مصر)", "alias": "قطر الوطني الأهلي QNB Al Ahli QNBAA"},
  {"code": "IB46000001", "ar": "بنك نكست (بنك الاستثمار العربي سابقًا)", "en": "BANK NXT (FORMERLY ARAB INVESTMENT BANK)", "category": "بنوك مصرية (مؤسسة في مصر)"},
  {"code": "IB47000001", "ar": "بنك التعمير والإسكان", "en": "HOUSING AND DEVELOPMENT BANK", "category": "بنوك مصرية (مؤسسة في مصر)"},
  {"code": "IB49000001", "ar": "بنك ABC مصر (المؤسسة العربية المصرفية)", "en": "BANK ABC EGYPT (ARAB BANKING CORPORATION)", "category": "بنوك مصرية (مؤسسة في مصر)"},
  {"code": "IB50000001", "ar": "البنك المصري لتنمية الصادرات (EBank)", "en": "EXPORT DEVELOPMENT BANK OF EGYPT (EBANK)", "category": "بنوك مصرية (مؤسسة في مصر)"},
  {"code": "IB54000001", "ar": "البنك العربي الأفريقي الدولي", "en": "ARAB AFRICAN INTERNATIONAL BANK", "category": "بنوك مصرية (مؤسسة في مصر)"},
  {"code": "LF08860001", "ar": "الشركة المصرية لخدمات التأجير التمويلي (فين ليس)", "en": "FINLEASE", "category": "تأجير تمويلي", "note": "الكود الأساسي (الأقدم) لنفس الشركة — كود تاريخي في العقود القديمة، واستُبدل بالكود LF98860001", "status": "historical"},
  {"code": "LF98500001", "ar": "الشركة الدولية للتأجير التمويلي (إنكوليس)", "en": "INTERNATIONAL COMPANY FOR LEASING (INCOLEASE)", "category": "تأجير تمويلي"},
  {"code": "LF98520001", "ar": "كوربليس للتأجير التمويلي", "en": "CORPORATE LEASING COMPANY EGYPT (CORPLEASE)", "category": "تأجير تمويلي"},
  {"code": "LF98530001", "ar": "سماء للتمويل", "en": "SAMA FINANCE S.A.E.", "category": "تأجير تمويلي"},
  {"code": "LF98540001", "ar": "التوفيق للتأجير التمويلي (إيه تي ليس)", "en": "AL TAWFEEK LEASING COMPANY (AT LEASE)", "category": "تأجير تمويلي"},
  {"code": "LF98550001", "ar": "أملاك للتمويل – مصر", "en": "AMLAK FINANCE EGYPT (AMLAK FOR MORTGAGE-EGYPT)", "category": "تأجير تمويلي", "note": "شركة تمويل عقاري لكن كودها مدرج ببادئة التأجير التمويلي LF"},
  {"code": "LF98560001", "ar": "تكنوليس للتأجير التمويلي", "en": "TECHNOLEASE", "category": "تأجير تمويلي"},
  {"code": "LF98570001", "ar": "الأهلي الكويتي – مصر للتأجير التمويلي", "en": "AL AHLI BANK OF KUWAIT - EGYPT LEASING CO.", "category": "تأجير تمويلي"},
  {"code": "LF98590001", "ar": "جي بي للتأجير التمويلي والتخصيم", "en": "GB LEASE", "category": "تأجير تمويلي"},
  {"code": "LF98600001", "ar": "ترو فاينانس للتأجير التمويلي (تروليس)", "en": "TRUE FINANCE LEASING (TRUELEASE)", "category": "تأجير تمويلي"},
  {"code": "LF98610001", "ar": "QNB للتأجير التمويلي", "en": "QNB LEASING", "category": "تأجير تمويلي"},
  {"code": "LF98620001", "ar": "أبوظبي الإسلامي للتمويل (أديفاينانس / أديليس)", "en": "ADIFINANCE (ADI LEASE)", "category": "تأجير تمويلي"},
  {"code": "LF98630001", "ar": "تمويل للتأجير التمويلي", "en": "TAMWEEL LEASING", "category": "تأجير تمويلي"},
  {"code": "LF98640001", "ar": "آرتشر فاينانس للتأجير التمويلي", "en": "ARCHER FINANCE LEASING", "category": "تأجير تمويلي", "note": "ألغت الهيئة العامة للرقابة المالية ترخيصها بالقرار رقم 191 لسنة 2025 — كود تاريخي", "status": "historical"},
  {"code": "LF98670001", "ar": "الأهلي للتأجير التمويلي والتخصيم", "en": "AL AHLY LEASING COMPANY", "category": "تأجير تمويلي"},
  {"code": "LF98680001", "ar": "كونتكت للتأجير التمويلي", "en": "CONTACT LEASING S.A.E.", "category": "تأجير تمويلي"},
  {"code": "LF98700001", "ar": "إي إف جي للحلول التمويلية", "en": "EFG CORP-SOLUTIONS", "category": "تأجير تمويلي"},
  {"code": "LF98710001", "ar": "العربي الأفريقي الدولي للتأجير التمويلي", "en": "ARAB AFRICAN INTERNATIONAL LEASING", "category": "تأجير تمويلي"},
  {"code": "LF98720001", "ar": "جلوبال ليس للتأجير التمويلي", "en": "GLOBAL LEASE", "category": "تأجير تمويلي"},
  {"code": "LF98730001", "ar": "يو إي فاينانس للتأجير التمويلي والتخصيم", "en": "UE FINANCE", "category": "تأجير تمويلي"},
  {"code": "LF98740001", "ar": "التعمير للتأجير التمويلي – الأولى", "en": "AL TAAMIR LEASING COMPANY (ALOULA)", "category": "تأجير تمويلي"},
  {"code": "LF98750001", "ar": "إنماء للتأجير التمويلي", "en": "ENMAA LEASING (ENMAA LIJARA COMPANY)", "category": "تأجير تمويلي"},
  {"code": "LF98760001", "ar": "يونايتد فاينانس (المتحدة للتمويل)", "en": "UNITED FINANCE", "category": "تأجير تمويلي"},
  {"code": "LF98770001", "ar": "بنك مصر للتأجير التمويلي (بي إم ليس)", "en": "BM LEASE", "category": "تأجير تمويلي"},
  {"code": "LF98780001", "ar": "تنمية للتأجير التمويلي (إيجي ليس)", "en": "TANMEYA LEASING (EGY LEASE)", "category": "تأجير تمويلي"},
  {"code": "LF98800001", "ar": "القاهرة للتأجير التمويلي", "en": "CAIRO LEASING CORPORATION (CLC)", "category": "تأجير تمويلي"},
  {"code": "LF98810001", "ar": "شركة التعمير والإسكان للتأجير التمويلي (HD Leasing)", "en": "HOUSING & DEVELOPMENT LEASING (HD LEASING)", "category": "تأجير تمويلي"},
  {"code": "LF98820001", "ar": "زيلا فاينانس", "en": "ZILLA FINANCE", "category": "تأجير تمويلي"},
  {"code": "LF98830001", "ar": "أور للتأجير التمويلي", "en": "AUR LEASING COMPANY", "category": "تأجير تمويلي"},
  {"code": "LF98860001", "ar": "الشركة المصرية لخدمات التأجير التمويلي (فين ليس)", "en": "FIN LEASE", "category": "تأجير تمويلي", "note": "الكود الفعّال المحدّث لنفس الشركة (فين ليس) — البديل للكود الأقدم LF08860001", "status": "active"},
  {"code": "LF98870001", "ar": "كاتاليست للتأجير التمويلي", "en": "CATALYST LEASING", "category": "تأجير تمويلي"},
  {"code": "LF98900001", "ar": "بلتون للتأجير التمويلي والتخصيم", "en": "BELTONE LEASING COMPANY", "category": "تأجير تمويلي"},
  {"code": "LF98910001", "ar": "إيزي ليس للتأجير التمويلي", "en": "EASY LEASE", "category": "تأجير تمويلي"},
  {"code": "LF98920001", "ar": "سكاي ليس للتأجير التمويلي", "en": "SKY LEASE", "category": "تأجير تمويلي"},
  {"code": "LF98930001", "ar": "تدبير للتأجير التمويلي والتخصيم", "en": "TADBIIR FOR LEASING AND FACTORING", "category": "تأجير تمويلي"},
  {"code": "LF98940001", "ar": "بروليس للتأجير التمويلي", "en": "PROLEASE", "category": "تأجير تمويلي"},
  {"code": "LF98950001", "ar": "إنفستيا للتأجير التمويلي", "en": "INVESTIA LEASING", "category": "تأجير تمويلي", "note": "ألغت الهيئة العامة للرقابة المالية الترخيص في أكتوبر 2024 — كود تاريخي", "status": "historical"},
  {"code": "LF98960001", "ar": "مصر فاينانس للخدمات المالية", "en": "MISR FINANCE FOR FINANCIAL SERVICES", "category": "تأجير تمويلي"},
  {"code": "LF98970001", "ar": "إليفيت للتأجير التمويلي", "en": "ELEVATE LEASING COMPANY", "category": "تأجير تمويلي"},
  {"code": "LF98980001", "ar": "النيل للتأجير التمويلي (نايل فاينانس)", "en": "NILE FINANCE LEASING (NFL)", "category": "تأجير تمويلي"},
  {"code": "LF98990001", "ar": "أمل مصر للتأجير التمويلي", "en": "AMEL EGYPT LEASING", "category": "تأجير تمويلي"},
  {"code": "MF00010001", "ar": "تنمية لخدمات المشروعات متناهية الصغر", "en": "TANMEYAH MICRO ENTERPRISE SERVICES", "category": "شركات تمويل متناهي الصغر"},
  {"code": "MF00020000", "ar": "الاتحاد المصري للتمويل متناهي الصغر", "en": "EGYPTIAN MICROFINANCE FEDERATION", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "note": "اتحاد مهني ممثل للقطاع وليس جهة إقراض", "unv": true},
  {"code": "MF00020001", "ar": "جمعية رجال الأعمال بالإسكندرية – مشروع تنمية المنشآت الصغيرة والحرفية", "en": "ALEXANDRIA BUSINESS ASSOCIATION - SMALL & MICRO ENTERPRISE", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00020002", "ar": "الجمعية المصرية لتنمية وتمويل المشروعات", "en": "EGYPTIAN ASSOCIATION FOR ENTERPRISE DEVELOPMENT AND FINANCING", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00020003", "ar": "جمعية رجال الأعمال والمستثمرين بالدقهلية", "en": "DAKAHLIYA BUSINESSMEN AND INVESTORS ASSOCIATION", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00020008", "ar": "الشركة الأولى للتمويل متناهي الصغر", "en": "FIRST COMPANY FOR MICROFINANCE", "category": "شركات تمويل متناهي الصغر"},
  {"code": "MF00020010", "ar": "فاروس للتمويل متناهي الصغر", "en": "FAROUS MICRO", "category": "شركات تمويل متناهي الصغر", "note": "أحد كودَي الشركة في السجلات المتداولة — يقابله الكود MF00020012 (حالة الترخيص غير مؤكدة رسميًا في قوائم الرقابة المالية المنشورة)", "status": "active"},
  {"code": "MF00020011", "ar": "كاش للتمويل متناهي الصغر", "en": "CASH MICROFINANCE COMPANY", "category": "شركات تمويل متناهي الصغر"},
  {"code": "MF00020012", "ar": "فاروس للتمويل متناهي الصغر", "en": "FAROUS MICROFINANCE CO.", "category": "شركات تمويل متناهي الصغر", "note": "أحد كودَي الشركة في السجلات المتداولة — يقابله الكود MF00020010 (حالة الترخيص غير مؤكدة رسميًا في قوائم الرقابة المالية المنشورة)", "status": "active"},
  {"code": "MF00020013", "ar": "أور للتمويل متناهي الصغر", "en": "AUR MICROFINANCE COMPANY", "category": "شركات تمويل متناهي الصغر"},
  {"code": "MF00020015", "ar": "شركة فينبي للتمويل متناهي الصغر", "en": "FINBI MICROFINANCE", "category": "شركات تمويل متناهي الصغر"},
  {"code": "MF00020018", "ar": "الخير للتمويل متناهي الصغر", "en": "ELKHEIR COMPANY FOR MICROFINANCE", "category": "شركات تمويل متناهي الصغر"},
  {"code": "MF00021002", "ar": "جمعية التنمية الاقتصادية والاجتماعية لأصحاب المعاش المبكر – القاهرة", "en": "ECONOMIC AND SOCIAL DEVELOPMENT ASSOCIATION FOR EARLY RETIREMENT", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "note": "مطابقة لقرارات إلغاء تراخيص التمويل متناهي الصغر الصادرة عن الرقابة المالية — كود تاريخي", "status": "historical"},
  {"code": "MF00021004", "ar": "جمعية شروق مصر للقروض متناهية الصغر", "en": "SHEROK MASR ASSOCIATION FOR MICROFINANCE", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021005", "ar": "جمعية سيدات الأعمال لتنمية الصناعات الصغيرة والمتوسطة", "en": "BUSINESS WOMEN ASSOCIATION FOR SMALL AND MEDIUM INDUSTRIES", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021006", "ar": "الجمعية المصرية لتنمية وتطوير المشروعات – ليد (LEAD)", "en": "LEAD FOUNDATION", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021007", "ar": "المؤسسة المصرية للتمويل", "en": "EGYPTIAN ASSOCIATION FOR FINANCING", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021008", "ar": "جمعية تنمية المجتمع المحلي بالكوم الأحمر – بلقاس – الدقهلية", "en": "LOCAL SOCIETY DEVELOPMENT ASSOCIATION - ELKOM ELAHMAR - BELQAS", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "note": "مطابقة لقرارات إلغاء تراخيص التمويل متناهي الصغر الصادرة عن الرقابة المالية — كود تاريخي", "status": "historical"},
  {"code": "MF00021009", "ar": "جمعية تنمية المشروعات الصغيرة والنهوض بالمجتمع (سجدا) – الجيزة", "en": "SMALL ENTERPRISES & SOCIETY DEVELOPMENT ASSOCIATION (SEDA) - GIZA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021014", "ar": "جمعية تنمية المجتمع المحلي بالمفتي – كفر شكر – القليوبية", "en": "LOCAL SOCIETY DEVELOPMENT ASSOCIATION - EL-MOFTY - KAFR SHOKR - QALYUBIA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021016", "ar": "جمعية تنمية المجتمع بميت أبو العربي – مركز الزقازيق – الشرقية", "en": "SOCIETY DEVELOPMENT ASSOCIATION - MIT ABU EL-ARABY - ZAGAZIG", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021019", "ar": "مؤسسة آفاق جديدة للتنمية الاجتماعية", "en": "NEW HORIZONS FOUNDATION FOR SOCIAL DEVELOPMENT", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021020", "ar": "جمعية قرية الأمل – القاهرة", "en": "HOPE VILLAGE SOCIETY - CAIRO", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021021", "ar": "مؤسسة أنا المصري", "en": "ANA EL-MASRY FOUNDATION", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021026", "ar": "جمعية سيدات أعمال المستقبل", "en": "FUTURE BUSINESS WOMEN ASSOCIATION", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021027", "ar": "جمعية رجال أعمال أسوان", "en": "ASWAN BUSINESSMEN ASSOCIATION", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021028", "ar": "جمعية نادي رجال أعمال نجع حمادي", "en": "BUSINESSMEN CLUB ASSOCIATION - NAGA HAMADI", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "note": "كود مكرر في السجلات المتداولة للجمعية — يماثله الكود MF00021132", "unv": true},
  {"code": "MF00021029", "ar": "جمعية رجال الأعمال لتنمية المجتمع بالشرقية", "en": "SHARKIA BUSINESSMEN ASSOCIATION FOR COMMUNITY DEVELOPMENT", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021030", "ar": "جمعية تنمية المشروعات الصغيرة ببني سويف (ريدك)", "en": "SMALL ENTERPRISES DEVELOPMENT ASSOCIATION - BENI SUEF (REDEC)", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021032", "ar": "جمعية رجال الأعمال بأسيوط", "en": "ASSIUT BUSINESSMEN ASSOCIATION", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "note": "مطابقة لقرارات إلغاء تراخيص التمويل متناهي الصغر الصادرة عن الرقابة المالية — كود تاريخي", "status": "historical"},
  {"code": "MF00021034", "ar": "جمعية تنمية المجتمع المحلي بعلي حمودة – بني سويف", "en": "LOCAL SOCIETY DEVELOPMENT ASSOCIATION - ALI HAMOUDA - BENI SUEF", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021037", "ar": "جمعية رجال الأعمال للتنمية بفرشوط", "en": "BUSINESSMEN ASSOCIATION FOR DEVELOPMENT - FARSHOUT", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021040", "ar": "الجمعية المصرية للتنمية الشاملة", "en": "EGYPTIAN ASSOCIATION FOR COMPREHENSIVE DEVELOPMENT", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021041", "ar": "جمعية تنمية المجتمع بطحلة – القليوبية", "en": "SOCIETY DEVELOPMENT ASSOCIATION - TAHLA - QALYUBIA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021043", "ar": "جمعية تنمية المجتمع بالعركي – نجع العركي", "en": "SOCIETY DEVELOPMENT ASSOCIATION - EL-ARAKY - NAGA EL-ARAKY", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021051", "ar": "جمعية فكرة للتنمية ورعاية الباعة الجائلين – المنيا", "en": "FEKRA ASSOCIATION FOR DEVELOPMENT & STREET VENDORS CARE - MINYA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021052", "ar": "المؤسسة الكاثوليكية للتنمية الشاملة", "en": "CATHOLIC FOUNDATION FOR COMPREHENSIVE DEVELOPMENT", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021054", "ar": "جمعية سان مارك بالمنيا", "en": "SAINT MARK ASSOCIATION - MINYA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021057", "ar": "جمعية المحافظة على القرآن الكريم بالتناغة الشرقية – أسيوط", "en": "QURAN PRESERVATION ASSOCIATION - EL-TANAGHA EL-SHARQIYA - ASSIUT", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021062", "ar": "جمعية تنمية البيئة والمجتمع بدندرة – قنا", "en": "ENVIRONMENT & SOCIETY DEVELOPMENT ASSOCIATION - DENDERA - QENA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021064", "ar": "جمعية تنمية المشروعات الصغيرة بالفيوم", "en": "SMALL ENTERPRISES DEVELOPMENT ASSOCIATION - FAYOUM", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021065", "ar": "جمعية تنمية المجتمع بفرشوط", "en": "SOCIETY DEVELOPMENT ASSOCIATION - FARSHOUT", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021067", "ar": "الجمعية المصرية لشباب المستثمرين ورجال الأعمال بسوهاج", "en": "EGYPTIAN ASSOCIATION FOR YOUNG INVESTORS & BUSINESSMEN - SOHAG", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021070", "ar": "الجمعية المصرية للتدريب والتنمية للمشروعات الصغيرة", "en": "EGYPTIAN ASSOCIATION FOR TRAINING & SMALL ENTERPRISES DEVELOPMENT", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021071", "ar": "مؤسسة الوفاء", "en": "EL-WAFAA FOUNDATION", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021072", "ar": "جمعية تنمية المجتمع ببندف – مركز منيا القمح – الشرقية", "en": "SOCIETY DEVELOPMENT ASSOCIATION - BANDAF - MINYA EL-QAMH - SHARKIA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021076", "ar": "مؤسسة حواء المستقبل – المنيا", "en": "FUTURE EVE FOUNDATION - MINYA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021082", "ar": "جمعية تنمية المجتمع بفيديمين – مركز سنورس – الفيوم", "en": "SOCIETY DEVELOPMENT ASSOCIATION - FIDIMIN - SENNOURES - FAYOUM", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "alias": "قدمين بقدمين فديمين فيديمين", "unv": true},
  {"code": "MF00021085", "ar": "جمعية تنمية المجتمع بتلراك – أولاد صقر – الشرقية", "en": "SOCIETY DEVELOPMENT ASSOCIATION - TELRAK - AWLAD SAQR - SHARKIA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021089", "ar": "جمعية تنمية المجتمع الريفي بقرية ديبونو – إدكو – البحيرة", "en": "RURAL SOCIETY DEVELOPMENT ASSOCIATION - DIBONO - BEHEIRA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021090", "ar": "جمعية مصر المحروسة بلدي – البحيرة", "en": "MASR EL-MAHROUSA BALADY - BEHEIRA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021097", "ar": "جمعية رابطة المرأة العربية – القاهرة", "en": "ALLIANCE FOR ARAB WOMEN - CAIRO", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021098", "ar": "جمعية الشابات المسلمات بالفشن", "en": "YOUNG MUSLIM WOMEN ASSOCIATION - EL-FASHN", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021103", "ar": "جمعية تنمية البيئة والأسرة (فدا) – قنا", "en": "FAMILY AND ENVIRONMENT DEVELOPMENT ASSOCIATION (FEDA) - QENA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021104", "ar": "مؤسسة أبناء مصر للتنمية المستدامة – أرض سلطان – المنيا", "en": "EGYPT SONS FOUNDATION FOR SUSTAINABLE DEVELOPMENT - MINYA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021109", "ar": "جمعية تنمية المجتمع بقرية البسايسة – الشرقية", "en": "SOCIETY DEVELOPMENT ASSOCIATION - BASAYSA - SHARKIA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021111", "ar": "جمعية نهوض وتنمية المرأة (ADEW)", "en": "ASSOCIATION FOR THE DEVELOPMENT AND ENHANCEMENT OF WOMEN (ADEW)", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021113", "ar": "جمعية الحياة الأفضل للتنمية المستدامة وتنمية المجتمع – أسيوط", "en": "BETTER LIFE ASSOCIATION FOR SUSTAINABLE DEVELOPMENT - ASSIUT", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021114", "ar": "باب رزق جميل", "en": "BAB RIZQ JAMEEL", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021115", "ar": "الجمعية الخيرية الرفاعية بتلة – المنيا", "en": "ELREFAYA CHARITY ASSOCIATION - TALAH - MINYA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021119", "ar": "مؤسسة دعم وتنمية منشآت الأعمال (بست - BEST)", "en": "BUSINESS ENTERPRISE SUPPORT TOOLS (BEST FOUNDATION)", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021121", "ar": "جمعية الخطارية لتنمية المجتمع", "en": "EL-KHATTARIYA SOCIETY DEVELOPMENT ASSOCIATION", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021122", "ar": "جمعية السلام المسيحي الخيري بقوص – قنا", "en": "EL-SALAM CHRISTIAN CHARITY ASSOCIATION - QOUS - QENA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021123", "ar": "الجمعية المصرية للتنمية – فرشوط – قنا", "en": "EGYPTIAN DEVELOPMENT ASSOCIATION - FARSHOUT - QENA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021124", "ar": "جمعية رؤية جديدة للتنمية – المنيا", "en": "NEW VISION FOR DEVELOPMENT - MINYA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021125", "ar": "الجمعية النسائية لتحسين الصحة – المفتي – كفر شكر – القليوبية", "en": "WOMEN'S HEALTH IMPROVEMENT ASSOCIATION - EL-MOFTY - KAFR SHOKR", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021126", "ar": "جمعية المستقبل الخيرية بأولاد عمرو – قنا", "en": "EL-MOSTAQBAL CHARITY ASSOCIATION - AWLAD AMR - QENA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021130", "ar": "جمعية المحروسة للتنمية – بني حسن – الشرقية", "en": "EL-MAHROUSA ASSOCIATION FOR DEVELOPMENT - BANI HASSAN - SHARKIA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021132", "ar": "جمعية نادي رجال أعمال نجع حمادي", "en": "BUSINESSMEN CLUB ASSOCIATION - NAGA HAMADI", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "note": "كود مكرر في السجلات المتداولة للجمعية — يماثله الكود MF00021028", "unv": true},
  {"code": "MF00021133", "ar": "جمعية تنمية المجتمع لرعاية المرأة الريفية بهرماس – سوهاج", "en": "SOCIETY DEVELOPMENT ASSOCIATION FOR RURAL WOMEN CARE - HERMAS", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021135", "ar": "جمعية تنمية المجتمع بالطيبة – الزقازيق – الشرقية", "en": "SOCIETY DEVELOPMENT ASSOCIATION - EL-TAYEBA - ZAGAZIG", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021143", "ar": "جمعية تنمية المجتمع ورعاية الأطفال ذوي الاحتياجات الخاصة بسوهاج", "en": "SOCIETY DEVELOPMENT & SPECIAL NEEDS CHILDREN CARE ASSOCIATION - SOHAG", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021145", "ar": "مؤسسة المستقبل لتنمية المجتمع بأرض سلطان – المنيا", "en": "EL-MOSTAQBAL FOUNDATION FOR SOCIETY DEVELOPMENT - MINYA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021147", "ar": "جمعية المرأة للتنمية الإنسانية (حياتي) – القليوبية", "en": "WOMEN ASSOCIATION FOR HUMAN DEVELOPMENT (HAYATY) - QALYUBIA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021149", "ar": "جمعية تنمية المجتمع بالعزية", "en": "SOCIETY DEVELOPMENT ASSOCIATION - EL-EZIYA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021150", "ar": "الجمعية المصرية لتنظيم الأسرة – أسوان", "en": "EGYPTIAN FAMILY PLANNING ASSOCIATION - ASWAN", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021151", "ar": "جمعية علشانك يا بلدي للتنمية المستدامة (AYB)", "en": "ALASHANEK YA BALADY ASSOCIATION FOR SUSTAINABLE DEVELOPMENT", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021156", "ar": "جمعية فجر الإسلام الخيرية لرعاية الأيتام والفقراء وتنمية المجتمع المحلي – بني سويف", "en": "ISLAMIC DAWN CHARITY ASSOCIATION - BENI SUEF", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021157", "ar": "مؤسسة المصريين للتنمية الشاملة – المنيا", "en": "EGYPTIANS FOUNDATION FOR COMPREHENSIVE DEVELOPMENT - MINYA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021158", "ar": "جمعية المستقبل لأجيال مصر للتنمية", "en": "FUTURE FOR EGYPT GENERATIONS DEVELOPMENT ASSOCIATION", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021161", "ar": "الجمعية الخيرية لأبناء الفيوم بالإسكندرية", "en": "FAYOUM SONS CHARITY ASSOCIATION - ALEXANDRIA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021166", "ar": "مؤسسة أغابي للتنمية – أرض سلطان – المنيا", "en": "AGAPE DEVELOPMENT FOUNDATION - MINYA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021169", "ar": "جمعية تنمية المجتمع بنجع العكرمي – قفط – قنا", "en": "SOCIETY DEVELOPMENT ASSOCIATION - NAGA EL-AKARMY - QENA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021173", "ar": "جمعية المستقبل للتمويل متناهي الصغر", "en": "FUTURE ASSOCIATION FOR MICROFINANCE", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021174", "ar": "مؤسسة التمويل الأولى (الأولى للتمويل متناهي الصغر)", "en": "FIRST MICROFINANCE FOUNDATION (FMF)", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021177", "ar": "جمعية أم القرى لتنمية المجتمع المحلي – كوم أمبو – أسوان", "en": "OM EL-KORA FOR LOCAL SOCIETY DEVELOPMENT - KOM OMBO", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021178", "ar": "جمعية تنمية المجتمع بالأقالتة – الأقصر", "en": "SOCIETY DEVELOPMENT ASSOCIATION - AQALTA - LUXOR", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "alias": "العقالتة", "unv": true},
  {"code": "MF00021180", "ar": "الجمعية الإنجيلية للتنمية المتواصلة بالمنيا", "en": "EVANGELICAL ASSOCIATION FOR CONTINUOUS DEVELOPMENT - MINYA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021181", "ar": "مؤسسة معًا للتنمية والبيئة – المنيا", "en": "TOGETHER FOUNDATION FOR DEVELOPMENT AND ENVIRONMENT - MINYA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021183", "ar": "جمعية النصر للتنمية الاجتماعية بالسيل الريفي بدار الضيافة – أسوان", "en": "EL-NASR ASSOCIATION FOR SOCIAL DEVELOPMENT - EL-SEIL EL-REIFY - ASWAN", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021188", "ar": "جمعية العفاف للنهوض بالمرأة والتنمية – أسيوط", "en": "AL-AFFAF ASSOCIATION FOR WOMEN ADVANCEMENT AND DEVELOPMENT - ASSIUT", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021189", "ar": "جمعية تنمية المجتمع بالعليقات", "en": "SOCIETY DEVELOPMENT ASSOCIATION - EL-OLEIQAT", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021194", "ar": "الجمعية الخيرية لتنمية المجتمع وخدمة البيئة بالقضاة – كفر الدوار – البحيرة", "en": "SOCIETY DEVELOPMENT ASSOCIATION - EL-QODAH - KAFR EL-DAWAR", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021196", "ar": "جمعية تنمية المجتمع بخارفة – قنا", "en": "SOCIETY DEVELOPMENT ASSOCIATION - KHARFA - QENA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021200", "ar": "جمعية تنمية المجتمع – بلانة ثالث – أسوان", "en": "SOCIETY DEVELOPMENT ASSOCIATION - BELANA THALETH - ASWAN", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021203", "ar": "الجمعية الخيرية الإسلامية لتنمية المجتمع بأبنوب – أسيوط", "en": "ISLAMIC CHARITY ASSOCIATION FOR SOCIETY DEVELOPMENT - ABNOUB", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021206", "ar": "مؤسسة تنمية الأسرة المصرية بأسوان", "en": "EGYPTIAN FAMILY DEVELOPMENT FOUNDATION - ASWAN", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021209", "ar": "جمعية تنمية المجتمع بالشيخ عيسى – قنا", "en": "SOCIETY DEVELOPMENT ASSOCIATION - EL-SHEIKH EISSA - QENA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021213", "ar": "جمعية تنمية المجتمع بكفر سبطاس – مركز طنطا – الغربية", "en": "SOCIETY DEVELOPMENT ASSOCIATION - KAFR SEBTAS - TANTA - GHARBIA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021214", "ar": "جمعية تنمية المجتمع بشبشير الحصة – الغربية", "en": "SOCIETY DEVELOPMENT ASSOCIATION - SHABSHIR EL-HESSA - GHARBIA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021215", "ar": "جمعية تنمية المجتمع لرعاية الأيتام بأبنوب – أسيوط", "en": "SOCIETY DEVELOPMENT ASSOCIATION FOR ORPHAN CARE - ABNOUB - ASSIUT", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021217", "ar": "جمعية الشبان المسيحية بأسوان", "en": "YOUNG MEN'S CHRISTIAN ASSOCIATION (YMCA) - ASWAN", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021218", "ar": "الجمعية الخيرية للرعاية الاجتماعية ببرج مغيزل – كفر الشيخ", "en": "CHARITY SOCIAL CARE ASSOCIATION - BORG MEGHEIZEL - KAFR EL-SHEIKH", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021219", "ar": "جمعية تنمية المجتمع المحلي بجزيرة ببا – بني سويف", "en": "LOCAL SOCIETY DEVELOPMENT ASSOCIATION - GEZIRET BEBA - BENI SUEF", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021220", "ar": "جمعية تنمية المجتمع المحلي بالشراونة قبلي – إدفو – أسوان", "en": "LOCAL SOCIETY DEVELOPMENT ASSOCIATION - SOUTH SHARAWNA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021221", "ar": "جمعية تنمية المجتمع بمشال – بسيون – الغربية", "en": "SOCIETY DEVELOPMENT ASSOCIATION - MESHAL - BASYOUN - GHARBIA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021222", "ar": "جمعية رابطة المرأة العربية – المنيا", "en": "ALLIANCE FOR ARAB WOMEN - MINYA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021227", "ar": "الجمعية النسائية للتنمية الشاملة – الدهسة – فرشوط", "en": "WOMEN'S ASSOCIATION FOR COMPREHENSIVE DEVELOPMENT - EL-DAHSA - FARSHOUT", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021231", "ar": "جمعية تنمية المجتمع للمشروعات الصغيرة والحرفية بسوهاج", "en": "COMMUNITY DEVELOPMENT ASSOCIATION FOR SMALL & CRAFT ENTERPRISES - SOHAG", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021242", "ar": "جمعية النداء للتنمية الاجتماعية – دشنا – قنا", "en": "EL-NEDAA ASSOCIATION FOR SOCIAL DEVELOPMENT - DESHNA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021244", "ar": "جمعية الشبان المسلمين بالقصير – البحر الأحمر", "en": "YOUNG MEN'S MUSLIM ASSOCIATION - EL-QOSEIR - RED SEA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021245", "ar": "جمعية تنمية المجتمعات المحلية والمشروعات الصغيرة (المبادرة)", "en": "LOCAL COMMUNITIES & SMALL ENTERPRISES DEVELOPMENT ASSOCIATION (AL-MOBADARA)", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021251", "ar": "جمعية تنمية المجتمع بأبنود – قنا", "en": "SOCIETY DEVELOPMENT ASSOCIATION - ABNOD - QENA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021252", "ar": "أيادينا للتنمية الشاملة", "en": "AYADINA FOR COMPREHENSIVE DEVELOPMENT", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021255", "ar": "جمعية تنمية المجتمع بالوقف – قنا", "en": "SOCIETY DEVELOPMENT ASSOCIATION - EL-WAQF - QENA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021256", "ar": "جمعية سيدات الأعمال بأسيوط", "en": "ASSIUT BUSINESS WOMEN ASSOCIATION", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021258", "ar": "جمعية تنمية المجتمع بدكران – أبو تيج – أسيوط", "en": "SOCIETY DEVELOPMENT ASSOCIATION - DEKRAN - ABU TIG", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021259", "ar": "جمعية تنمية المجتمع بالهيشة – العقال القبلي – البداري – أسيوط", "en": "SOCIETY DEVELOPMENT ASSOCIATION - EL-HEISHA - EL-BADARY - ASSIUT", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021260", "ar": "جمعية كنوز البردويل للتنمية الشاملة – العريش – شمال سيناء", "en": "KNOUZ EL-BARDAWIL ASSOCIATION FOR COMPREHENSIVE DEVELOPMENT - ARISH", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021261", "ar": "جمعية أبو بكر لتنمية المجتمع بالطود – الأقصر", "en": "ABU BAKR SOCIETY DEVELOPMENT ASSOCIATION - EL-TOD - LUXOR", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021262", "ar": "جمعية شباب مصر لتنمية المجتمع – الفيوم", "en": "EGYPT YOUTH FOR SOCIETY DEVELOPMENT - FAYOUM", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021263", "ar": "جمعية الرجاء والمحبة – نجع حمادي – قنا", "en": "EL-RAGAA & EL-MAHABA ASSOCIATION - NAGA HAMADI - QENA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021264", "ar": "جمعية تنمية المجتمع بساحل سليم – أسيوط", "en": "SOCIETY DEVELOPMENT ASSOCIATION - SAHEL SELIM - ASSIUT", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021274", "ar": "جمعية الوحدة الاجتماعية السكنية بمدينة الصف – الجيزة", "en": "SOCIAL HOUSING UNIT ASSOCIATION - EL-SAF - GIZA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021276", "ar": "الجمعية المصرية للشباب والتنمية – سوهاج", "en": "EGYPTIAN ASSOCIATION FOR YOUTH AND DEVELOPMENT - SOHAG", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021283", "ar": "جمعية تنمية المجتمع المحلي بالزيتون – بني سويف", "en": "LOCAL SOCIETY DEVELOPMENT ASSOCIATION - EL-ZAYTOUN - BENI SUEF", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021285", "ar": "جمعية تنمية المجتمع المحلي ببلفيا – بني سويف", "en": "LOCAL SOCIETY DEVELOPMENT ASSOCIATION - BELFIA - BENI SUEF", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021286", "ar": "جمعية خريجي أبيس للتنمية – الإسكندرية", "en": "ABIS GRADUATES ASSOCIATION FOR DEVELOPMENT - ALEXANDRIA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021288", "ar": "جمعية أصدقاء الوطن للتنمية الشاملة بالمنيا", "en": "FRIENDS OF THE HOMELAND ASSOCIATION FOR COMPREHENSIVE DEVELOPMENT - MINYA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021289", "ar": "جمعية تنمية المجتمع بسجين الكوم – قطور – الغربية", "en": "SOCIETY DEVELOPMENT ASSOCIATION - SEGIN EL-KOM - GHARBIA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021295", "ar": "جمعية تنمية المجتمع المحلي بدمشقين – الفيوم", "en": "LOCAL SOCIETY DEVELOPMENT ASSOCIATION - DAMASHQIN - FAYOUM", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021299", "ar": "جمعية تنمية المجتمع بأم شلباية – إدفو – أسوان", "en": "SOCIETY DEVELOPMENT ASSOCIATION - OM SHELBAYA - EDFU", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021301", "ar": "جمعية الغد المشرق – المنيا", "en": "SUNNY TOMORROW ASSOCIATION - MINYA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021304", "ar": "جمعية تنمية المجتمع الزراعي بأولاد يحيى – دار السلام – سوهاج", "en": "AGRICULTURAL SOCIETY DEVELOPMENT - AWLAD YAHIA - SOHAG", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021306", "ar": "المؤسسة المصرية للتنمية والتدريب – سوهاج", "en": "EGYPTIAN FOUNDATION FOR DEVELOPMENT AND TRAINING - SOHAG", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021310", "ar": "جمعية تنمية المجتمع ببئر عنبر – قنا", "en": "SOCIETY DEVELOPMENT ASSOCIATION - BIR ANBAR - QENA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021313", "ar": "الجمعية النسائية لتنمية المرأة الريفية بحجازة قبلي – نجع العواري – قنا", "en": "WOMEN'S ASSOCIATION FOR RURAL WOMEN DEVELOPMENT - HEGAZA QEBLI - QENA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021314", "ar": "جمعية تنمية المجتمع – نجع زيدان – قنا", "en": "SOCIETY DEVELOPMENT ASSOCIATION - NAGA ZEIDAN - QENA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021320", "ar": "جمعية تنمية المجتمع المحلي بالزرابي – بني سويف", "en": "LOCAL SOCIETY DEVELOPMENT ASSOCIATION - ZARABY - BENI SUEF", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021323", "ar": "جمعية تنظيم الأسرة – المنيا", "en": "FAMILY PLANNING ASSOCIATION - MINYA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021324", "ar": "مؤسسة سان مينا للخدمات الإنسانية – أرض سلطان – المنيا", "en": "SAN MINA FOUNDATION FOR HUMAN SERVICES - MINYA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021325", "ar": "جمعية الشابات المسيحية بالمنيا", "en": "YOUNG WOMEN'S CHRISTIAN ASSOCIATION (YWCA) - MINYA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021326", "ar": "جمعية سيدات الأعمال لتنمية المجتمع والمشروعات الصغيرة", "en": "BUSINESS WOMEN ASSOCIATION FOR SOCIETY & SMALL ENTERPRISES DEVELOPMENT", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021330", "ar": "جمعية تنمية المجتمع بزاوية سلطان – المنيا", "en": "SOCIETY DEVELOPMENT ASSOCIATION - ZAWYET SULTAN - MINYA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021346", "ar": "جمعية تنمية المجتمع بالغنايم – أسيوط", "en": "SOCIETY DEVELOPMENT ASSOCIATION - EL-GHANAYEM - ASSIUT", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021347", "ar": "جمعية تنمية المجتمع بالعونة – أسيوط", "en": "SOCIETY DEVELOPMENT ASSOCIATION - EL-AWNA - ASSIUT", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021352", "ar": "الجمعية المصرية لمبادرات المجتمع للتنمية – أسوان", "en": "EGYPTIAN ASSOCIATION FOR COMMUNITY INITIATIVES AND DEVELOPMENT - ASWAN", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021356", "ar": "جمعية تنمية المجتمع بالترامسة – قنا", "en": "SOCIETY DEVELOPMENT ASSOCIATION - EL-TARAMSA - QENA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021359", "ar": "جمعية تنمية قدرات المجتمع وحماية البيئة بقنا (ريديك)", "en": "COMMUNITY CAPABILITY & ENVIRONMENT PROTECTION ASSOCIATION (REDEC) - QENA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021360", "ar": "جمعية تنمية المجتمع بموشا – أسيوط", "en": "SOCIETY DEVELOPMENT ASSOCIATION - MOSHA - ASSIUT", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021362", "ar": "جمعية تنمية المجتمع للمرأة الريفية والحضرية بقنا", "en": "COMMUNITY DEVELOPMENT ASSOCIATION FOR RURAL AND URBAN WOMEN - QENA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021373", "ar": "كاريتاس مصر", "en": "CARITAS EGYPT", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021375", "ar": "الجمعية الإقليمية للتنمية والمشروعات بسوهاج", "en": "REGIONAL ASSOCIATION FOR DEVELOPMENT & ENTERPRISES - SOHAG", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021384", "ar": "جمعية تنمية المجتمع ببوريج – مركز قطور – الغربية", "en": "SOCIETY DEVELOPMENT ASSOCIATION - BOREIG - QOTOUR - GHARBIA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021400", "ar": "الجمعية الخيرية الإسلامية بنجع الدار – الأقصر", "en": "ISLAMIC CHARITY ASSOCIATION - NAGA EL-DAR - LUXOR", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021405", "ar": "الجمعية المصرية لمحبي العلم والعلماء – الإسكندرية", "en": "EGYPTIAN ASSOCIATION FOR LOVERS OF SCIENCE & SCHOLARS - ALEXANDRIA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021406", "ar": "جمعية تنمية المجتمع بجرجا", "en": "SOCIETY DEVELOPMENT ASSOCIATION - GIRGA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021413", "ar": "جمعية شموع للتنمية المستدامة – المنيا", "en": "SHOMOO ASSOCIATION FOR SUSTAINABLE DEVELOPMENT - MINYA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021416", "ar": "جمعية رجال الأعمال بشمال سيناء", "en": "NORTH SINAI BUSINESSMEN ASSOCIATION", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "note": "مطابقة لقرارات إلغاء تراخيص التمويل متناهي الصغر الصادرة عن الرقابة المالية — كود تاريخي", "status": "historical"},
  {"code": "MF00021420", "ar": "جمعية الصعيد للتربية والتنمية – القاهرة", "en": "ASSOCIATION OF UPPER EGYPT FOR EDUCATION AND DEVELOPMENT (AUEED) - CAIRO", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021422", "ar": "جمعية الخدمات الاجتماعية بجزيرة مطيرة – قنا", "en": "SOCIAL SERVICES ASSOCIATION - GEZIRET MATIRA - QENA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021424", "ar": "جمعية الطفولة والتنمية بأسيوط", "en": "CHILDHOOD AND DEVELOPMENT ASSOCIATION - ASSIUT", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021425", "ar": "جمعية تنمية الأسرة والمجتمع المحلي – الفيوم", "en": "FAMILY & LOCAL SOCIETY DEVELOPMENT ASSOCIATION - FAYOUM", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021427", "ar": "جمعية الإمام الحسين الدينية الخيرية", "en": "IMAM EL-HUSSEIN RELIGIOUS CHARITY ASSOCIATION", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021429", "ar": "جمعية تنظيم الأسرة", "en": "FAMILY PLANNING ASSOCIATION", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021430", "ar": "جمعية تنمية المجتمع المحلي بنزلة باقور – أسيوط", "en": "LOCAL SOCIETY DEVELOPMENT ASSOCIATION - NAZLET BAQOUR - ASSIUT", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021435", "ar": "جمعية تنمية المجتمع المحلي بطوخ الأقلام", "en": "LOCAL SOCIETY DEVELOPMENT ASSOCIATION - TOUKH EL-AQLAM", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021443", "ar": "جمعية مفتاح الحياة – الأقصر", "en": "KEY OF LIFE ASSOCIATION - LUXOR", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021446", "ar": "مركز خدمات التنمية والسكان", "en": "DEVELOPMENT AND POPULATION SERVICES CENTER", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021463", "ar": "جمعية تنمية المجتمع بنقادة – قنا", "en": "SOCIETY DEVELOPMENT ASSOCIATION - NAQADA - QENA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021477", "ar": "جمعية الشابات المسلمات بالعريش – شمال سيناء", "en": "YOUNG MUSLIM WOMEN ASSOCIATION - ARISH - NORTH SINAI", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021502", "ar": "مؤسسة فكرة للتعليم والتنمية", "en": "FEKRA FOUNDATION FOR EDUCATION AND DEVELOPMENT", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021518", "ar": "جمعية الواحة الجميلة لذوي الاحتياجات الخاصة وتنمية المجتمع – الفيوم", "en": "EL-WAHA EL-GAMILA ASSOCIATION FOR SPECIAL NEEDS & DEVELOPMENT - FAYOUM", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021527", "ar": "مؤسسة رخاء لتمويل وتطوير المشروعات الصغيرة", "en": "RAKHAA FOUNDATION FOR SMALL ENTERPRISES FINANCING & DEVELOPMENT", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021533", "ar": "جمعية المصري للتنمية والتدريب", "en": "EL-MASRY ASSOCIATION FOR DEVELOPMENT AND TRAINING", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021541", "ar": "جمعية تنمية المجتمع بنجع سبع – أسيوط", "en": "SOCIETY DEVELOPMENT ASSOCIATION - NAGA SABA - ASSIUT", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021543", "ar": "جمعية تنمية المجتمع بالعجميين – الفيوم", "en": "SOCIETY DEVELOPMENT ASSOCIATION - EL-AGAMYEEN - FAYOUM", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021548", "ar": "جمعية النهضة للإغاثة والتنمية بأبو غرير – أبو قرقاص – المنيا", "en": "EL-NAHDA ASSOCIATION FOR RELIEF & DEVELOPMENT - ABU GHOREIR - MINYA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021552", "ar": "جمعية أنا مصري للتنمية والتدريب بقنا", "en": "ANA MASRY ASSOCIATION FOR DEVELOPMENT & TRAINING - QENA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021553", "ar": "مؤسسة وادي النيل لرعاية عمال المحاجر – المنيا", "en": "WADI EL-NILE FOUNDATION FOR QUARRY WORKERS CARE - MINYA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021582", "ar": "مؤسسة بداية جديدة – أبو قرقاص – المنيا", "en": "NEW BEGINNING FOUNDATION (NEWBEG)", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021594", "ar": "المجمع الخيري الإسلامي بسفلاق – سوهاج", "en": "ISLAMIC CHARITY COMPLEX - SEFLAQ - SOHAG", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021609", "ar": "جمعية سيكم للتنمية – بلبيس – الشرقية", "en": "SEKEM DEVELOPMENT FOUNDATION - BELBEIS - SHARKIA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021615", "ar": "الجمعية الإيطالية للتمكين والتضامن (مايس - MAIS)", "en": "MAIS FOR EMPOWERMENT AND SOLIDARITY", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021621", "ar": "جمعية رعاية الصيادين والعاملين بالصيد – أسوان", "en": "FISHERMEN AND FISHING WORKERS CARE ASSOCIATION - ASWAN", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021635", "ar": "جمعية تنمية المجتمع المحلي بكوم الأطرون – القليوبية", "en": "LOCAL SOCIETY DEVELOPMENT ASSOCIATION - KOM EL-ATROUN - QALYUBIA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021639", "ar": "جمعية أجيال المستقبل للتنمية – المنيا", "en": "FUTURE GENERATIONS DEVELOPMENT ASSOCIATION - MINYA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021646", "ar": "جمعية تنمية المجتمع بدوينة – أبو تيج – أسيوط", "en": "DOWINA SOCIETY DEVELOPMENT ASSOCIATION", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021651", "ar": "جمعية تنمية المجتمع المحلي بنشيل – قطور – الغربية", "en": "LOCAL SOCIETY DEVELOPMENT ASSOCIATION - NESHEL", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021659", "ar": "جمعية تنمية المجتمع بالمنيرة الحديثة – قنا", "en": "SOCIETY DEVELOPMENT ASSOCIATION - EL-MONIRA EL-HADITHA - QENA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021673", "ar": "جمعية كوم المحرص لتنمية المجتمع – أبو قرقاص – المنيا", "en": "KOM EL-MAHRAS SOCIETY DEVELOPMENT ASSOCIATION - ABU QURQAS - MINYA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021684", "ar": "مؤسسة الكرمة للخدمات الإنسانية بالمنيا", "en": "EL-KARMA FOUNDATION FOR HUMAN SERVICES - MINYA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021697", "ar": "مؤسسة منة الله للتنمية – الجيزة", "en": "MENNAT ALLAH DEVELOPMENT FOUNDATION - GIZA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021701", "ar": "مؤسسة أولاد الملوك للتنمية الشاملة – المنيا", "en": "AWLAD EL-MELOUK FOUNDATION FOR COMPREHENSIVE DEVELOPMENT - MINYA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021710", "ar": "جمعية تنمية المجتمع بالصالحية ومقرها البياضية", "en": "SOCIETY DEVELOPMENT ASSOCIATION - EL-SALHYA (EL-BAYADIYA)", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021732", "ar": "جمعية المحبة لتنمية المجتمع بصفط – المنيا", "en": "EL-MAHABA SOCIETY DEVELOPMENT ASSOCIATION - SAFT - MINYA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021751", "ar": "جمعية الجيزويت والفرير للتنمية – المنيا", "en": "JESUITS AND FRERES DEVELOPMENT ASSOCIATION - MINYA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021755", "ar": "جمعية وادي النيل للتنمية – طهطا – سوهاج", "en": "WADI EL-NILE DEVELOPMENT ASSOCIATION - TAHTA - SOHAG", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021763", "ar": "جمعية الصحوة المصرية للتنمية الثقافية – الدقي – الجيزة", "en": "EGYPTIAN SAHWA FOR CULTURAL DEVELOPMENT - DOKKI - GIZA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021768", "ar": "جمعية الشروق لتنمية المرأة الريفية بنقادة – قنا", "en": "EL-SHEROUK ASSOCIATION FOR RURAL WOMEN DEVELOPMENT - NAQADA - QENA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021780", "ar": "جمعية البر لتنمية المجتمع المحلي بسيوة – مرسى مطروح", "en": "EL-BER ASSOCIATION FOR LOCAL SOCIETY DEVELOPMENT - SIWA - MATROUH", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021784", "ar": "جمعية ريادة الأعمال لتنمية المجتمع بطهطا – سوهاج", "en": "ENTREPRENEURSHIP ASSOCIATION FOR SOCIETY DEVELOPMENT - TAHTA - SOHAG", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021791", "ar": "جمعية أصدقاء المرور بأسيوط", "en": "TRAFFIC FRIENDS ASSOCIATION - ASSIUT", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021801", "ar": "جمعية تنمية المجتمع بالشامية – ساحل سليم – أسيوط", "en": "SOCIETY DEVELOPMENT ASSOCIATION - EL-SHAMYA - SAHEL SELIM", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021806", "ar": "جمعية تنمية المجتمع بنجع عمارة – نجع حمادي – قنا", "en": "SOCIETY DEVELOPMENT ASSOCIATION - NAGA EMARA - NAGA HAMADI", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021810", "ar": "مؤسسة أضواء المستقبل للتنمية – القاهرة", "en": "FUTURE LIGHTS DEVELOPMENT FOUNDATION - CAIRO", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021815", "ar": "مؤسسة نهضة بني سويف", "en": "BENI SUEF RENAISSANCE FOUNDATION", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021821", "ar": "جمعية تحديث الصناعات الصغيرة – جناكليس – الإسكندرية", "en": "SMALL INDUSTRIES MODERNIZATION ASSOCIATION - GIANACLIS - ALEXANDRIA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021856", "ar": "مؤسسة الأيدي الأمينة للتنمية الشاملة بنزلة العمودين", "en": "HONEST HANDS FOUNDATION FOR COMPREHENSIVE DEVELOPMENT", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021864", "ar": "مؤسسة خالد عبد الله للرعاية الاجتماعية – القاهرة", "en": "KHALED ABDALLAH FOUNDATION FOR SOCIAL CARE - CAIRO", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021869", "ar": "مؤسسة الحق والحياة للتنمية الشاملة – المنيا", "en": "RIGHT AND LIFE FOUNDATION FOR COMPREHENSIVE DEVELOPMENT - MINYA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021870", "ar": "جمعية أبناء مصر الحرة للخدمات الاجتماعية والأعمال الخيرية – المنيا", "en": "FREE EGYPT SONS ASSOCIATION FOR SOCIAL SERVICES AND CHARITY - MINYA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021872", "ar": "جمعية نهضة مصر للتنمية الشاملة", "en": "NAHDET MASR ASSOCIATION FOR COMPREHENSIVE DEVELOPMENT", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021900", "ar": "جمعية تنمية المجتمع بنجع الحجيري – قفط – قنا", "en": "SOCIETY DEVELOPMENT ASSOCIATION - NAGA EL-HEGIRY - QENA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021903", "ar": "مؤسسة الرعاية الأسقفية للخدمات الاجتماعية – الزمالك (EpiscoCare)", "en": "EPISCOPAL CARE ORGANIZATION FOR SOCIAL SERVICES (EPISCOCARE) - ZAMALEK", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021918", "ar": "مؤسسة د. عبد الأحد جمال الدين للتنمية", "en": "DR. ABDEL AHAD GAMAL EL-DIN DEVELOPMENT FOUNDATION", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021931", "ar": "مؤسسة أمان للتنمية البشرية وتنمية المجتمع بأسيوط", "en": "AMAN FOUNDATION FOR HUMAN & COMMUNITY DEVELOPMENT - ASSIUT", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021968", "ar": "مؤسسة حياة للتنمية المستدامة – المنيا", "en": "HAYAH FOUNDATION FOR SUSTAINABLE DEVELOPMENT - MINYA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021978", "ar": "جمعية نور الحياة للتنمية والتدريب – أبو قرقاص – المنيا", "en": "NOUR EL-HAYAH ASSOCIATION FOR DEVELOPMENT AND TRAINING - ABU QURQAS - MINYA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "note": "مطابقة لقرارات إلغاء تراخيص التمويل متناهي الصغر الصادرة عن الرقابة المالية — كود تاريخي", "status": "historical"},
  {"code": "MF00021979", "ar": "جمعية الكرامة لتنمية المجتمعات المحلية", "en": "EL-KARAMA ASSOCIATION FOR LOCAL COMMUNITIES DEVELOPMENT", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021986", "ar": "جمعية شباب المحرص للتنمية والأعمال الخيرية – المنيا", "en": "EL-MAHRAS YOUTH ASSOCIATION FOR DEVELOPMENT AND CHARITY - MINYA", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00021987", "ar": "مؤسسة حلم لتمويل المشروعات متناهية الصغر – بني سويف", "en": "HELM (DREAM) FOUNDATION FOR MICROFINANCE - BENI SUEF", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00022007", "ar": "جمعية تنمية المجتمع بالصلعا", "en": "SOCIETY DEVELOPMENT ASSOCIATION - EL-SALA'A", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "note": "مطابقة لقرارات إلغاء تراخيص التمويل متناهي الصغر الصادرة عن الرقابة المالية — كود تاريخي", "status": "historical"},
  {"code": "MF00030001", "ar": "ريفي لخدمات المشروعات متناهية الصغر", "en": "MICROFINANCE ENTERPRISE SERVICES COMPANY (REEFY)", "category": "شركات تمويل متناهي الصغر"},
  {"code": "MF00040001", "ar": "تساهيل للتمويل متناهي الصغر", "en": "TASAHEEL MICROFINANCE", "category": "شركات تمويل متناهي الصغر"},
  {"code": "MF00050001", "ar": "مؤسسة التضامن للتمويل الأصغر", "en": "AL TADAMUN MICROFINANCE FOUNDATION", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00060001", "ar": "جمعية تنمية المشروعات الصغيرة ببورسعيد (SEDAP)", "en": "SMALL ENTERPRISES DEVELOPMENT ASSOCIATION OF PORT SAID (SEDAP)", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00070001", "ar": "الهيئة القبطية الإنجيلية للخدمات الاجتماعية (CEOSS)", "en": "COPTIC EVANGELICAL ORGANIZATION FOR SOCIAL SERVICES (CEOSS)", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00090001", "ar": "مؤسسة مصر الخير", "en": "MISR EL-KHEIR FOUNDATION", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "note": "كود نشاط التمويل متناهي الصغر لمؤسسة مصر الخير — بينما الكود NG00010001 يخص الكيان الأهلي العام", "unv": true},
  {"code": "MF00100001", "ar": "سندة للتمويل متناهي الصغر", "en": "SANDAH MICROFINANCE", "category": "شركات تمويل متناهي الصغر"},
  {"code": "MF00110001", "ar": "أمان للتمويل متناهي الصغر", "en": "AMAN MICROFINANCE", "category": "شركات تمويل متناهي الصغر"},
  {"code": "MF00120001", "ar": "تمويلي للتمويل متناهي الصغر", "en": "TAMWEELY MICROFINANCE", "category": "شركات تمويل متناهي الصغر"},
  {"code": "MF00121007", "ar": "إرادة للتمويل متناهي الصغر", "en": "ERADA MICROFINANCE", "category": "شركات تمويل متناهي الصغر"},
  {"code": "MF00130001", "ar": "فوري للتمويل متناهي الصغر", "en": "FAWRY MICROFINANCE", "category": "شركات تمويل متناهي الصغر"},
  {"code": "MF00131007", "ar": "إنجاز للتمويل متناهي الصغر", "en": "INGAZ MICROFINANCE", "category": "شركات تمويل متناهي الصغر"},
  {"code": "MF00140001", "ar": "بساطة للتمويل متناهي الصغر", "en": "BASATA MICROFINANCE", "category": "شركات تمويل متناهي الصغر", "alias": "فيتاس مصر Vitas"},
  {"code": "MF00150001", "ar": "المؤسسة العامة للتكافل الاجتماعي", "en": "GENERAL FOUNDATION FOR SOCIAL SOLIDARITY", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00160001", "ar": "الجمعية المصرية لمساعدة صغار الصناع والحرفيين (ESED)", "en": "EGYPTIAN SMALL ENTERPRISE DEVELOPMENT ASSOCIATION (ESED)", "category": "جمعيات ومؤسسات أهلية (متناهي الصغر)", "unv": true},
  {"code": "MF00180001", "ar": "الأهلي كابيتال للتمويل متناهي الصغر – تمكين", "en": "AL AHLY CAPITAL FOR MICROFINANCE (TAMKEEN)", "category": "شركات تمويل متناهي الصغر"},
  {"code": "MF00190001", "ar": "بدايتي للتمويل متناهي الصغر", "en": "BEDAYTI MICROFINANCE COMPANY", "category": "شركات تمويل متناهي الصغر"},
  {"code": "MF00200001", "ar": "إيزي كريديت للتمويل متناهي الصغر", "en": "EASY CREDIT FOR MICROFINANCE", "category": "شركات تمويل متناهي الصغر"},
  {"code": "MF00210001", "ar": "المصرية للتمويل متناهي الصغر – مكسب", "en": "EGYPTIAN FOR MICROFINANCE (MAKSAB)", "category": "شركات تمويل متناهي الصغر", "note": "ألغت الهيئة العامة للرقابة المالية الترخيص في نوفمبر 2025 — كود تاريخي", "status": "historical"},
  {"code": "MF00220001", "ar": "ثقة للتمويل متناهي الصغر", "en": "THIQA MICROFINANCE", "category": "شركات تمويل متناهي الصغر"},
  {"code": "MF00230001", "ar": "شاري للتمويل متناهي الصغر", "en": "SHARI MICROFINANCE", "category": "شركات تمويل متناهي الصغر"},
  {"code": "MG98000001", "ar": "شركة التعمير للتمويل العقاري (الأولى)", "en": "AL-TAAMIR MORTGAGE FINANCE (AL OULA)", "category": "تمويل عقاري"},
  {"code": "MG98010001", "ar": "الشركة المصرية للتمويل العقاري (EHFC)", "en": "EGYPTIAN HOUSING FINANCE COMPANY (EHFC)", "category": "تمويل عقاري"},
  {"code": "MG98020001", "ar": "شركة تمويل للتمويل العقاري", "en": "TAMWEEL MORTGAGE FINANCE", "category": "تمويل عقاري"},
  {"code": "MG98040001", "ar": "تمويل الإمارات (تمويل مصر سابقًا)", "en": "TAMWEEL EMIRATES", "category": "تمويل عقاري"},
  {"code": "MG98050001", "ar": "بداية للتمويل العقاري", "en": "BEDAYA MORTGAGE FINANCE", "category": "تمويل عقاري"},
  {"code": "MG98060001", "ar": "العربي الأفريقي الدولي للتمويل العقاري", "en": "ARAB AFRICAN INTERNATIONAL MORTGAGE FINANCE", "category": "تمويل عقاري"},
  {"code": "MG98070001", "ar": "سكن للتمويل العقاري", "en": "SAKAN MORTGAGE FINANCE", "category": "تمويل عقاري"},
  {"code": "MG98080001", "ar": "الأهلي المتحد للتمويل العقاري", "en": "AHLI UNITED FINANCE", "category": "تمويل عقاري"},
  {"code": "MG98090001", "ar": "الأهلي للتمويل العقاري", "en": "AL AHLY MORTGAGE FINANCE COMPANY", "category": "تمويل عقاري"},
  {"code": "MG98120001", "ar": "كونتكت للتمويل العقاري", "en": "CONTACT MORTGAGE FINANCE", "category": "تمويل عقاري"},
  {"code": "MG98130001", "ar": "سي آي للتمويل العقاري", "en": "CI MORTGAGE FINANCE", "category": "تمويل عقاري"},
  {"code": "MG98140001", "ar": "إم إل إف للتمويل العقاري والتأجير التمويلي والتخصيم", "en": "MLF FINANCE", "category": "تمويل عقاري"},
  {"code": "MG98150001", "ar": "بلتون للتمويل العقاري", "en": "BELTONE MORTGAGE FINANCE", "category": "تمويل عقاري"},
  {"code": "MG98160001", "ar": "الشركة التجارية الدولية للتمويل (CIFC)", "en": "COMMERCIAL INTERNATIONAL FINANCE COMPANY (CIFC)", "category": "تمويل عقاري"},
  {"code": "NB00010001", "ar": "جهاز تنمية المشروعات المتوسطة والصغيرة ومتناهية الصغر (MSMEDA)", "en": "MICRO, SMALL AND MEDIUM ENTERPRISE DEVELOPMENT AGENCY (MSMEDA)", "category": "جهات تمويل وتنمية", "alias": "الصندوق الاجتماعي للتنمية SFD"},
  {"code": "NB94000001", "ar": "المصرف العربي الدولي", "en": "ARAB INTERNATIONAL BANK (AIB)", "category": "بنوك مصرية (مؤسسة في مصر)", "alias": "البنك العربي الدولي"},
  {"code": "NB95000001", "ar": "بنك ناصر الاجتماعي", "en": "NASSER SOCIAL BANK", "category": "جهات تمويل وتنمية"},
  {"code": "NG00010001", "ar": "مؤسسة مصر الخير", "en": "MISR EL-KHEIR FOUNDATION", "category": "مؤسسات وجمعيات", "note": "كود الكيان الأهلي العام (NGO) لمؤسسة مصر الخير — بينما الكود MF00090001 يخص نشاط التمويل متناهي الصغر"},
  {"code": "PC01000001", "ar": "بنك الإسكندرية", "en": "BANK OF ALEXANDRIA", "category": "بنوك مصرية (مؤسسة في مصر)"},
  {"code": "PC02000001", "ar": "البنك الأهلي المصري", "en": "NATIONAL BANK OF EGYPT", "category": "بنوك مصرية (مؤسسة في مصر)"},
  {"code": "PC03000001", "ar": "بنك القاهرة", "en": "BANQUE DU CAIRE", "category": "بنوك مصرية (مؤسسة في مصر)"},
  {"code": "PC04000001", "ar": "بنك مصر", "en": "BANQUE MISR", "category": "بنوك مصرية (مؤسسة في مصر)"},
  {"code": "RA00990001", "ar": "البنك المركزي المصري", "en": "CENTRAL BANK OF EGYPT (CBE)", "category": "جهات رقابية"},
  {"code": "RA00990002", "ar": "الهيئة العامة للرقابة المالية", "en": "FINANCIAL REGULATORY AUTHORITY (FRA)", "category": "جهات رقابية"},
  {"code": "RC00010001", "ar": "مجموعة هاي باك", "en": "HI PACK GROUP", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00020001", "ar": "ترونيك هوم للتجارة (فريش)", "en": "TRONIC HOME FOR TRADING (FRESH)", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00030001", "ar": "عبد اللطيف جميل للتمويل", "en": "ABDUL LATIF JAMEEL FINANCE", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00040001", "ar": "الدولية للاستثمار والتجارة", "en": "ELDAWLEYA COMPANY FOR INVESTMENT AND TRADE", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00050001", "ar": "يونيون جروب للتجارة", "en": "UNION GROUP FOR TRADING", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00060001", "ar": "المجموعة المصرية للأنظمة الطبية", "en": "EGYPTIAN GROUP FOR MEDICAL SYSTEMS", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00070001", "ar": "درايف لتجارة السيارات", "en": "DRIVE AUTO TRADE", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00080001", "ar": "هورس للسيارات – المنطقة الحرة", "en": "HORSE LLESAYRAT FREE ZONE", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00100001", "ar": "الرشيدين مصر للتجارة", "en": "AL RASHIDEEN EGYPT", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00110001", "ar": "راية القابضة للاستثمارات المالية", "en": "RAYA HOLDING", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00120001", "ar": "رواج لتجارة وتمويل السيارات", "en": "RAWAJ CAR TRADING", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00130001", "ar": "عفراء لتكنولوجيا الحاسبات", "en": "AFRAA FOR COMPUTER TECHNOLOGY", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00150001", "ar": "المصرية لأنظمة التغليف والبلاستيك", "en": "EGYPTIAN PACKING AND PLASTIC SYSTEMS CORP.", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00160001", "ar": "بروسوفت لنظم المعلومات", "en": "PROSOFT INFORMATION SYSTEMS", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00170001", "ar": "شركة البويات والصناعات الكيماوية (باكين)", "en": "PAINT AND CHEMICAL INDUSTRIES (PACHIN)", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00180001", "ar": "شركة بروج للتوكيلات التجارية", "en": "BOROUJ COMMERCIAL AGENCIES", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00190001", "ar": "سكاي إيجيبت للتوريدات", "en": "SKY EGYPT SUPPLIES", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00200001", "ar": "غليونجي للتجارة", "en": "GHALIOUNGUI TRADING", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00210001", "ar": "سكاي فاينانس لتقسيط السيارات", "en": "SKY FINANCE FOR CARS INSTALLMENT", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00220001", "ar": "جت جو لخدمات البيع بالتقسيط", "en": "GET GO INSTALLMENT SERVICES", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00230001", "ar": "كونتكت لتقسيط السيارات (كونتكت أوتو كريدت)", "en": "CONTACT AUTO CREDIT", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00240001", "ar": "شركة كونتكت المصرية العالمية لتقسيط السيارات", "en": "CONTACT EGYPTIAN INTERNATIONAL AUTO CREDIT", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00250001", "ar": "مودرن فاينانس", "en": "MODERN FINANCE", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00260001", "ar": "ستار لتقسيط السيارات", "en": "STAR FINANCE (AUTO INSTALLMENT)", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00270001", "ar": "عز العرب كونتكت للتمويل", "en": "EZZ EL-ARAB CONTACT FINANCIAL", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00280001", "ar": "بافاريان كونتكت لتجارة السيارات", "en": "BAVARIAN CONTACT", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00290001", "ar": "شركة فاليو لخدمات البيع بالتقسيط (valU)", "en": "VALU", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00300001", "ar": "فاين ستون للاستثمار", "en": "FINE STONE FOR INVESTMENT", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00310001", "ar": "مالتي ميديكال إنترناشيونال", "en": "MULTI MEDICAL INTERNATIONAL CO.", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00320001", "ar": "أمان للخدمات المالية", "en": "AMAN FOR FINANCIAL SERVICES", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00330001", "ar": "عز العرب للسيارات", "en": "EZZ EL-ARAB AUTOMOTIVE", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00340001", "ar": "إم أوتو", "en": "M AUTO", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00350001", "ar": "شهري للتمويل الاستهلاكي", "en": "SHAHRY FOR CONSUMER FINANCE", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00360001", "ar": "مانترا للسيارات (مانترا أوتوموتيف)", "en": "MANTRA AUTOMOTIVE COMPANY", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00370001", "ar": "المنصور للسيارات (منصور شيفروليه)", "en": "MANSOUR AUTOMOTIVE - MANSOUR CHEVROLET", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00400001", "ar": "سهولة للتمويل الاستهلاكي – بنك مصر", "en": "BM CONSUMER FINANCE (SOUHOOLA)", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00410001", "ar": "مشيد للتجارة والنقل", "en": "MASHEED FOR TRADING AND TRANSPORTATION", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00420001", "ar": "شركة إنيرجيا لكابلات الطاقة – السويدي", "en": "ENERGYA POWER CABLES (EL-SEWEDY)", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00430001", "ar": "مجموعة آر آي زد", "en": "R.I.Z GROUP", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00440001", "ar": "إيجي تك للكابلات", "en": "EGYTECH CABLES", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00450001", "ar": "شركة المهر لتجارة واستيراد السيارات والتوكيلات التجارية (أبو غالي موتورز)", "en": "AL-MOHR MOTOR TRADE (ABOU GHALY MOTORS)", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00460001", "ar": "مشروعي للتجارة", "en": "MASHROEY TRADING CO.", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00480001", "ar": "بي تك للتجارة والتوزيع", "en": "B.TECH FOR TRADE AND DISTRIBUTION", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00490001", "ar": "إنتركم للمشروعات والتكنولوجيا المالية", "en": "INTERCOM ENTERPRISES FINANCIAL TECHNOLOGY", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00500001", "ar": "إس إم جي لخدمات التقسيط", "en": "SMG FINANCIAL SERVICES", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00510001", "ar": "بلتون لخدمات البيع بالتقسيط (بل كاش)", "en": "BELTONE CONSUMER FINANCE (BELCASH)", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00520001", "ar": "فارما أوفرسيز لتجارة وتوزيع الأدوية", "en": "PHARMAOVERSEAS", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00530001", "ar": "أميز للتجارة", "en": "AMYZ TRADING COMPANY", "category": "تمويل استهلاكي وشركات", "note": "ألغت الهيئة العامة للرقابة المالية ترخيصها في نشاط التمويل الاستهلاكي — كود تاريخي", "status": "historical"},
  {"code": "RC00540001", "ar": "الشركة المتحدة للكيماويات والمستحضرات الطبية (أكما)", "en": "UCCMA - UNITED COMPANY FOR CHEMICAL AND MEDICAL PREPARATIONS", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00550001", "ar": "شركة عالم الزراعة والبيطرة (وافكو)", "en": "WORLD OF AGRICULTURE & VETERINARY COMPANY (WAVCO)", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00570001", "ar": "بلنك للتمويل الاستهلاكي", "en": "BLNK CONSUMER FINANCE", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00580001", "ar": "حالاً للتمويل الاستهلاكي", "en": "HALAN CONSUMER FINANCE", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00590001", "ar": "جلوبال كورب للتمويل الاستهلاكي", "en": "GLOBAL CORP CONSUMER FINANCE", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00600001", "ar": "شركة تكنولوجيا تشغيل الأسواق الإلكترونية (إي أسواق مصر)", "en": "EASWAAQ MISR", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00610001", "ar": "أبوظبي الإسلامي للتمويل الاستهلاكي (تكة)", "en": "ABU DHABI ISLAMIC CONSUMER FINANCE (TAKKA)", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00620001", "ar": "أبتيك مصر", "en": "APTEC EGYPT", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00640001", "ar": "مجموعة المدينة للصلب", "en": "AL MADINA STEEL GROUP", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00650001", "ar": "ويستكون جروب مصر", "en": "WESTCON GROUP EGYPT", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00660001", "ar": "تارجت مصر للتجارة والاستثمار والنقل", "en": "TARGET EGYPT FOR TRADE, INVESTMENT AND TRANSPORTATION", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00670001", "ar": "درايف للتمويل والخدمات المالية غير المصرفية", "en": "DRIVE FINANCE AND NON-BANKING FINANCIAL SERVICES", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00680001", "ar": "وان فاينانس لخدمات التمويل الاستهلاكي", "en": "ONE FINANCE FOR CONSUMER FINANCE SERVICES", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00690001", "ar": "ميد تقسيط (ميد بنك للتمويل الاستهلاكي)", "en": "MID TAKSEET (MID BANK CONSUMER FINANCE)", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00700001", "ar": "فوري للتمويل الاستهلاكي", "en": "FAWRY CONSUMER FINANCE", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00720001", "ar": "أوباي ناو", "en": "OPAY NOW", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00730001", "ar": "أبو غالي لخدمات التقسيط (أبو غالي فاينانس)", "en": "ABOU GHALY FINANCE", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00740001", "ar": "ألكان للتمويل والخدمات المالية", "en": "ALKAN FINANCE FOR FINANCIAL SERVICES", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00750001", "ar": "كونتكت كريديتك", "en": "CONTACT CREDITECH", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00780001", "ar": "أبجد للتمويل الاستهلاكي (فاروس سابقًا)", "en": "ABGAD CONSUMER FINANCE (FORMERLY PHAROS)", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00781001", "ar": "بيج هاوس لعموم التجارة والاستثمار", "en": "BIG HOUSE FOR GENERAL TRADE AND INVESTMENT", "category": "تمويل استهلاكي وشركات"},
  {"code": "RC00800001", "ar": "أور للتمويل الاستهلاكي", "en": "AUR CONSUMER FINANCE", "category": "تمويل استهلاكي وشركات"},
  {"code": "SB00010001", "ar": "مجموعة إي إف جي القابضة (المجموعة المالية هيرميس سابقًا)", "en": "EFG HOLDING (FORMERLY EFG HERMES)", "category": "خدمات مالية واستثمار", "alias": "المجموعة المالية هيرميس إي إف جي هيرميس EFG Hermes", "note": "تغير الاسم التجاري رسميًا في مايو 2023 من «المجموعة المالية هيرميس» إلى «مجموعة إي إف جي القابضة» (EFG Holding)"},
  {"code": "SB00010002", "ar": "إتش سي لتداول الأوراق المالية والسندات", "en": "HC SECURITIES & BROKERAGE (S.A.E.)", "category": "خدمات مالية واستثمار"},
  {"code": "SB77000001", "ar": "البنك العقاري المصري العربي", "en": "EGYPTIAN ARAB LAND BANK", "category": "بنوك مصرية (مؤسسة في مصر)"},
  {"code": "SB80000001", "ar": "بنك التنمية الصناعية", "en": "INDUSTRIAL DEVELOPMENT BANK", "category": "بنوك مصرية (مؤسسة في مصر)"},
  {"code": "SB82010001", "ar": "البنك الزراعي المصري", "en": "AGRICULTURAL BANK OF EGYPT (ABE)", "category": "بنوك مصرية (مؤسسة في مصر)", "alias": "البنك الرئيسي للتنمية والائتمان الزراعي"},
  {"code": "UC00010001", "ar": "الشركة الوطنية للغاز (ناتجاس)", "en": "NATIONAL GAS COMPANY (NATGAS)", "category": "مرافق وخدمات"},
  {"code": "UC00020001", "ar": "أورانج مصر", "en": "ORANGE EGYPT", "category": "مرافق وخدمات"},
  {"code": "UC00030001", "ar": "شركة الفيوم للغاز", "en": "FAYOUM GAS COMPANY", "category": "مرافق وخدمات"}
];

    const GROUPS = [
        ['البنوك', ['بنوك مصرية (مؤسسة في مصر)', 'فروع بنوك أجنبية']],
        ['التمويل غير المصرفي', ['تمويل استهلاكي وشركات', 'تأجير تمويلي', 'تمويل عقاري', 'تخصيم واستثمار', 'بطاقات وائتمان', 'عقارات وتطوير']],
        ['التمويل متناهي الصغر', ['شركات تمويل متناهي الصغر', 'جمعيات ومؤسسات أهلية (متناهي الصغر)']],
        ['جهات أخرى', ['جهات تمويل وتنمية', 'جهات رقابية', 'خدمات مالية واستثمار', 'مرافق وخدمات', 'مؤسسات وجمعيات']]
    ];

    const SHORT = {
        'بنوك مصرية (مؤسسة في مصر)': 'بنك مصري',
        'فروع بنوك أجنبية': 'فرع بنك أجنبي',
        'تمويل استهلاكي وشركات': 'تمويل استهلاكي',
        'جمعيات ومؤسسات أهلية (متناهي الصغر)': 'جمعية / مؤسسة أهلية',
        'شركات تمويل متناهي الصغر': 'تمويل متناهي الصغر',
        'خدمات مالية واستثمار': 'خدمات مالية',
        'جهات تمويل وتنمية': 'تمويل وتنمية'
    };

    const known = new Set(GROUPS.flatMap(g => g[1]));
    const extra = [...new Set(records.map(r => r.category))].filter(c => !known.has(c));
    if (extra.length) GROUPS[3][1].push(...extra);

    const HIST = /(كود تاريخي|التقارير التاريخية|ألغت|أنهى|تخارج|دُمج|اندمج|دُمجت)/;

    const normStr = s => (s || '').toLowerCase()
        .replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
        .replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
        .normalize('NFKD').replace(/[ً-ٰٟـ]/g, '')
        .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
        .replace(/ڤ/g, 'ف').replace(/پ/g, 'ب').replace(/چ/g, 'ج').replace(/گ/g, 'ك');

    const cleanTokens = s => normStr(s).replace(/[^\p{L}\p{N}\s]+/gu, ' ').split(/\s+/).filter(Boolean);
    const STOP_EN_SINGLE = new Set(['egypt', 'egyptian', 'company', 'co', 'corporation', 'corp', 'limited', 'ltd', 'sae', 'and', 'for', 'the', 'development', 'enterprise', 'services', 'microfinance', 'leasing', 'factoring', 'finance', 'bank', 'group']);

    const esc = s => String(s).replace(/[&<>"']/g, c => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));

    // Pre-process and index records for sub-millisecond search
    records.forEach(r => {
        r.hist = r.status === 'historical' || (r.status !== 'active' && !!(r.note && HIST.test(r.note)));
        r.unv = !!r.unv;
        r._code = (r.code || '').toLowerCase();
        r._arNorm = normStr(r.ar || '');
        r._allNorm = normStr([r.code, r.ar, r.en, r.alias || ''].join(' '));
        const wordsAr = cleanTokens(r.ar), wordsEn = cleanTokens(r.en), wordsAlias = cleanTokens(r.alias || '');
        r._words = [...new Set([...wordsAr, ...wordsEn, ...wordsAlias, r._code])];
        r._wordsEnSig = wordsEn.filter(w => !STOP_EN_SINGLE.has(w));
    });

    const state = {
        cat: 'الكل',
        hideHist: false,
        notesOnly: false,
        sort: 'code'
    };

    let filtered = [];
    const total = records.length;
    const histN = records.filter(r => r.hist).length;
    const notesN = records.filter(r => r.note).length;

    function baseMatch(r, raw) {
        if (state.hideHist && r.hist) return false;
        if (state.notesOnly && !r.note) return false;
        if (!raw) return true;
        const rawTrim = raw.trim();
        if (!rawTrim) return true;
        if (rawTrim.length === 1) {
            const q = normStr(rawTrim);
            if (/^[a-z0-9]$/i.test(q)) {
                if (r._code.includes(q)) return true;
                if (r._wordsEnSig.some(w => w.startsWith(q))) return true;
                if (cleanTokens(r.alias || '').some(w => w.startsWith(q))) return true;
                return false;
            }
            return r._words.some(w => w.startsWith(q)) || r._arNorm.includes(q);
        }
        const tokens = cleanTokens(rawTrim);
        if (!tokens.length) return true;
        return tokens.every(tok => r._allNorm.includes(tok) || r._words.some(w => w.startsWith(tok)));
    }

    function hl(t, raw) {
        if (!t || !raw) return esc(t);
        const qTrim = raw.trim();
        if (!qTrim) return esc(t);
        const escapedRaw = esc(t);
        if (/^[a-zA-Z0-9\s]+$/.test(qTrim)) {
            const escaped = qTrim.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const re = new RegExp('(' + escaped + ')', 'gi');
            return escapedRaw.replace(re, '<mark class="iscore-mark">$1</mark>');
        }
        let pattern = '';
        for (const ch of qTrim) {
            if (/[اأإآٱ]/.test(ch)) pattern += '[اأإآٱ]';
            else if (/[يىئ]/.test(ch)) pattern += '[يىئ]';
            else if (/[هة]/.test(ch)) pattern += '[هة]';
            else if (/[وؤ]/.test(ch)) pattern += '[وؤ]';
            else if (/\s/.test(ch)) pattern += '\\s+';
            else pattern += ch.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        }
        try {
            const re = new RegExp('(' + pattern + ')', 'gi');
            return escapedRaw.replace(re, '<mark class="iscore-mark">$1</mark>');
        } catch (_) {
            return escapedRaw;
        }
    }

    const MENU_CLASSES = {
        VISIBLE: ['visible', 'opacity-100', 'scale-100', 'translate-y-0', 'pointer-events-auto'],
        HIDDEN: ['invisible', 'opacity-0', 'scale-95', '-translate-y-2', 'pointer-events-none']
    };

    function openIscoreMenu(menu, trigger) {
        if (!menu) return;
        menu.classList.remove(...MENU_CLASSES.HIDDEN);
        menu.classList.add(...MENU_CLASSES.VISIBLE);
        if (trigger) trigger.setAttribute('aria-expanded', 'true');
    }

    function closeIscoreMenu(menu, trigger) {
        if (!menu) return;
        menu.classList.remove(...MENU_CLASSES.VISIBLE);
        menu.classList.add(...MENU_CLASSES.HIDDEN);
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
    }

    function isIscoreMenuOpen(menu) {
        return menu && !menu.classList.contains('invisible');
    }

    function counts(raw) {
        const c = {};
        records.forEach(r => {
            if (baseMatch(r, raw)) c[r.category] = (c[r.category] || 0) + 1;
        });
        return c;
    }

    function updateCategoryDropdown(c, all) {
        const catMenu = document.getElementById('iscore-cat-menu');
        const catVal = document.getElementById('iscore-cat-val');
        if (!catMenu || !catVal) return;

        const isAllSel = state.cat === 'الكل';
        let d = `<button type="button" class="dropdown-option ${isAllSel ? 'selected font-semibold' : ''}" data-cat="الكل" role="option" aria-selected="${isAllSel}">
            <span class="truncate">كل الجهات</span>
            <span class="text-xs text-slate-400 dark:text-slate-500 ms-1">(${all})</span>
            <svg class="check-icon w-4 h-4 ms-auto text-teal-600 dark:text-teal-400 ${isAllSel ? '' : 'hidden'}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
        </button>`;

        GROUPS.forEach(([g, cats]) => {
            const present = cats.filter(x => records.some(r => r.category === x));
            if (!present.length) return;
            d += `<div class="px-2.5 py-1 text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider select-none">${esc(g)}</div>`;
            present.forEach(x => {
                const n = c[x] || 0;
                const isSel = state.cat === x;
                d += `<button type="button" class="dropdown-option ${isSel ? 'selected font-semibold' : ''} ${n ? '' : 'opacity-40 pointer-events-none'}" data-cat="${esc(x)}" role="option" aria-selected="${isSel}">
                    <span class="truncate">${esc(x)}</span>
                    <span class="text-xs text-slate-400 dark:text-slate-500 ms-1">(${n})</span>
                    <svg class="check-icon w-4 h-4 ms-auto text-teal-600 dark:text-teal-400 ${isSel ? '' : 'hidden'}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                </button>`;
            });
        });

        catMenu.innerHTML = d;
        if (state.cat === 'الكل') {
            catVal.textContent = `كل الجهات (${all})`;
        } else {
            catVal.textContent = `${state.cat} (${c[state.cat] || 0})`;
        }
    }

    function updateSortUI() {
        const names = { code: 'الكود (DPID)', name: 'اسم الجهة', cat: 'التصنيف' };
        const sortVal = document.getElementById('iscore-sort-val');
        if (sortVal) sortVal.textContent = names[state.sort] || 'الكود (DPID)';
        document.querySelectorAll('#iscore-sort-menu .dropdown-option').forEach(b => {
            const isSel = b.dataset.sort === state.sort;
            b.classList.toggle('selected', isSel);
            b.classList.toggle('font-semibold', isSel);
            b.setAttribute('aria-selected', isSel ? 'true' : 'false');
            const check = b.querySelector('.check-icon');
            if (check) check.classList.toggle('hidden', !isSel);
        });
    }

    function render() {
        const searchInput = document.getElementById('iscore-search');
        if (!searchInput) return;

        const raw = searchInput.value.trim();
        const c = counts(raw);
        const all = Object.values(c).reduce((a, b) => a + b, 0);

        updateCategoryDropdown(c, all);
        updateSortUI();

        filtered = records.filter(r => baseMatch(r, raw) && (state.cat === 'الكل' || r.category === state.cat));

        const s = state.sort;
        filtered.sort((a, b) => {
            if (s === 'name') return (a.ar || a.en).localeCompare(b.ar || b.en, 'ar');
            if (s === 'cat') return a.category.localeCompare(b.category, 'ar') || a.code.localeCompare(b.code);
            return a.code.localeCompare(b.code);
        });

        const rowsTbody = document.getElementById('iscore-rows');
        const emptyState = document.getElementById('iscore-empty');
        const countSpan = document.getElementById('iscore-count');
        const chipsSpan = document.getElementById('iscore-chips');

        if (rowsTbody) {
            rowsTbody.innerHTML = filtered.map(r => `
                <tr class="iscore-row ${r.hist ? 'iscore-hist' : ''}">
                    <td class="iscore-tc-code">
                        <span class="iscore-code select-text">${hl(r.code, raw)}</span>
                    </td>
                    <td class="iscore-tc-ent">
                        <div class="iscore-name-ar select-text">
                            ${hl(r.ar || r.en, raw)}
                            ${r.hist ? '<span class="iscore-badge iscore-badge-hist select-none">تاريخي</span>' : ''}
                            ${r.unv ? '<span class="iscore-badge iscore-badge-unv select-none" title="بيانات منقولة من نسخ متداولة وقيد التدقيق الفردي">قيد التدقيق</span>' : ''}
                        </div>
                        <div class="iscore-name-en select-text" lang="en">${hl(r.en, raw)}</div>
                        ${r.alias ? `<div class="iscore-meta select-text">يُعرف أيضًا: ${esc(r.alias)}</div>` : ''}
                        ${r.note ? `<div class="iscore-note select-text ${r.hist ? 'iscore-note-muted' : ''}"><span class="iscore-note-icon select-none" aria-hidden="true">${r.hist ? 'ⓘ' : '⚠'}</span><span>${esc(r.note)}</span></div>` : ''}
                    </td>
                    <td class="iscore-tc-cat">
                        <span class="iscore-tag select-none" title="${esc(r.category)}">${esc(SHORT[r.category] || r.category)}</span>
                    </td>
                </tr>
            `).join('');
        }

        if (emptyState) emptyState.classList.toggle('hidden', filtered.length > 0);
        const table = document.getElementById('iscore-table');
        if (table) table.classList.toggle('hidden', filtered.length === 0);

        if (countSpan) {
            countSpan.innerHTML = `<strong>${filtered.length.toLocaleString('en-US')}</strong> <span class="text-slate-500 dark:text-slate-400 font-normal">من ${total.toLocaleString('en-US')} جهة</span>`;
        }

        if (chipsSpan) {
            let f = '';
            if (state.cat !== 'الكل') {
                f += `<span class="iscore-fchip select-none">${esc(SHORT[state.cat] || state.cat)}<button type="button" data-clear="cat" aria-label="إزالة فلتر التصنيف">×</button></span>`;
            }
            if (raw) {
                f += `<span class="iscore-fchip select-none">«${esc(raw)}»<button type="button" data-clear="q" aria-label="مسح البحث">×</button></span>`;
            }
            chipsSpan.innerHTML = f;
        }
    }

    function exportCsv() {
        const rows = [
            ['DPID', 'Arabic name', 'English name', 'Category', 'Status', 'Also known as', 'Note'],
            ...filtered.map(x => [
                x.code,
                x.ar,
                x.en,
                x.category,
                x.hist ? 'تاريخي' : (x.unv ? 'قيد التدقيق' : 'نشط'),
                x.alias || '',
                x.note || ''
            ])
        ];
        const csv = '\ufeff' + rows.map(r => r.map(v => '"' + String(v).replace(/"/g, '""') + '"').join(',')).join('\r\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'iscore-entity-codes.csv';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);

        if (typeof window.showToast === 'function') {
            const lang = document.documentElement.lang || 'ar';
            window.showToast(lang === 'ar' ? 'تم تصدير ملف CSV بنجاح' : 'CSV exported successfully', 'success');
        }
    }

    function initListeners() {
        const searchInput = document.getElementById('iscore-search');
        if (searchInput) {
            searchInput.addEventListener('input', render);
            searchInput.addEventListener('keydown', e => {
                if (e.key === 'Escape') {
                    searchInput.value = '';
                    render();
                }
            });
        }

        // Modern filter pills
        const toggleHist = document.getElementById('iscore-toggle-hist');
        if (toggleHist) {
            toggleHist.addEventListener('click', () => {
                if (typeof window.haptic === 'function') window.haptic('light');
                state.hideHist = !state.hideHist;
                toggleHist.setAttribute('aria-pressed', state.hideHist ? 'true' : 'false');
                toggleHist.classList.toggle('is-active', state.hideHist);
                render();
            });
        }

        const toggleNotes = document.getElementById('iscore-toggle-notes');
        if (toggleNotes) {
            toggleNotes.addEventListener('click', () => {
                if (typeof window.haptic === 'function') window.haptic('light');
                state.notesOnly = !state.notesOnly;
                toggleNotes.setAttribute('aria-pressed', state.notesOnly ? 'true' : 'false');
                toggleNotes.classList.toggle('is-active', state.notesOnly);
                render();
            });
        }

        // Export button
        const exportBtn = document.getElementById('iscore-export-btn');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => {
                if (typeof window.haptic === 'function') window.haptic('light');
                exportCsv();
            });
        }

        // Dropdown toggles
        const catBtn = document.getElementById('iscore-cat-btn');
        const catMenu = document.getElementById('iscore-cat-menu');
        const sortBtn = document.getElementById('iscore-sort-btn');
        const sortMenu = document.getElementById('iscore-sort-menu');

        if (catBtn && catMenu) {
            catBtn.addEventListener('click', e => {
                e.stopPropagation();
                const isOpen = isIscoreMenuOpen(catMenu);
                closeIscoreMenu(sortMenu, sortBtn);
                if (isOpen) {
                    closeIscoreMenu(catMenu, catBtn);
                } else {
                    openIscoreMenu(catMenu, catBtn);
                }
            });
        }

        if (catMenu) {
            catMenu.addEventListener('click', e => {
                const b = e.target.closest('[data-cat]');
                if (b) {
                    state.cat = b.dataset.cat;
                    closeIscoreMenu(catMenu, catBtn);
                    render();
                }
            });
        }

        if (sortBtn && sortMenu) {
            sortBtn.addEventListener('click', e => {
                e.stopPropagation();
                const isOpen = isIscoreMenuOpen(sortMenu);
                closeIscoreMenu(catMenu, catBtn);
                if (isOpen) {
                    closeIscoreMenu(sortMenu, sortBtn);
                } else {
                    openIscoreMenu(sortMenu, sortBtn);
                }
            });
        }

        if (sortMenu) {
            sortMenu.addEventListener('click', e => {
                const b = e.target.closest('[data-sort]');
                if (b) {
                    state.sort = b.dataset.sort;
                    closeIscoreMenu(sortMenu, sortBtn);
                    render();
                }
            });
        }

        // Close dropdowns on outside click or Escape
        document.addEventListener('click', e => {
            if (!e.target.closest('#iscore-cat-wrap')) {
                closeIscoreMenu(catMenu, catBtn);
            }
            if (!e.target.closest('#iscore-sort-wrap')) {
                closeIscoreMenu(sortMenu, sortBtn);
            }
        });

        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') {
                closeIscoreMenu(catMenu, catBtn);
                closeIscoreMenu(sortMenu, sortBtn);
            }
        });

        // Clear chips
        const chipsSpan = document.getElementById('iscore-chips');
        if (chipsSpan) {
            chipsSpan.addEventListener('click', e => {
                const b = e.target.closest('[data-clear]');
                if (!b) return;
                if (b.dataset.clear === 'cat') {
                    state.cat = 'الكل';
                } else {
                    if (searchInput) searchInput.value = '';
                }
                render();
            });
        }
    }

    function copyCode(code) {
        if (!code) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(code).catch(() => {});
        }
    }

    function onOpen() {
        render();
        setTimeout(() => {
            const searchInput = document.getElementById('iscore-search');
            if (searchInput) searchInput.focus();
        }, 100);
    }

    // Global Exposure
    window.IScoreDirectory = {
        records,
        render,
        onOpen,
        exportCsv,
        copyCode
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            initListeners();
            render();
        });
    } else {
        initListeners();
        render();
    }
})();
