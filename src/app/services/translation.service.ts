import { Injectable, signal, WritableSignal } from '@angular/core';

export type Lang = 'en' | 'ar';

@Injectable({
    providedIn: 'root'
})
export class TranslationService {
    currentLang: WritableSignal<Lang> = signal('en');

    private dictionary: Record<string, Record<Lang, string>> = {
        // Navbar
        'Home': { en: 'Home', ar: 'الرئيسية' },
        'About Us': { en: 'About Us', ar: 'من نحن' },
        'Features': { en: 'Features', ar: 'المميزات' },
        'Log In': { en: 'Log In', ar: 'تسجيل الدخول' },
        'Sign Up': { en: 'Sign Up', ar: 'إنشاء حساب' },
        'Back': { en: 'Back', ar: 'رجوع' },
        'Profile': { en: 'Profile', ar: 'الملف الشخصي' },
        'Navigation': { en: 'Navigation', ar: 'التنقل' },
        'Back to Features': { en: 'Back to Features', ar: 'العودة للمميزات' },

        // Home
        'Join Our': { en: 'Join Our', ar: 'انضم إلى' },
        'Campaigns': { en: 'Campaigns', ar: 'حملاتنا' },
        'Community Campaigns': { en: 'Community Campaigns', ar: 'حملات المجتمع' },
        'Active': { en: 'Active', ar: 'نشط' },
        'Upcoming': { en: 'Upcoming', ar: 'قادم' },
        'Sign Language Basics Workshop': { en: 'Sign Language Basics Workshop', ar: 'ورشة عمل أساسيات لغة الإشارة' },
        'WorkshopDescription': {
            en: 'Join us for a free introductory workshop to learn the alphabet and common daily signs.',
            ar: 'انضم إلينا في ورشة عمل تمهيدية مجانية لتعلم الأبجدية والإشارات اليومية الشائعة.'
        },
        'Deaf Awareness Week': { en: 'Deaf Awareness Week', ar: 'أسبوع التوعية بالصم' },
        'AwarenessDescription': {
            en: 'A week dedicated to raising awareness about Deaf culture and promoting inclusivity in our community.',
            ar: 'أسبوع مخصص لرفع الوعي حول ثقافة الصم وتعزيز الشمولية في مجتمعنا.'
        },
        'Join Event': { en: 'Join Event', ar: 'انضم للحدث' },
        'Bridging the Gap': { en: 'Bridging the Gap', ar: 'سد فجوة التواصل' },
        'AboutDescription1': {
            en: 'ARsign is a comprehensive platform designed to dissolve communication barriers between the Deaf community and the hearing world. We leverage technology to foster understanding and inclusivity.',
            ar: 'اراساين هي منصة شاملة مصممة لإزالة حواجز التواصل بين مجتمع الصم والعالم السامع. نحن نوظف التكنولوجيا لتعزيز التفاهم والشمولية.'
        },
        'AboutDescription2': {
            en: 'Our tools empower users to communicate freely, ensuring that every voice is heard and every sign is understood.',
            ar: 'أدواتنا تمكن المستخدمين من التواصل بحرية، مما يضمن سماع كل صوت وفهم كل إشارة.'
        },
        'Empowering Connection with': { en: 'Empowering Connection with', ar: 'تمكين التواصل مع' },
        'Arabic Sign Language': { en: 'Arabic Sign Language', ar: 'لغة الإشارة العربية' },
        'Explore Features': { en: 'Explore Features', ar: 'استكشف المميزات' },
        'Our Mission': { en: 'Our Mission', ar: 'مهمتنا' },
        'Advanced': { en: 'Advanced', ar: 'متقدمة' },
        'Capabilities': { en: 'Capabilities', ar: 'قدرات' },

        // Auth
        'Email Address': { en: 'Email Address', ar: 'البريد الإلكتروني' },
        'Password': { en: 'Password', ar: 'كلمة المرور' },
        'Confirm Password': { en: 'Confirm Password', ar: 'تأكيد كلمة المرور' },
        'First Name': { en: 'First Name', ar: 'الاسم الأول' },
        'Last Name': { en: 'Last Name', ar: 'اسم العائلة' },
        'Forgot Password?': { en: 'Forgot Password?', ar: 'نسيت كلمة المرور؟' },
        'Reset Password': { en: 'Reset Password', ar: 'إعادة تعيين كلمة المرور' },
        'Send Reset Link': { en: 'Send Reset Link', ar: 'إرسال رابط إعادة التعيين' },
        'Back to Login': { en: 'Back to Login', ar: 'العودة لتسجيل الدخول' },
        'Create Account': { en: 'Create Account', ar: 'إنشاء حساب' },
        'Already have an account?': { en: 'Already have an account?', ar: 'لديك حساب بالفعل؟' },
        'Login here': { en: 'Login here', ar: 'سجل دخول هنا' },
        'Phone Number': { en: 'Phone Number', ar: 'رقم الهاتف' },
        'Can you hear': { en: 'Can you hear', ar: 'هل يمكنك السمع' },
        'Can you speak': { en: 'Can you speak', ar: 'هل يمكنك التحدث' },
        '?': { en: '?', ar: '؟' },
        'Sign in to your account': { en: 'Sign in to your account', ar: 'تسجيل الدخول' },
        'Remember me': { en: 'Remember me', ar: 'تذكرني' },
        'Don’t have an account yet?': { en: 'Don’t have an account yet?', ar: 'ليس لديك حساب؟' },

        // Generic
        'Start Now': { en: 'Start Now', ar: 'ابدأ الآن' },
        'Try Now': { en: 'Try Now', ar: 'جرب الآن' },
        'Learn More': { en: 'Learn More', ar: 'اعرف المزيد' },

        // Footer & Navigation
        'FooterDescription': { en: 'AI-Powered Sign Language Translation & Learning Platform. Bridging communication gaps one sign at a time.', ar: 'منصة ترجمة وتعليم لغة الإشارة المدعومة بالذكاء الاصطناعي. نسد فجوات التواصل إشارة تلو الأخرى.' },
        'Resources': { en: 'Resources', ar: 'الموارد' },
        'Legal': { en: 'Legal', ar: 'قانوني' },
        'Sign-to-Text': { en: 'Sign-to-Text', ar: 'تحويل الإشارة لنص' },
        'Text-to-Sign': { en: 'Text-to-Sign', ar: 'تحويل النص لإشارة' },
        'Lessons': { en: 'Lessons', ar: 'الدروس' },
        'Privacy Policy': { en: 'Privacy Policy', ar: 'سياسة الخصوصية' },
        'Terms & Conditions': { en: 'Terms & Conditions', ar: 'الشروط والأحكام' },
        'All Rights Reserved': { en: 'All Rights Reserved', ar: 'جميع الحقوق محفوظة' },
        'Sign out': { en: 'Sign out', ar: 'تسجيل الخروج' },

        // Feedback
        'Feedback': { en: 'Feedback', ar: 'الملاحظات' },
        'We value your feedback': { en: 'We value your feedback', ar: 'نحن نقدر ملاحظاتك' },
        'Message': { en: 'Message', ar: 'الرسالة' },
        'Your feedback...': { en: 'Your feedback...', ar: 'ملاحظاتك...' },
        'Submit Feedback': { en: 'Submit Feedback', ar: 'إرسال الملاحظات' },
        'Thank you for your feedback!': { en: 'Thank you for your feedback!', ar: 'شكراً لملاحظاتك!' },
        'Having trouble with the video?': { en: 'Having trouble with the video?', ar: 'هل تواجه مشكلة في الفيديو؟' },
        'Watch on YouTube': { en: 'Watch on YouTube', ar: 'شاهد على يوتيوب' },

        // Lessons
        'Completed': { en: 'Completed', ar: 'مكتمل' },
        'Video Lesson': { en: 'Video Lesson', ar: 'درس فيديو' },
        'Take Quiz!': { en: 'Take Quiz!', ar: 'ابدأ الاختبار!' },
        'Test Your Knowledge': { en: 'Test Your Knowledge', ar: 'اختبر معلوماتك' },
        'Select a lesson to start': { en: 'Select a lesson to start', ar: 'اختر درساً للبدء' },
        'Quiz': { en: 'Quiz', ar: 'اختبار' },
        'Quiz Completed!': { en: 'Quiz Completed!', ar: 'تم الاختبار!' },
        'You scored': { en: 'You scored', ar: 'لقد أحرزت' },
        'Submit Answers': { en: 'Submit Answers', ar: 'إرسال الإجابات' },
        'Close': { en: 'Close', ar: 'إغلاق' },
        'Review your answers': { en: 'Review your answers', ar: 'مراجعة إجاباتك' },
        'Back to Results': { en: 'Back to Results', ar: 'العودة للنتائج' },
        'Your Answer (Correct)': { en: 'Your Answer (Correct)', ar: 'إجابتك (صحيحة)' },
        'Your Answer (Incorrect)': { en: 'Your Answer (Incorrect)', ar: 'إجابتك (خاطئة)' },
        'Correct Answer': { en: 'Correct Answer', ar: 'الإجابة الصحيحة' },

        // New Project Details
        'ProjectTitle': { en: 'ARsign: Bridging the Communication Gap', ar: 'اراساين: سد فجوة التواصل' },
        'ProjectSummary': {
            en: 'ARsign is a cutting-edge platform utilizing AI to provide real-time translation between text and Arabic Sign Language. Our mission is to empower the Deaf community by making communication seamless and accessible.',
            ar: 'اراساين هي منصة متطورة تستخدم الذكاء الاصطناعي لتوفير ترجمة فورية بين النص ولغة الإشارة العربية. مهمتنا هي تمكين مجتمع الصم من خلال جعل التواصل سلساً ومتاحاً.'
        },
        'HowItWorks': { en: 'How It Works', ar: 'كيف يعمل' },
        'Step1': { en: 'AI Translation', ar: 'الترجمة بالذكاء الاصطناعي' },
        'Step1Desc': { en: 'State-of-the-art models recognize signs via camera or convert text to animated 3D signs.', ar: 'نماذج متطورة تتعرف على الإشارات عبر الكاميرا أو تحول النص إلى إشارات ثلاثية الأبعاد متحركة.' },
        'Step2': { en: 'Interactive Learning', ar: 'التعلم التفاعلي' },
        'Step2Desc': { en: 'Comprehensive lessons designed by experts to help users master sign language fluently.', ar: 'دروس شاملة صممها خبراء لمساعدة المستخدمين على إتقان لغة الإشارة بطلاقة.' },
        'Step3': { en: 'Community Impact', ar: 'تأثير المجتمع' },
        'Step3Desc': { en: 'Fostering inclusivity in workplaces, educational institutions, and daily social interactions.', ar: 'تعزيز الشمولية في أماكن العمل والمؤسسات التعليمية والتفاعلات الاجتماعية اليومية.' },

        // About Us Details
        'AboutProject': { en: 'About Our Graduation Project', ar: 'حول مشروع التخرج الخاص بنا' },
        'AboutProjectDesc': {
            en: 'This project was born out of a desire to use technology for social good. We focused on the unique challenges faced by the Arabic-speaking Deaf community, creating a tool that is both innovative and culturally relevant.',
            ar: 'وُلد هذا المشروع من الرغبة في استخدام التكنولوجيا من أجل الخير الاجتماعي. ركزنا على التحديات الفريدة التي يواجهها مجتمع الصم المتحدث باللغة العربية، لإنشاء أداة مبتكرة وذات صلة ثقافية.'
        },
        'OurVision': { en: 'Our Vision', ar: 'رؤيتنا' },
        'VisionDesc': { en: 'To create a world where every Deaf individual can communicate effortlessly with anyone, anywhere.', ar: 'لخلق عالم يمكن فيه لكل فرد أصم التواصل دون عناء مع أي شخص وفي أي مكان.' },

        // Profile Extra Details
        'AccountInformation': { en: 'Account Information', ar: 'معلومات الحساب' },
        'PersonalDetails': { en: 'Personal Details', ar: 'التفاصيل الشخصية' },
        'SpecificNeeds': { en: 'Specific Needs / Preferences', ar: 'الاحتياجات الخاصة / التفضيلات' },
        'Bio': { en: 'Biography', ar: 'السيرة الذاتية' },
        'LanguagePreference': { en: 'Language Preference', ar: 'تفضيل اللغة' },
        'EditProfile': { en: 'Edit Profile', ar: 'تعديل الملف الشخصي' },
        'SaveChanges': { en: 'Save Changes', ar: 'حفظ التغييرات' },
        'Cancel': { en: 'Cancel', ar: 'إلغاء' },

        // Footer Re-polish
        'QuickLinks': { en: 'Quick Links', ar: 'روابط سريعة' },
        'ConnectWithUs': { en: 'Connect With Us', ar: 'تواصل معنا' },
        'Subscribe': { en: 'Subscribe to Newsletter', ar: 'اشترك في النشرة الإخبارية' },
        'EmailPlaceholder': { en: 'Enter your email', ar: 'أدخل بريدك الإلكتروني' },
        'JoinNow': { en: 'Join Now', ar: 'انضم الآن' },

        // Extra Keys for Feature Pages
        'Camera Feed': { en: 'Camera Feed', ar: 'بث الكاميرا' },
        'Please start camera to begin translation': { en: 'Please start camera to begin translation', ar: 'يرجى تشغيل الكاميرا لبدء الترجمة' },
        'Waiting for a sign to be detected...': { en: 'Waiting for a sign to be detected...', ar: 'في انتظار اكتشاف إشارة...' },
        'About Our': { en: 'About Our', ar: 'حول' },
        'Our Story': { en: 'Our Story', ar: 'قصتنا' },
        'Translation': { en: 'Translation', ar: 'الترجمة' },
        'Account created successfully! Welcome to ARsign.': { en: 'Account created successfully! Welcome to ARsign.', ar: 'تم إنشاء الحساب بنجاح! مرحباً بك في اراساين.' },
        'Our': { en: 'Our', ar: 'تعرّف على' },
        'Choose a tool to start communicating or learning.': { en: 'Choose a tool to start communicating or learning.', ar: 'اختر أداة لبدء التواصل أو التعلم.' },
        'Convert written text into animated Arabic Sign Language instantly.': { en: 'Convert written text into animated Arabic Sign Language instantly.', ar: 'حول النص المكتوب إلى لغة إشارة عربية متحركة فوراً.' },
        'Translate sign language gestures into written text with our AI camera.': { en: 'Translate sign language gestures into written text with our AI camera.', ar: 'ترجم إيماءات لغة الإشارة إلى نص مكتوب باستخدام كاميرا الذكاء الاصطناعي الخاصة بنا.' },
        'Practice your sign language skills with video lessons and quizzes.': { en: 'Practice your sign language skills with video lessons and quizzes.', ar: 'تدرب على مهارات لغة الإشارة الخاصة بك مع دروس الفيديو والاختبارات.' },
        'Passwords do not match': { en: 'Passwords do not match', ar: 'كلمات المرور غير متطابقة' },
        'Error': { en: 'Error', ar: 'خطأ' },
        'Success': { en: 'Success', ar: 'نجاح' },
        'Processing': { en: 'Processing', ar: 'جاري المعالجة' },
        'Dashboard': { en: 'Dashboard', ar: 'لوحة التحكم' },
        'My Progress': { en: 'My Progress', ar: 'تقدمي' },
        'Settings': { en: 'Settings', ar: 'الإعدادات' },
        'Overall Stats': { en: 'Overall Stats', ar: 'الإحصائيات العامة' },
        'Quiz Score': { en: 'Quiz Score', ar: 'درجة الاختبار' },
        'Full Name': { en: 'Full Name', ar: 'الاسم الكامل' },
        'Verified': { en: 'Verified', ar: 'موثق' },
        'Biography': { en: 'Biography', ar: 'السيرة الذاتية' },
        'Account Status': { en: 'Account Status', ar: 'حالة الحساب' },
        'Profile Security': { en: 'Profile Security', ar: 'أمان الملف الشخصي' },
        'Encrypted data backup': { en: 'Encrypted data backup', ar: 'نسخ احتياطي مشفر للبيانات' },
        'Security': { en: 'Security', ar: 'الأمان' },
        'Manage your password': { en: 'Manage your password', ar: 'إدارة كلمة المرور الخاصة بك' },
        'Sign Out': { en: 'Sign Out', ar: 'تسجيل الخروج' },
        'End session securely': { en: 'End session securely', ar: 'إنهاء الجلسة بشكل آمن' },
        'Daily Streak': { en: 'Daily Streak', ar: 'السلسلة اليومية' },
        'LinkedIn': { en: 'LinkedIn', ar: 'لينكد إن' },
        'Twitter': { en: 'Twitter', ar: 'تويتر' },
        'ACTIVE': { en: 'ACTIVE', ar: 'نشط' },
        'Add a bio to tell the community more about you...': { en: 'Add a bio to tell the community more about you...', ar: 'أضف نبذة تعريفية لإخبار المجتمع المزيد عنك...' },
        'Tell us about yourself...': { en: 'Tell us about yourself...', ar: 'أخبرنا عن نفسك...' },
        'e.g. Cairo, Egypt': { en: 'e.g. Cairo, Egypt', ar: 'مثال: القاهرة، مصر' },
        'e.g. Visual Impairment': { en: 'e.g. Visual Impairment', ar: 'مثال: ضعف البصر' },
        'English': { en: 'English', ar: 'الإنجليزية' }
    };

    constructor() {
        // Helper to toggle lang
    }

    setLang(lang: Lang) {
        this.currentLang.set(lang);
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    }

    toggleLang() {
        this.setLang(this.currentLang() === 'en' ? 'ar' : 'en');
    }

    translate(key: string): string {
        const entry = this.dictionary[key];
        if (entry) {
            return entry[this.currentLang()] || key;
        }
        return key; // Fallback to key if not found
    }
}
