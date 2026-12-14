/**
 * v1.x CLOSURE WS2 -- shared translated site chrome: the primary nav, the
 * footer link groups, the language switcher, common UI microcopy, and the
 * enquiry-form field labels/validation/status strings used by every
 * translated page. Kept in one file because this is exactly the "chrome"
 * layer named in the approved WS2 scope (D-045) -- distinct from each
 * page's own body content, which lives in src/i18n/pages/*.ts.
 *
 * METHOD: same as src/i18n/copy.ts -- AI-assisted translation, not yet
 * reviewed by a native speaker or Marlbridge owner. Every locale page
 * carries the same visible review-pending banner already established
 * there. Remove the "pending review" framing only once a human review has
 * actually happened (docs/decision-log.md D-045/D-051/D-052).
 */
import { localePath, type TranslationKey } from './routes';

export type LocaleCode = 'ar' | 'ur' | 'bn';

export interface NavLink { readonly key: TranslationKey; readonly label: string }

export interface EnquiryFormLabels {
  name: string;
  email: string;
  phone: string;
  country: string;
  message: string;
  optional: string;
  /** D-517 -- the trial form's required phone field: country-code select and messages. */
  phoneCountryLabel: string;
  phoneCountryPlaceholder: string;
  phoneCountryOther: string;
  phoneHint: string;
  phoneError: string;
  school: string;
  role: string;
  roleOptions: readonly string[];
  rolePlaceholder: string;
  messageHintStudent: string;
  messageHintTrial: string;
  messageHintTutoring: string;
  messageHintSchool: string;
  trialNote: string;
  privacyPrefix: string;
  privacyLinkText: string;
  privacySuffix: string;
  /** Audit 3 item 19 -- this language's privacy policy page. Optional: the
   * English form keeps /legal/privacy/. Rendered once EnquiryForm.astro reads
   * it (see reports/audit3/A2.md, REQUEST TO LEAD). */
  privacyHref?: string;
  submit: string;
  /** Audit 3 item 18 -- submit label on the trial form (`kind="trial"`), which
   * should ask for the trial rather than "send enquiry". Optional, as above. */
  submitTrial?: string;
  preferEmail: string;
  sending: string;
  successMessage: string;
  genericError: string;
  networkError: string;
  requiredError: string;
  emailError: string;
  genericFieldError: string;
  /** Set on translated forms only: names countries in this language and keeps
   * failure messages out of English. */
  lang?: LocaleCode;
}

/** Same fields as the English banner in ConsentAnalytics.astro. The policy
 * link sits between seePrefix and seeSuffix, so each language keeps its own
 * word order. */
export interface CookieBannerCopy {
  regionLabel: string;
  /** The single banner message (one wording for every region, see
   * ConsentAnalytics.astro). Before, four variants (opt-in/opt-out x
   * short/long) were all in the markup and plain-text views showed them all. */
  message: string;
  seePrefix: string;
  policyLink: string;
  seeSuffix: string;
  reject: string;
  accept: string;
}

export interface NavCopy {
  htmlLang: string;
  dir: 'rtl' | 'ltr';
  reviewBanner: string;
  skipToContent: string;
  /** D-558 -- accessible names for the phone/tablet menu button in LocaleLayout. */
  menuOpenLabel: string;
  menuCloseLabel: string;
  /** Accessible name of the main menu (it was the English "Primary"). */
  primaryNavLabel: string;
  languageLabel: string;
  englishLabel: string;
  homeLabel: string;
  backToEnglish: string;
  languageNoteSuffix: string;
  /** Label for the footer control that reopens this site's consent banner
   * (see ConsentAnalytics.astro / Footer.astro). */
  cookieSettingsLabel: string;
  /** Audit 3 item 17 -- the cookie consent banner (ConsentAnalytics.astro) in
   * this language. It rendered in English on every translated page. */
  cookieBanner: CookieBannerCopy;
  primaryNav: readonly NavLink[];
  ctaPrograms: string;
  ctaTrial: string;
  footerExploreHeading: string;
  footerExplore: readonly NavLink[];
  footerResourcesHeading: string;
  footerResources: readonly NavLink[];
  footerCompanyHeading: string;
  footerCompany: readonly NavLink[];
  copyright: string;
  questionsHeading: string;
  lastUpdatedLabel: string;
  form: EnquiryFormLabels;
}

