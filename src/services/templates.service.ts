import type { Template, TemplateCategory } from '@/types';

export const TEMPLATE_CATEGORIES = [
  { value: 'education', label: 'Education', labelUrdu: 'تعلیم' },
  { value: 'government', label: 'Government', labelUrdu: 'سرکاری' },
  { value: 'hr', label: 'HR / Job', labelUrdu: 'ملازمت' },
  { value: 'legal', label: 'Legal', labelUrdu: 'قانونی' },
  { value: 'banking', label: 'Banking', labelUrdu: 'بینکنگ' },
  { value: 'certificates', label: 'Certificates / NOC', labelUrdu: 'سرٹیفکیٹ' },
  { value: 'personal', label: 'Personal', labelUrdu: 'ذاتی' },
] as const;

const TEMPLATES: Template[] = [
  {
    id: 'edu-001',
    title: 'Leave Application for School',
    titleUrdu: 'اسکول کے لیے چھٹی کی درخواست',
    category: 'education',
    description: 'Application for requesting leave from school',
    descriptionUrdu: 'اسکول سے چھٹی کی درخواست',
    content: `<p><strong>To,</strong></p><p>The Principal,</p><p>[School Name]</p><p>[City]</p><br><p><strong>Subject: Application for Leave</strong></p><br><p>Respected Sir/Madam,</p><br><p>I am a student of class [Class] in your school. I request you to grant me leave for [Number] days from [Start Date] to [End Date] due to [Reason].</p><br><p>I shall be highly obliged.</p><br><p>Thanking you,</p><p>Yours obediently,</p><p>[Your Name]</p><p>Roll No: [Roll Number]</p><p>Date: [Date]</p>`,
    contentUrdu: `<p><strong>بنام،</strong></p><p>پرنسپل صاحب،</p><p>[اسکول کا نام]</p><p>[شہر]</p><br><p><strong>موضوع: چھٹی کی درخواست</strong></p><br><p>محترم جناب،</p><br><p>میں آپ کے اسکول میں کلاس [کلاس] کا طالب علم ہوں۔ میں آپ سے درخواست کرتا ہوں کہ مجھے [تاریخ شروع] سے [تاریخ ختم] تک [تعداد] دن کی چھٹی عطا فرمائیں کیونکہ [وجہ]۔</p><br><p>میں آپ کا بہت شکر گزار ہوں گا۔</p><br><p>آپ کا فرمانبردار،</p><p>[آپ کا نام]</p><p>رول نمبر: [رول نمبر]</p><p>تاریخ: [تاریخ]</p>`,
    keywords: ['leave', 'school', 'student', 'absence', 'application'],
    keywordsUrdu: ['چھٹی', 'اسکول', 'طالب علم', 'درخواست'],
    isStampRequired: false,
  },
  {
    id: 'edu-002',
    title: 'Fee Concession Application',
    titleUrdu: 'فیس میں رعایت کی درخواست',
    category: 'education',
    description: 'Application for requesting fee concession',
    descriptionUrdu: 'فیس میں رعایت کی درخواست',
    content: `<p><strong>To,</strong></p><p>The Principal,</p><p>[School/College Name]</p><p>[City]</p><br><p><strong>Subject: Application for Fee Concession</strong></p><br><p>Respected Sir/Madam,</p><br><p>I am a student of [Class/Year] in your institution. Due to financial difficulties in my family, I am unable to pay the full fee. My father's monthly income is [Amount] and we are [Number] family members.</p><br><p>I request you to kindly grant me a fee concession of [Percentage]% so that I can continue my studies.</p><br><p>I shall be highly grateful.</p><br><p>Yours obediently,</p><p>[Your Name]</p><p>Roll No: [Roll Number]</p><p>Date: [Date]</p>`,
    contentUrdu: `<p><strong>بنام،</strong></p><p>پرنسپل صاحب،</p><p>[اسکول/کالج کا نام]</p><p>[شہر]</p><br><p><strong>موضوع: فیس میں رعایت کی درخواست</strong></p><br><p>محترم جناب،</p><br><p>میں آپ کے ادارے میں [کلاس/سال] کا طالب علم ہوں۔ میرے خاندان میں مالی مشکلات کی وجہ سے میں پوری فیس ادا کرنے سے قاصر ہوں۔ میرے والد کی ماہانہ آمدنی [رقم] ہے اور ہم [تعداد] افراد ہیں۔</p><br><p>میں آپ سے درخواست کرتا ہوں کہ مجھے [فیصد]% فیس میں رعایت عطا فرمائیں تاکہ میں اپنی تعلیم جاری رکھ سکوں۔</p><br><p>میں آپ کا بہت شکر گزار ہوں گا۔</p><br><p>آپ کا فرمانبردار،</p><p>[آپ کا نام]</p><p>رول نمبر: [رول نمبر]</p><p>تاریخ: [تاریخ]</p>`,
    keywords: ['fee', 'concession', 'financial', 'student', 'scholarship'],
    keywordsUrdu: ['فیس', 'رعایت', 'مالی', 'طالب علم'],
    isStampRequired: false,
  },
  {
    id: 'gov-001',
    title: 'CNIC Application',
    titleUrdu: 'شناختی کارڈ کی درخواست',
    category: 'government',
    description: 'Application for National Identity Card',
    descriptionUrdu: 'قومی شناختی کارڈ کی درخواست',
    content: `<p><strong>To,</strong></p><p>The Assistant Director,</p><p>NADRA Office,</p><p>[City]</p><br><p><strong>Subject: Application for CNIC</strong></p><br><p>Respected Sir/Madam,</p><br><p>I request you to kindly issue me a Computerized National Identity Card (CNIC). My details are as follows:</p><br><p>Name: [Full Name]</p><p>Father's Name: [Father's Name]</p><p>Date of Birth: [DOB]</p><p>Address: [Complete Address]</p><br><p>I have attached all required documents with this application.</p><br><p>Thanking you,</p><p>Yours faithfully,</p><p>[Your Name]</p><p>Date: [Date]</p>`,
    contentUrdu: `<p><strong>بنام،</strong></p><p>اسسٹنٹ ڈائریکٹر،</p><p>نادرا دفتر،</p><p>[شہر]</p><br><p><strong>موضوع: شناختی کارڈ کی درخواست</strong></p><br><p>محترم جناب،</p><br><p>میں آپ سے درخواست کرتا ہوں کہ مجھے کمپیوٹرائزڈ قومی شناختی کارڈ جاری فرمائیں۔ میری تفصیلات درج ذیل ہیں:</p><br><p>نام: [مکمل نام]</p><p>والد کا نام: [والد کا نام]</p><p>تاریخ پیدائش: [تاریخ پیدائش]</p><p>پتہ: [مکمل پتہ]</p><br><p>میں نے تمام ضروری دستاویزات اس درخواست کے ساتھ منسلک کر دیے ہیں۔</p><br><p>شکریہ،</p><p>آپ کا مخلص،</p><p>[آپ کا نام]</p><p>تاریخ: [تاریخ]</p>`,
    keywords: ['cnic', 'identity', 'nadra', 'card', 'national'],
    keywordsUrdu: ['شناختی کارڈ', 'نادرا', 'قومی'],
    isStampRequired: false,
  },
  {
    id: 'hr-001',
    title: 'Job Application Letter',
    titleUrdu: 'ملازمت کی درخواست',
    category: 'hr',
    description: 'Formal job application letter',
    descriptionUrdu: 'ملازمت کی رسمی درخواست',
    content: `<p><strong>To,</strong></p><p>The HR Manager,</p><p>[Company Name]</p><p>[City]</p><br><p><strong>Subject: Application for the Post of [Position]</strong></p><br><p>Dear Sir/Madam,</p><br><p>I am writing to apply for the position of [Position] advertised in [Source] dated [Date].</p><br><p>I have completed my [Degree] from [University] with [Grade/CGPA]. I have [Years] years of experience in [Field]. I believe my skills and experience make me a suitable candidate for this position.</p><br><p>I have attached my CV and relevant documents for your consideration. I would appreciate the opportunity to discuss my application with you.</p><br><p>Thank you for your time and consideration.</p><br><p>Sincerely,</p><p>[Your Name]</p><p>Contact: [Phone Number]</p><p>Email: [Email Address]</p><p>Date: [Date]</p>`,
    contentUrdu: `<p><strong>بنام،</strong></p><p>ایچ آر منیجر،</p><p>[کمپنی کا نام]</p><p>[شہر]</p><br><p><strong>موضوع: [عہدہ] کی پوسٹ کے لیے درخواست</strong></p><br><p>محترم جناب،</p><br><p>میں [تاریخ] کو [ذریعہ] میں شائع شدہ [عہدہ] کی پوسٹ کے لیے درخواست دے رہا ہوں۔</p><br><p>میں نے [یونیورسٹی] سے [ڈگری] [گریڈ/سی جی پی اے] کے ساتھ مکمل کی ہے۔ مجھے [شعبہ] میں [سال] سال کا تجربہ ہے۔ میرا خیال ہے کہ میری صلاحیتیں اور تجربہ مجھے اس عہدے کے لیے موزوں امیدوار بناتے ہیں۔</p><br><p>میں نے اپنی سی وی اور متعلقہ دستاویزات آپ کے غور کے لیے منسلک کر دیے ہیں۔ میں آپ کے ساتھ اپنی درخواست پر بات کرنے کے موقع کی تعریف کروں گا۔</p><br><p>آپ کے وقت اور غور کا شکریہ۔</p><br><p>مخلص،</p><p>[آپ کا نام]</p><p>رابطہ: [فون نمبر]</p><p>ای میل: [ای میل ایڈریس]</p><p>تاریخ: [تاریخ]</p>`,
    keywords: ['job', 'application', 'employment', 'position', 'career'],
    keywordsUrdu: ['ملازمت', 'درخواست', 'عہدہ'],
    isStampRequired: false,
  },
  {
    id: 'hr-002',
    title: 'Resignation Letter',
    titleUrdu: 'استعفیٰ کا خط',
    category: 'hr',
    description: 'Professional resignation letter',
    descriptionUrdu: 'استعفیٰ کا پیشہ ورانہ خط',
    content: `<p><strong>To,</strong></p><p>The Manager,</p><p>[Company Name]</p><p>[City]</p><br><p><strong>Subject: Resignation from the Post of [Position]</strong></p><br><p>Dear Sir/Madam,</p><br><p>I am writing to formally notify you of my resignation from the position of [Position] at [Company Name], effective [Last Working Date].</p><br><p>I have accepted a position elsewhere that will further my career goals. I have enjoyed working here and appreciate the opportunities I have been given.</p><br><p>I will do my best to ensure a smooth transition and complete all pending work before my departure.</p><br><p>Thank you for your understanding.</p><br><p>Sincerely,</p><p>[Your Name]</p><p>Employee ID: [ID]</p><p>Date: [Date]</p>`,
    contentUrdu: `<p><strong>بنام،</strong></p><p>منیجر صاحب،</p><p>[کمپنی کا نام]</p><p>[شہر]</p><br><p><strong>موضوع: [عہدہ] سے استعفیٰ</strong></p><br><p>محترم جناب،</p><br><p>میں [کمپنی کا نام] میں [عہدہ] کی پوسٹ سے اپنے استعفیٰ کی رسمی اطلاع دے رہا ہوں، جو [آخری کام کی تاریخ] سے مؤثر ہوگا۔</p><br><p>میں نے کہیں اور ایک پوزیشن قبول کر لی ہے جو میرے کیریئر کے اہداف کو آگے بڑھائے گی۔ میں نے یہاں کام کرنے سے لطف اندوز ہوا ہے اور مجھے دیے گئے مواقع کی تعریف کرتا ہوں۔</p><br><p>میں اپنی روانگی سے پہلے ایک ہموار منتقلی کو یقینی بنانے اور تمام زیر التواء کام مکمل کرنے کی پوری کوشش کروں گا۔</p><br><p>آپ کی سمجھ کا شکریہ۔</p><br><p>مخلص،</p><p>[آپ کا نام]</p><p>ملازم آئی ڈی: [آئی ڈی]</p><p>تاریخ: [تاریخ]</p>`,
    keywords: ['resignation', 'quit', 'leave', 'job', 'notice'],
    keywordsUrdu: ['استعفیٰ', 'ملازمت', 'چھوڑنا'],
    isStampRequired: false,
  },
  {
    id: 'legal-001',
    title: 'Affidavit',
    titleUrdu: 'حلف نامہ',
    category: 'legal',
    description: 'General affidavit template',
    descriptionUrdu: 'عام حلف نامہ',
    content: `<p style="text-align: center;"><strong>AFFIDAVIT</strong></p><br><p>I, [Full Name], son/daughter of [Father's Name], aged [Age] years, resident of [Complete Address], CNIC No. [CNIC Number], do hereby solemnly affirm and declare as under:</p><br><p>1. That I am a citizen of Pakistan.</p><p>2. That [State your facts/declarations].</p><p>3. That the contents of this affidavit are true to the best of my knowledge and belief.</p><br><p>Deponent</p><br><p>Verification:</p><p>Verified at [City] on this [Date] that the contents of the above affidavit are true and correct to the best of my knowledge and belief and nothing has been concealed therein.</p><br><p>Deponent</p>`,
    contentUrdu: `<p style="text-align: center;"><strong>حلف نامہ</strong></p><br><p>میں، [مکمل نام]، ولد/بنت [والد کا نام]، عمر [عمر] سال، رہائشی [مکمل پتہ]، شناختی کارڈ نمبر [شناختی کارڈ نمبر]، اس بات کی تصدیق کرتا/کرتی ہوں:</p><br><p>۱۔ کہ میں پاکستان کا شہری ہوں۔</p><p>۲۔ کہ [اپنے حقائق/اعلانات بیان کریں]۔</p><p>۳۔ کہ اس حلف نامے کے مندرجات میری معلومات اور یقین کے مطابق درست ہیں۔</p><br><p>حلف دہندہ</p><br><p>تصدیق:</p><p>[شہر] میں [تاریخ] کو تصدیق کی گئی کہ مذکورہ بالا حلف نامے کے مندرجات میری معلومات اور یقین کے مطابق درست ہیں اور اس میں کچھ بھی چھپایا نہیں گیا ہے۔</p><br><p>حلف دہندہ</p>`,
    keywords: ['affidavit', 'legal', 'declaration', 'oath', 'sworn'],
    keywordsUrdu: ['حلف نامہ', 'قانونی', 'اعلان'],
    isStampRequired: true,
    stampValue: 'Rs. 50',
  },
  {
    id: 'cert-001',
    title: 'No Objection Certificate (NOC)',
    titleUrdu: 'نان آبجیکشن سرٹیفکیٹ',
    category: 'certificates',
    description: 'General NOC template',
    descriptionUrdu: 'عام این او سی',
    content: `<p style="text-align: center;"><strong>NO OBJECTION CERTIFICATE</strong></p><br><p>Date: [Date]</p><br><p>To Whom It May Concern,</p><br><p>This is to certify that I, [Your Name], son/daughter of [Father's Name], CNIC No. [CNIC Number], resident of [Address], have no objection if [Person Name], son/daughter of [Father's Name], CNIC No. [CNIC Number], [Purpose of NOC].</p><br><p>I have issued this certificate on my own free will without any pressure or coercion.</p><br><p>Signature: _______________</p><p>Name: [Your Name]</p><p>CNIC: [CNIC Number]</p><p>Date: [Date]</p>`,
    contentUrdu: `<p style="text-align: center;"><strong>نان آبجیکشن سرٹیفکیٹ</strong></p><br><p>تاریخ: [تاریخ]</p><br><p>متعلقہ افراد کے لیے،</p><br><p>یہ تصدیق کی جاتی ہے کہ میں، [آپ کا نام]، ولد/بنت [والد کا نام]، شناختی کارڈ نمبر [شناختی کارڈ نمبر]، رہائشی [پتہ]، کو کوئی اعتراض نہیں ہے اگر [شخص کا نام]، ولد/بنت [والد کا نام]، شناختی کارڈ نمبر [شناختی کارڈ نمبر]، [این او سی کا مقصد]۔</p><br><p>میں نے یہ سرٹیفکیٹ اپنی مرضی سے بغیر کسی دباؤ یا جبر کے جاری کیا ہے۔</p><br><p>دستخط: _______________</p><p>نام: [آپ کا نام]</p><p>شناختی کارڈ: [شناختی کارڈ نمبر]</p><p>تاریخ: [تاریخ]</p>`,
    keywords: ['noc', 'certificate', 'objection', 'permission', 'consent'],
    keywordsUrdu: ['این او سی', 'سرٹیفکیٹ', 'اجازت'],
    isStampRequired: true,
    stampValue: 'Rs. 50',
  },
  {
    id: 'bank-001',
    title: 'Bank Account Opening Application',
    titleUrdu: 'بینک اکاؤنٹ کھولنے کی درخواست',
    category: 'banking',
    description: 'Application for opening a bank account',
    descriptionUrdu: 'بینک اکاؤنٹ کھولنے کی درخواست',
    content: `<p><strong>To,</strong></p><p>The Branch Manager,</p><p>[Bank Name]</p><p>[Branch Address]</p><p>[City]</p><br><p><strong>Subject: Application for Opening a Bank Account</strong></p><br><p>Dear Sir/Madam,</p><br><p>I request you to kindly open a [Savings/Current] account in my name. My details are as follows:</p><br><p>Name: [Full Name]</p><p>Father's Name: [Father's Name]</p><p>CNIC: [CNIC Number]</p><p>Date of Birth: [DOB]</p><p>Address: [Complete Address]</p><p>Contact Number: [Phone]</p><p>Email: [Email]</p><br><p>I have attached all required documents including CNIC copy, photographs, and utility bill.</p><br><p>Thank you for your cooperation.</p><br><p>Sincerely,</p><p>[Your Name]</p><p>Date: [Date]</p>`,
    contentUrdu: `<p><strong>بنام،</strong></p><p>برانچ منیجر،</p><p>[بینک کا نام]</p><p>[برانچ کا پتہ]</p><p>[شہر]</p><br><p><strong>موضوع: بینک اکاؤنٹ کھولنے کی درخواست</strong></p><br><p>محترم جناب،</p><br><p>میں آپ سے درخواست کرتا ہوں کہ میرے نام پر [بچت/کرنٹ] اکاؤنٹ کھولیں۔ میری تفصیلات درج ذیل ہیں:</p><br><p>نام: [مکمل نام]</p><p>والد کا نام: [والد کا نام]</p><p>شناختی کارڈ: [شناختی کارڈ نمبر]</p><p>تاریخ پیدائش: [تاریخ پیدائش]</p><p>پتہ: [مکمل پتہ]</p><p>رابطہ نمبر: [فون]</p><p>ای میل: [ای میل]</p><br><p>میں نے تمام ضروری دستاویزات بشمول شناختی کارڈ کی کاپی، تصاویر، اور یوٹیلٹی بل منسلک کر دیے ہیں۔</p><br><p>آپ کے تعاون کا شکریہ۔</p><br><p>مخلص،</p><p>[آپ کا نام]</p><p>تاریخ: [تاریخ]</p>`,
    keywords: ['bank', 'account', 'opening', 'savings', 'current'],
    keywordsUrdu: ['بینک', 'اکاؤنٹ', 'بچت'],
    isStampRequired: false,
  },
  {
    id: 'personal-001',
    title: 'Character Certificate Request',
    titleUrdu: 'کردار کی سرٹیفکیٹ کی درخواست',
    category: 'personal',
    description: 'Request for character certificate',
    descriptionUrdu: 'کردار کی سرٹیفکیٹ کی درخواست',
    content: `<p><strong>To,</strong></p><p>[Authority Name]</p><p>[Designation]</p><p>[Organization]</p><p>[City]</p><br><p><strong>Subject: Request for Character Certificate</strong></p><br><p>Respected Sir/Madam,</p><br><p>I request you to kindly issue me a Character Certificate. I need this certificate for [Purpose - e.g., job application, visa, admission].</p><br><p>My details are as follows:</p><p>Name: [Full Name]</p><p>Father's Name: [Father's Name]</p><p>CNIC: [CNIC Number]</p><p>Address: [Complete Address]</p><p>Period of Association: [From Date] to [To Date]</p><br><p>I shall be highly obliged.</p><br><p>Thanking you,</p><p>Yours faithfully,</p><p>[Your Name]</p><p>Date: [Date]</p>`,
    contentUrdu: `<p><strong>بنام،</strong></p><p>[اتھارٹی کا نام]</p><p>[عہدہ]</p><p>[تنظیم]</p><p>[شہر]</p><br><p><strong>موضوع: کردار کی سرٹیفکیٹ کی درخواست</strong></p><br><p>محترم جناب،</p><br><p>میں آپ سے درخواست کرتا ہوں کہ مجھے کردار کی سرٹیفکیٹ جاری فرمائیں۔ مجھے یہ سرٹیفکیٹ [مقصد - مثلاً، ملازمت کی درخواست، ویزا، داخلہ] کے لیے درکار ہے۔</p><br><p>میری تفصیلات درج ذیل ہیں:</p><p>نام: [مکمل نام]</p><p>والد کا نام: [والد کا نام]</p><p>شناختی کارڈ: [شناختی کارڈ نمبر]</p><p>پتہ: [مکمل پتہ]</p><p>تعلق کی مدت: [تاریخ سے] سے [تاریخ تک]</p><br><p>میں آپ کا بہت شکر گزار ہوں گا۔</p><br><p>شکریہ،</p><p>آپ کا مخلص،</p><p>[آپ کا نام]</p><p>تاریخ: [تاریخ]</p>`,
    keywords: ['character', 'certificate', 'conduct', 'reference', 'recommendation'],
    keywordsUrdu: ['کردار', 'سرٹیفکیٹ', 'حوالہ'],
    isStampRequired: false,
  },
];

export const templatesService = {
  getAllTemplates(): Template[] {
    return TEMPLATES;
  },

  getTemplateById(id: string): Template | undefined {
    return TEMPLATES.find(t => t.id === id);
  },

  getTemplatesByCategory(category: TemplateCategory): Template[] {
    return TEMPLATES.filter(t => t.category === category);
  },

  searchTemplates(query: string, language: 'en' | 'ur' = 'en'): Template[] {
    const lowerQuery = query.toLowerCase();
    return TEMPLATES.filter(template => {
      if (language === 'ur') {
        return (
          template.titleUrdu.includes(query) ||
          template.descriptionUrdu.includes(query) ||
          template.keywordsUrdu.some(k => k.includes(query))
        );
      }
      return (
        template.title.toLowerCase().includes(lowerQuery) ||
        template.description.toLowerCase().includes(lowerQuery) ||
        template.keywords.some(k => k.toLowerCase().includes(lowerQuery))
      );
    });
  },

  getCategoryCount(category: TemplateCategory): number {
    return TEMPLATES.filter(t => t.category === category).length;
  },
};
