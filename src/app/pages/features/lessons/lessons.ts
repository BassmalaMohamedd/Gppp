import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { initFlowbite } from 'flowbite';
import { TranslatePipe } from '../../../pipes/translate.pipe';
import { SupabaseService } from '../../../services/supabase.service';
import { TranslationService } from '../../../services/translation.service';

@Component({
  selector: 'app-lessons',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: './lessons.html',
  styleUrl: './lessons.scss',
})
export class Lessons implements OnInit {
  supabase = inject(SupabaseService);
  sanitizer = inject(DomSanitizer);
  translationService = inject(TranslationService);

  lessons: any[] = [
    {
      id: 1,
      title: 'Introduction to ArSL',
      titleAr: 'مقدمة في لغة الإشارة العربية',
      video_id: 'pqdwP578Yto', // Integrated user link
      direct_link: 'https://youtu.be/pqdwP578Yto?si=W2x3EesW3Aj73189',
      completed: false,
      quiz: [
        {
          question: 'What is the sign for "Hello"?',
          questionAr: 'ما هي إشارة "مرحبا"؟',
          options: ['Wave hand', 'Touch nose', 'Clap hands'],
          optionsAr: ['لوح باليد', 'المس الأنف', 'صفق باليدين'],
          answer: 'Wave hand',
          answerAr: 'لوح باليد'
        },
        {
          question: 'How many letters in Arabic Sign alphabet?',
          questionAr: 'كم عدد الحروف في الأبجدية الإشارية العربية؟',
          options: ['20', '26', '28'],
          optionsAr: ['٢٠', '٢٦', '٢٨'],
          answer: '28',
          answerAr: '٢٨'
        },
        {
          question: 'Which hand do you use for signing?',
          questionAr: 'أي يد تستخدم للإشارة؟',
          options: ['Dominant Hand', 'Left Hand only', 'Right Hand only'],
          optionsAr: ['اليد المهيمنة', 'اليد اليسرى فقط', 'اليد اليمنى فقط'],
          answer: 'Dominant Hand',
          answerAr: 'اليد المهيمنة'
        },
        {
          question: 'Is ArSL the same as ASL?',
          questionAr: 'هل لغة الإشارة العربية هي نفسها الأمريكية؟',
          options: ['No, they are different', 'Yes, exactly the same', 'Only in numbers'],
          optionsAr: ['لا، فهما مختلفتان', 'نعم، هما متطابقتان تماماً', 'في الأرقام فقط'],
          answer: 'No, they are different',
          answerAr: 'لا، فهما مختلفتان'
        }
      ]
    },
    {
      id: 2,
      title: 'Arabic Finger spelling',
      titleAr: 'الهجاء الإصبعي العربي',
      video_id: 'mxHICfk1Hj0', // Integrated user link
      direct_link: 'https://youtu.be/mxHICfk1Hj0?si=sM3QlRWI5NA6Obu1',
      completed: false,
      quiz: [
        {
          question: 'What is finger spelling?',
          questionAr: 'ما هو الهجاء الإصبعي؟',
          options: ['Signing letters', 'Signing numbers', 'Signing colors'],
          optionsAr: ['تمثيل الحروف', 'تمثيل الأرقام', 'تمثيل الألوان'],
          answer: 'Signing letters',
          answerAr: 'تمثيل الحروف'
        },
        {
          question: 'Should you bounce your hand while spelling?',
          questionAr: 'هل يجب أن تهز يدك أثناء الهجاء؟',
          options: ['No, keep it steady', 'Yes, for rhythm', 'Only for vowels'],
          optionsAr: ['لا، حافظ على ثباتها', 'نعم، من أجل الإيقاع', 'للحروف المتحركة فقط'],
          answer: 'No, keep it steady',
          answerAr: 'لا، حافظ على ثباتها'
        }
      ]
    },
    {
      id: 3,
      title: 'Common Phrases (Greetings)',
      titleAr: 'عبارات شائعة (التحيات)',
      video_id: 'VqHCq6E6jRg', // Integrated user link
      direct_link: 'https://youtu.be/VqHCq6E6jRg?si=_w835FX8-lsov_iW',
      completed: false,
      quiz: [
        {
          question: 'What is the sign for "Please"?',
          questionAr: 'ما هي إشارة "من فضلك"؟',
          options: ['Rub chest', 'Tap chin', 'Palm out'],
          optionsAr: ['مسح الصدر', 'النقر على الذقن', 'راحة اليد للخارج'],
          answer: 'Rub chest',
          answerAr: 'مسح الصدر'
        },
        {
          question: 'How do you ask a "Yes/No" question?',
          questionAr: 'كيف تطرح سؤال "نعم/لا"؟',
          options: ['Raise eyebrows', 'Squeeze eyes', 'Nod only'],
          optionsAr: ['رفع الحاجبين', 'غمض العينين', 'الإيماء بالرأس فقط'],
          answer: 'Raise eyebrows',
          answerAr: 'رفع الحاجبين'
        }
      ]
    }
  ];

  activeLesson: any = null;
  currentLessonIndex = 0;
  safeUrl: SafeResourceUrl | null = null;
  loading = false;

  // Quiz
  currentQuiz: any[] = [];
  userAnswers: any = {};
  quizSubmitted = false;
  score = 0;
  isQuizOpen = false;
  isReviewMode = false;
  quizAccuracy = 0;
  correctCount = 0;

  constructor() { }

  async ngOnInit() {
    this.loading = true;
    try {
      // Fetch progress if logged in
      const { data: { user } } = await this.supabase.user;
      if (user) {
        const { data: progressData } = await this.supabase.getUserProgress(user.id);
        if (progressData) {
          progressData.forEach((p: any) => {
            const lesson = this.lessons.find(l => l.id === p.lesson_id);
            if (lesson) lesson.completed = true;
          });
        }
      }

      if (this.lessons.length > 0) {
        this.selectLesson(0);
      }
    } catch (e) {
      console.error('Error fetching progress', e);
    } finally {
      this.loading = false;
      initFlowbite();
    }
  }

  selectLesson(index: number) {
    this.currentLessonIndex = index;
    this.activeLesson = this.lessons[index];
    const url = `https://www.youtube.com/embed/${this.activeLesson.video_id}`;
    this.safeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  async openQuiz() {
    this.isQuizOpen = true;
    this.quizSubmitted = false;
    this.userAnswers = {};
    this.currentQuiz = this.activeLesson.quiz.map((q: any) => ({ ...q, isCorrect: null }));
  }

  selectAnswer(qIndex: number, answer: string) {
    this.userAnswers[qIndex] = answer;
  }

  async submitQuiz() {
    let score = 0;
    this.currentQuiz.forEach((q, i) => {
      q.isCorrect = (this.userAnswers[i] === q.answer);
      if (q.isCorrect) {
        score++;
      }
    });

    this.score = score;
    this.correctCount = score;
    this.quizAccuracy = (score / this.currentQuiz.length) * 100;
    this.quizSubmitted = true;
    this.isReviewMode = false;

    if (this.currentQuiz.length > 0 && score >= Math.ceil(this.currentQuiz.length * 0.6)) {
      this.lessons[this.currentLessonIndex].completed = true;

      const { data: { user } } = await this.supabase.user;
      if (user) {
        await this.supabase.completeLesson(user.id, this.activeLesson.id);
      }
    }
  }

  closeQuiz() {
    this.isQuizOpen = false;
    this.isReviewMode = false;
  }
}