export const NAV_COPY: Record<LocaleCode, NavCopy> = {
  ar: {
    htmlLang: 'ar', dir: 'rtl',
    reviewBanner: 'تُرجمت هذه الصفحة بمساعدة الذكاء الاصطناعي ولم يراجعها بعدُ مختص باللغة العربية. عند أي اختلاف يُعتمد النص الإنجليزي.',
    skipToContent: 'الانتقال إلى المحتوى',
    menuOpenLabel: 'فتح القائمة',
    menuCloseLabel: 'إغلاق القائمة',
    primaryNavLabel: 'التنقل الرئيسي',
    languageLabel: 'اللغة',
    englishLabel: 'English',
    homeLabel: 'الرئيسية',
    backToEnglish: 'عرض هذه الصفحة بالإنجليزية',
    languageNoteSuffix: '(ترجمة بمساعدة الذكاء الاصطناعي، بانتظار المراجعة)',
    cookieSettingsLabel: 'إعدادات ملفات تعريف الارتباط',
    cookieBanner: {
      regionLabel: 'الموافقة على ملفات تعريف الارتباط',
      message: 'تساعدنا ملفات تعريف الارتباط الخاصة بالتحليلات (Google Analytics) على فهم كيفية استخدام الزوار للموقع. اختر «موافقة» للسماح بها أو «رفض» لإيقافها على هذا الجهاز.',
      seePrefix: 'راجع', policyLink: 'سياسة ملفات تعريف الارتباط', seeSuffix: '.',
      reject: 'رفض', accept: 'موافقة',
    },
    primaryNav: [
      { key: 'home', label: 'الرئيسية' },
      { key: 'tutoring', label: 'الدروس الخصوصية' },
      { key: 'pricing', label: 'الأسعار' },
      { key: 'contact', label: 'تواصل معنا' },
    ],
    ctaPrograms: 'استكشاف البرامج',
    ctaTrial: 'درس تجريبي مجاني',
    footerExploreHeading: 'استكشاف',
    footerExplore: [
      { key: 'tutoring', label: 'الدروس الخصوصية' },
      { key: 'pricing', label: 'الأسعار' },
      { key: 'trial', label: 'درس تجريبي مجاني' },
    ],
    footerResourcesHeading: 'مصادر التعلّم',
    footerResources: [],
    footerCompanyHeading: 'الشركة',
    footerCompany: [
      { key: 'contact', label: 'تواصل معنا' },
      { key: 'legal-privacy', label: 'سياسة الخصوصية' },
      { key: 'legal-cookies', label: 'سياسة ملفات تعريف الارتباط' },
    ],
    copyright: '© 2026 مارلبريدج',
    questionsHeading: 'أسئلة شائعة',
    lastUpdatedLabel: 'آخر تحديث',
    form: {
      lang: 'ar', name: 'الاسم الكامل', email: 'البريد الإلكتروني', phone: 'رقم الهاتف', country: 'الدولة', message: 'الرسالة',
      optional: '(اختياري)',
      phoneCountryLabel: 'رمز الدولة', phoneCountryPlaceholder: 'الرمز', phoneCountryOther: 'أخرى (اكتب الرمز)',
      phoneHint: 'اختر رمز دولتك ثم اكتب رقمك.',
      phoneError: 'يُرجى اختيار رمز الدولة وإدخال رقم هاتف أو واتساب صحيح.',
      school: 'المدرسة', role: 'دورك', roleOptions: ['مدير المدرسة', 'رئيس قسم', 'معلم', 'منسق', 'أخرى'],
      rolePlaceholder: 'يرجى الاختيار',
      messageHintStudent: 'ما الذي يحتاج الطالب المساعدة فيه؟ يُرجى ذكر البرنامج (مثل IGCSE أو A Level)، ومجلس الامتحان إن كان معروفاً، والمادة، والمستوى.',
      messageHintTrial: 'أخبرنا بما تريد أن يغطيه الدرس التجريبي: البرنامج أو المؤهل (مثل IGCSE أو A Level)، مجلس الامتحان إن كان معروفاً، المادة، المستوى، الأيام/الأوقات المفضلة والمنطقة الزمنية، وما الدعم الذي تحتاجه.',
      messageHintTutoring: 'ما الذي يحتاج الطالب المساعدة فيه؟ يُرجى ذكر البرنامج (مثل IGCSE أو A Level)، ومجلس الامتحان إن كان معروفاً، والمادة، والمستوى.',
      messageHintSchool: 'ما الذي تحتاجه مدرستكم؟',
      trialNote: 'سيرد مارلبريدج لترتيب الدرس التجريبي مع معلم متخصص في موعد يناسبك.',
      privacyPrefix: 'بإرسال هذا النموذج، فإنك توافق على ',
      privacyLinkText: 'سياسة الخصوصية',
      privacySuffix: ' الخاصة بمارلبريدج — تُستخدم معلوماتك فقط للرد على استفسارك.',
      privacyHref: localePath('ar', 'legal-privacy'),
      submit: 'إرسال الاستفسار',
      submitTrial: 'إرسال طلب الدرس التجريبي المجاني',
      preferEmail: 'هل تفضّل المراسلة بالبريد الإلكتروني؟ راسلنا على',
      sending: 'جارٍ الإرسال…',
      successMessage: 'شكرًا، تم إرسال استفسارك. سنرد عليك عبر واتساب أو البريد الإلكتروني.',
      genericError: 'تعذّر إرسال استفسارك. يُرجى المحاولة مرة أخرى، أو مراسلتنا على hello@marlbridge.com.',
      networkError: 'تعذّر الوصول إلى الخادم. يُرجى التحقق من اتصالك، أو مراسلتنا عبر البريد الإلكتروني.',
      requiredError: 'هذا الحقل مطلوب.',
      emailError: 'يُرجى إدخال بريد إلكتروني صالح.',
      genericFieldError: 'يُرجى التحقق من هذا الحقل.',
    },
  },
  ur: {
    htmlLang: 'ur', dir: 'rtl',
    reviewBanner: 'یہ صفحہ AI کی مدد سے اردو میں ترجمہ کیا گیا ہے اور ابھی اس کا جائزہ نہیں لیا گیا۔ فیس اور شرائط کے لیے انگریزی صفحہ حتمی ہے۔',
    skipToContent: 'مواد پر جائیں',
    menuOpenLabel: 'مینو کھولیں',
    menuCloseLabel: 'مینو بند کریں',
    primaryNavLabel: 'مرکزی مینو',
    languageLabel: 'زبان',
    englishLabel: 'English',
    homeLabel: 'ہوم',
    backToEnglish: 'یہ صفحہ انگریزی میں دیکھیں',
    languageNoteSuffix: '(AI کی مدد سے ترجمہ، جائزے کا منتظر)',
    cookieSettingsLabel: 'کوکی کی ترتیبات',
    cookieBanner: {
      regionLabel: 'کوکی کی رضامندی',
      message: 'تجزیاتی کوکیز (Google Analytics) ہمیں یہ سمجھنے میں مدد دیتی ہیں کہ زائرین سائٹ کیسے استعمال کرتے ہیں۔ اجازت دینے کے لیے "قبول کریں" اور اس ڈیوائس پر انہیں بند کرنے کے لیے "مسترد کریں" منتخب کریں۔',
      seePrefix: 'ہماری', policyLink: 'کوکی پالیسی', seeSuffix: ' دیکھیں۔',
      reject: 'مسترد کریں', accept: 'قبول کریں',
    },
    primaryNav: [
      { key: 'home', label: 'ہوم' },
      { key: 'tutoring', label: 'ٹیوشن' },
      { key: 'pricing', label: 'فیس' },
      { key: 'contact', label: 'رابطہ کریں' },
    ],
    ctaPrograms: 'پروگرامز دیکھیں',
    ctaTrial: 'مفت ٹرائل کلاس',
    footerExploreHeading: 'دریافت کریں',
    footerExplore: [
      { key: 'tutoring', label: 'ٹیوشن' },
      { key: 'pricing', label: 'فیس' },
      { key: 'trial', label: 'مفت ٹرائل کلاس' },
    ],
    footerResourcesHeading: 'تعلیمی مواد',
    footerResources: [],
    footerCompanyHeading: 'کمپنی',
    footerCompany: [
      { key: 'contact', label: 'رابطہ کریں' },
      { key: 'legal-privacy', label: 'رازداری کی پالیسی' },
      { key: 'legal-cookies', label: 'کوکی پالیسی' },
    ],
    copyright: '© 2026 مارل برج',
    questionsHeading: 'سوالات',
    lastUpdatedLabel: 'آخری بار اپ ڈیٹ',
    form: {
      lang: 'ur', name: 'پورا نام', email: 'ای میل', phone: 'فون نمبر', country: 'ملک', message: 'پیغام',
      optional: '(اختیاری)',
      phoneCountryLabel: 'ملک کا کوڈ', phoneCountryPlaceholder: 'کوڈ', phoneCountryOther: 'دیگر (کوڈ خود لکھیں)',
      phoneHint: 'اپنے ملک کا کوڈ منتخب کریں، پھر اپنا نمبر لکھیں۔',
      phoneError: 'براہِ کرم اپنے ملک کا کوڈ منتخب کریں اور درست فون یا واٹس ایپ نمبر درج کریں۔',
      school: 'اسکول', role: 'آپ کا کردار', roleOptions: ['ہیڈ آف اسکول', 'ہیڈ آف ڈیپارٹمنٹ', 'استاد', 'کوآرڈینیٹر', 'دیگر'],
      rolePlaceholder: 'براہ کرم منتخب کریں',
      messageHintStudent: 'طالب علم کو کس چیز میں مدد درکار ہے؟ براہ کرم پروگرام (مثلاً IGCSE، A Level)، امتحانی بورڈ اگر معلوم ہو، مضمون، اور سطح شامل کریں۔',
      messageHintTrial: 'ہمیں بتائیں کہ آپ ٹرائل کلاس میں کیا چاہتے ہیں: آپ کا پروگرام یا کوالیفکیشن (مثلاً IGCSE، A Level)، امتحانی بورڈ اگر معلوم ہو، مضمون، سطح، پسندیدہ دن/اوقات اور ٹائم زون، اور آپ کو کس مدد کی ضرورت ہے۔',
      messageHintTutoring: 'طالب علم کو کس چیز میں مدد درکار ہے؟ براہ کرم پروگرام (مثلاً IGCSE، A Level)، امتحانی بورڈ اگر معلوم ہو، مضمون، اور سطح شامل کریں۔',
      messageHintSchool: 'آپ کے اسکول کو کیا چاہیے؟',
      trialNote: 'مارل برج آپ سے رابطہ کر کے آپ کی سہولت کے وقت پر ماہر استاد کے ساتھ ٹرائل کلاس طے کرے گا۔',
      privacyPrefix: 'یہ فارم جمع کروا کر آپ مارل برج کی ',
      privacyLinkText: 'رازداری کی پالیسی',
      privacySuffix: ' سے اتفاق کرتے ہیں — آپ کی معلومات صرف آپ کے استفسار کا جواب دینے کے لیے استعمال کی جاتی ہیں۔',
      privacyHref: localePath('ur', 'legal-privacy'),
      submit: 'پیغام بھیجیں',
      // Audit 3 item 18 -- the trial form said "send enquiry"; this asks for the trial.
      submitTrial: 'مفت ٹرائل کلاس کی درخواست بھیجیں',
      preferEmail: 'ای میل کرنا چاہیں تو اس پتے پر لکھیں:',
      sending: 'بھیجا جا رہا ہے…',
      successMessage: 'شکریہ — آپ کا پیغام بھیج دیا گیا ہے۔ ہم واٹس ایپ یا ای میل پر جواب دیں گے۔',
      genericError: 'آپ کا پیغام نہیں بھیجا جا سکا۔ دوبارہ کوشش کریں، یا hello@marlbridge.com پر ای میل کریں۔',
      networkError: 'سرور تک رسائی نہیں ہو سکی۔ براہ کرم اپنا کنکشن چیک کریں، یا ہمیں ای میل کریں۔',
      requiredError: 'یہ خانہ پُر کرنا ضروری ہے۔',
      emailError: 'براہ کرم درست ای میل ایڈریس درج کریں۔',
      genericFieldError: 'براہ کرم یہ خانہ چیک کریں۔',
    },
  },
  bn: {
    htmlLang: 'bn', dir: 'ltr',
    reviewBanner: 'এই পাতাটি AI-এর সাহায্যে অনুবাদ করা; বাংলাভাষী কেউ এখনো এটি মিলিয়ে দেখেননি। কোথাও অস্পষ্ট লাগলে ইংরেজি পাতাটি দেখুন।',
    skipToContent: 'মূল বিষয়বস্তুতে যান',
    menuOpenLabel: 'মেনু খুলুন',
    menuCloseLabel: 'মেনু বন্ধ করুন',
    primaryNavLabel: 'প্রধান মেনু',
    languageLabel: 'ভাষা',
    englishLabel: 'English',
    homeLabel: 'হোম',
    backToEnglish: 'এই পৃষ্ঠাটি ইংরেজিতে দেখুন',
    languageNoteSuffix: '(AI-সহায়তায় অনুবাদ, পর্যালোচনাধীন)',
    cookieSettingsLabel: 'কুকি সেটিংস',
    cookieBanner: {
      regionLabel: 'কুকি সম্মতি',
      message: 'অ্যানালিটিক্স কুকি (Google Analytics) দর্শকরা কীভাবে সাইটটি ব্যবহার করেন তা বুঝতে আমাদের সাহায্য করে। অনুমতি দিতে "গ্রহণ" বেছে নিন, অথবা এই ডিভাইসে এগুলো বন্ধ করতে "প্রত্যাখ্যান" বেছে নিন।',
      seePrefix: 'আমাদের', policyLink: 'কুকি নীতি', seeSuffix: ' দেখুন।',
      reject: 'প্রত্যাখ্যান', accept: 'গ্রহণ',
    },
    primaryNav: [
      { key: 'home', label: 'হোম' },
      { key: 'tutoring', label: 'টিউশন' },
      { key: 'pricing', label: 'ফি' },
      { key: 'contact', label: 'যোগাযোগ' },
    ],
    ctaPrograms: 'প্রোগ্রাম দেখুন',
    ctaTrial: 'ফ্রি ট্রায়াল ক্লাস',
    footerExploreHeading: 'ঘুরে দেখুন',
    footerExplore: [
      { key: 'tutoring', label: 'টিউশন' },
      { key: 'pricing', label: 'ফি' },
      { key: 'trial', label: 'ফ্রি ট্রায়াল ক্লাস' },
    ],
    footerResourcesHeading: 'শিক্ষা উপকরণ',
    footerResources: [],
    // Audit 3 item 18 -- spelling: was 'কোমপানি'.
    footerCompanyHeading: 'কোম্পানি',
    footerCompany: [
      { key: 'contact', label: 'যোগাযোগ' },
      { key: 'legal-privacy', label: 'গোপনীয়তা নীতি' },
      { key: 'legal-cookies', label: 'কুকি নীতি' },
    ],
    copyright: '© ২০২৬ মার্লব্রিজ',
    questionsHeading: 'সাধারণ জিজ্ঞাসা',
    lastUpdatedLabel: 'সর্বশেষ হালনাগাদ',
    form: {
      lang: 'bn', name: 'পূর্ণ নাম', email: 'ইমেইল', phone: 'ফোন নম্বর', country: 'দেশ', message: 'বার্তা',
      optional: '(ঐচ্ছিক)',
      phoneCountryLabel: 'দেশের কোড', phoneCountryPlaceholder: 'কোড', phoneCountryOther: 'অন্যান্য (কোড লিখুন)',
      phoneHint: 'আপনার দেশের কোড বেছে নিন, তারপর নম্বর লিখুন।',
      phoneError: 'অনুগ্রহ করে দেশের কোড বেছে নিন এবং একটি সঠিক ফোন বা WhatsApp নম্বর লিখুন।',
      school: 'স্কুল', role: 'আপনার ভূমিকা', roleOptions: ['প্রধান শিক্ষক', 'বিভাগীয় প্রধান', 'শিক্ষক', 'সমন্বয়কারী', 'অন্যান্য'],
      rolePlaceholder: 'অনুগ্রহ করে নির্বাচন করুন',
      messageHintStudent: 'শিক্ষার্থীর কী বিষয়ে সাহায্য দরকার? অনুগ্রহ করে প্রোগ্রাম (যেমন IGCSE, A Level), পরীক্ষা বোর্ড জানা থাকলে, বিষয় এবং স্তর উল্লেখ করুন।',
      messageHintTrial: 'ট্রায়াল ক্লাসে কী কভার করতে চান তা আমাদের জানান: আপনার প্রোগ্রাম বা কোয়ালিফিকেশন (যেমন IGCSE, A Level), পরীক্ষা বোর্ড জানা থাকলে, বিষয়, স্তর, পছন্দের দিন/সময় ও টাইম জোন, এবং কী ধরনের সহায়তা প্রয়োজন।',
      messageHintTutoring: 'শিক্ষার্থীর কী বিষয়ে সাহায্য দরকার? অনুগ্রহ করে প্রোগ্রাম (যেমন IGCSE, A Level), পরীক্ষা বোর্ড জানা থাকলে, বিষয় এবং স্তর উল্লেখ করুন।',
      messageHintSchool: 'আপনার স্কুলের কী প্রয়োজন?',
      trialNote: 'আপনার সুবিধামতো সময়ে একজন বিশেষজ্ঞ শিক্ষকের সঙ্গে ট্রায়াল ক্লাস ঠিক করতে মার্লব্রিজ আপনার সাথে যোগাযোগ করবে।',
      privacyPrefix: 'এই ফর্মটি জমা দিয়ে আপনি মার্লব্রিজের ',
      privacyLinkText: 'গোপনীয়তা নীতি',
      privacySuffix: '-তে সম্মত হচ্ছেন — আপনার তথ্য শুধুমাত্র আপনার অনুরোধের জবাব দিতে ব্যবহৃত হয়।',
      privacyHref: localePath('bn', 'legal-privacy'),
      submit: 'অনুরোধ পাঠান',
      submitTrial: 'ফ্রি ট্রায়াল ক্লাসের অনুরোধ পাঠান',
      preferEmail: 'ইমেইলে লিখতে চাইলে:',
      sending: 'পাঠানো হচ্ছে…',
      successMessage: 'ধন্যবাদ — আপনার অনুরোধ পাঠানো হয়েছে। আমরা WhatsApp বা ইমেইলে জবাব দেব।',
      genericError: 'আপনার অনুরোধ পাঠানো যায়নি। আবার চেষ্টা করুন, অথবা hello@marlbridge.com-এ ইমেইল করুন।',
      networkError: 'সার্ভারে পৌঁছানো যায়নি। অনুগ্রহ করে আপনার সংযোগ পরীক্ষা করুন, অথবা আমাদের ইমেইল করুন।',
      requiredError: 'এই ঘরটি আবশ্যক।',
      emailError: 'অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা লিখুন।',
      genericFieldError: 'অনুগ্রহ করে এই ঘরটি পরীক্ষা করুন।',
    },
  },
};
