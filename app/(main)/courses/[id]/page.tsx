"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { COURSES_DATA, useApp } from "../../../../context/AppContext";
import { 
  Check, 
  ChevronDown, 
  ChevronUp, 
  Clock, 
  BookOpen, 
  Sparkles, 
  ArrowLeft, 
  ShoppingBag, 
  User, 
  AlertTriangle, 
  CheckCircle2, 
  Headset, 
  Play, 
  Volume2 
} from "lucide-react";
import Link from "next/link";

const COURSE_REVIEWS_MAP: Record<string, { quote: string; author: string }[]> = {
  awakening: [
    {
      quote: "من سال‌ها با اضطراب و ترس از آینده زندگی کردم. سادگی کلام استاد قویدل و آموزه‌های مولانا، پیچیده‌ترین گره‌های ذهنم را باز کرد. حالا معنی آرامش واقعی را می‌فهمم.",
      author: "مریم ر. - دانشجوی دوره‌ها"
    },
    {
      quote: "کورس رهایی از کالبد درد به من آموخت چگونه رنج‌های انباشته گذشته را به جای فرار کردن، با فضاگشایی و سکوت مشاهده کنم. این دوره زندگی‌ام را متحول کرد.",
      author: "زهرا س. - مربی مهارت‌های زندگی"
    },
    {
      quote: "این پلتفرم فضایی آرام و فاقد زرق‌وبرق‌های مزاحم دارد. برای من که بیش از ۶۰ سال سن دارم، استفاده از کلاس‌های لایو بسیار ساده و بدون استرس است.",
      author: "فاطمه ن. - کاربر دوره بیداری"
    }
  ],
  masnavi: [
    {
      quote: "جلسات شرح مثنوی معنوی فراتر از یک تحلیل ادبی ساده است. استاد قویدل با تطبیق ابیات با زندگی عملی امروزی، کلیدهای ارزشمندی برای خاموشی ذهن به ما ارائه می‌دهند.",
      author: "رضا م. - پژوهشگر ادبیات"
    },
    {
      quote: "پخش زنده هفتگی و پاسخ به سوالات ارسالی، حس حضور در یک کلاس حقیقی را به من می‌دهد. صمیمیت و خیرخواهی کلام استاد در سراسر جلسات جاری است.",
      author: "احسان د. - شرکت‌کننده وبینارها"
    },
    {
      quote: "شرح داستان‌های مثنوی به قدری عمیق و کاربردی است که دیدگاه من را نسبت به روابط عاطفی و ذهنی کاملاً تغییر داده است.",
      author: "سهراب م. - دانش‌آموخته ادبیات"
    }
  ],
  surrender: [
    {
      quote: "بزرگترین دستاورد من از این جلسات، درک مفهوم 'تسلیم' بود. از وقتی دست از مقاومت برداشته‌ام، زندگی‌ام پر از برکت و اتفاقات خوب شده است. بی‌نهایت سپاسگزارم.",
      author: "علیرضا ف. - شرکت‌کننده دوره جامع"
    },
    {
      quote: "سال‌ها کتاب‌های معنوی مختلف خوانده بودم، اما فایده‌ای نداشت. تمرین‌های عملی و ۱۵ دقیقه‌ای انتهای هر سرفصل این سایت، بالاخره طعم سکوت ذهنی را به من چشاند.",
      author: "محمد ک. - جوینده حضور"
    },
    {
      quote: "فضاگشایی عملی و عدم مقاومت به من کمک کرد تا در حین بروز مشکلات روزمره کار و زندگی، خونسردی و آرامش واقعی‌ام را حفظ کنم.",
      author: "حمیدرضا ش. - کارآفرین"
    }
  ]
};

const SYLLABUS_DETAILS: Record<string, { desc: string; skill: string }[]> = {
  awakening: [
    {
      desc: "در این بخش به ریشه‌یابی رنج‌های روانی و ذهنی انسان می‌پردازیم. یاد می‌گیریم چگونه افکار و قضاوت‌های مداوم ذهن، ما را از آرامش دور می‌کنند و اولین گام‌ها برای ورود به لحظه حال را تمرین می‌کنیم.",
      skill: "ریشه‌یابی رنج‌ها و توانایی تفکیک افکار مزاحم از حقیقت حضور"
    },
    {
      desc: "بررسی ساختار پیچیده هویت‌شدگی‌های ذهن (منِ ذهنی). در این فصل یاد می‌گیرید که چگونه نقش‌ها، داشته‌ها و افکار، تصویری دروغین از ما می‌سازند و چگونه از این زندان آزاد شویم.",
      skill: "شناخت مکانیزم دفاعی نفس و شکستن بت منِ ذهنی"
    },
    {
      desc: "کلید طلایی پذیرش غیرمشروط لحظه حال. یادگیری عملی هنر تسلیم و چگونگی ایجاد فضا در ذهن برای عبور جریان آگاهی بدون مقاومت در برابر تضادهای بیرونی.",
      skill: "توانایی پذیرش فعال و عدم مقاومت در چالش‌های روزمره"
    },
    {
      desc: "شناخت و مشاهده کالبد درد (رنج‌های انباشته‌شده گذشته). یاد می‌گیرید که چگونه تروماها و رنج‌های قدیمی به صورت انرژی در بدن ذخیره شده‌اند و با فضاگشایی آن‌ها را درمان کنید.",
      skill: "تطهیر و شفای درونی رنج‌های انباشته و احساسی گذشته"
    },
    {
      desc: "ورود کامل به ساحت حضور و بیداری. در این فصل، تمرینات عمیق سکوت، مشاهده‌گری و سکون را برای تثبیت حضور در زندگی شلوغ امروزی فرا می‌گیرید.",
      skill: "تثبیت آرامش و زندگی آگاهانه در ساحت حضور و لحظه حال"
    }
  ],
  masnavi: [
    {
      desc: "شرح ابیات آغازین مثنوی معنوی (نی‌نامه). رمزگشایی از غربت انسان در این عالم خاکی و اشتیاق او برای بازگشت به اصل خویش از دیدگاه جلال‌الدین بلخی.",
      skill: "فهم عمیق پیام بنیادین مولانا و ریشه‌های معنوی دلتنگی انسان"
    },
    {
      desc: "تحلیل عرفانی داستان پادشاه و کنیزک. رمزشناسی عشق‌های مجازی، ماهیت نفس (کنیزک) و منِ ذهنی (زرگر) و چگونگی هدایت عشق به سوی حقیقت نامتناهی.",
      skill: "توانایی تشخیص عشق حقیقی از کشش‌های منِ ذهنی و کنترل نفس"
    },
    {
      desc: "داستان پیر چنگی و رمز رهایی از خودنمایی و شهرت. چگونه هنرمند سالخورده با تسلیم کامل و نوازندگی در سکوت برای پروردگار، به فنا و بقا در حق دست یافت.",
      skill: "رها کردن میل به تایید دیگران و رسیدن به اخلاص عملی"
    },
    {
      desc: "داستان طوطی و بازرگان؛ رمزشناسی شرط رهایی از بند تعاریف، مفاهیم و قفس ذهن. یاد می‌گیریم که چگونه 'مردن قبل از مرگ طبیعی' کلید آزادی روح است.",
      skill: "آزادی از قفس تعاریف ذهنی و دستیابی به حریت معنوی"
    },
    {
      desc: "شرح احوالات دقوقی و کرامات او. سفر به مرتبه فنا و یگانگی با خلق و درک این حقیقت که چگونه کثرت‌ها در نگاه عارف به وحدت کامل تبدیل می‌شوند.",
      skill: "درک شهودی وحدت وجود و دلسوزی عمیق برای تمامی موجودات"
    }
  ],
  surrender: [
    {
      desc: "بررسی ماهیت مقاومت درونی در برابر رویدادها. یاد می‌گیرید که چگونه مخالفت با واقعیت موجود، انرژی حیاتی شما را هدر می‌دهد و باعث پیری و فرسودگی ذهن می‌شود.",
      skill: "شناخت و متوقف کردن فوری واکنش‌های مقاومتی ذهن"
    },
    {
      desc: "تمرین‌های کاربردی برای باز کردن فضای سکوت و آرامش در اوج شلوغی، استرس‌های کاری، ترافیک و مکالمات روزمره بدون از دست دادن مرکزیت درونی.",
      skill: "حفظ خونسردی و صلح درونی در شرایط بحرانی و پر استرس"
    },
    {
      desc: "هنر نگاه کردن به تضادها و سختی‌های زندگی به عنوان زنگ بیدارباش. یاد می‌گیرید که چگونه رویدادهای ناخوشایند را به سوخت معنوی برای رشد آگاهی تبدیل کنید.",
      skill: "تغییر زاویه دید نسبت به مشکلات و تبدیل آن‌ها به فرصت رشد"
    },
    {
      desc: "رابطه مستقیم و شگفت‌انگیز بین تسلیم درونی و باز شدن گره‌های بیرونی زندگی. چگونه عدم مقاومت راه را برای جریان یافتن هوش معنوی و برکت الهی باز می‌کند.",
      skill: "هم‌راستایی با قوانین هستی برای حل طبیعی چالش‌ها"
    },
    {
      desc: "تمرینات روزانه و هدایت‌شده تنفس آگاهانه، مراقبه سکوت و روش‌های فضاگشایی در بدن برای پاکسازی ذهن در ۱۵ دقیقه.",
      skill: "تسلط بر روتین روزانه مراقبه و خاموش کردن نجواهای ذهنی"
    }
  ]
};

const COURSE_CHALLENGES: Record<string, { before: string; after: string }> = {
  awakening: {
    before: "گرفتاری در نجواهای ذهنی مداوم، هجوم افکار منفی در زمان خواب، قضاوت‌های همیشگی در مورد خود و دیگران، و تجربه استرس و اضطراب ناشی از ترس از آینده.",
    after: "توانایی خاموش کردن آگاهانه ذهن، حضور کامل در لحظه حال، رها کردن هویت‌های ذهنی کاذب و تجربه آرامش و سکوت درونی عمیق در زندگی روزمره."
  },
  masnavi: {
    before: "سردرگمی در درک ابیات دشوار و رمزشناسی‌های عرفانی مثنوی، دور بودن از ریشه‌های حکمت اصیل ایرانی و عدم تطبیق آموزه‌های معنوی با چالش‌های زندگی امروز.",
    after: "فهم شهودی و آسان عمیق‌ترین پیام‌های مولانا، باز شدن گره‌های فکری و عاطفی بر اساس دیوان شمس و استفاده کاربردی از تمثیل‌ها برای تسلیم و آرامش روزمره."
  },
  surrender: {
    before: "مقاومت مداوم در برابر رویدادها، جنگ فرسایشی با تضادهای زندگی، عصبانیت و خشم در برابر رفتارهای دیگران و احساس خستگی شدید و درماندگی روحی.",
    after: "هنر پذیرش غیرمشروط و فضاگشایی فعال، برداشتن مقاومت ذهنی و باز کردن مسیر برای هدایت هوش معنوی هستی و حفظ آرامش و مرکزیت درونی در اوج بحران‌ها."
  }
};

const COURSE_VIDEO_REVIEWS: Record<string, { name: string; age: number; title: string; duration: string }[]> = {
  awakening: [
    { name: "فاطمه نوری", age: 62, title: "بیداری از اضطراب ۳۰ ساله و آرامش ذهن", duration: "۲:۱۵" },
    { name: "احمد کریمی", age: 58, title: "خاموش شدن نجواهای ذهنی و تجربه حضور", duration: "۱:۴۰" }
  ],
  masnavi: [
    { name: "علیرضا صادقی", age: 54, title: "تغییر روابط با بکارگیری ابیات مولانا", duration: "۳:۱۰" },
    { name: "زهرا سلیمانی", age: 60, title: "یافتن معنای تسلیم در دوران بازنشستگی", duration: "۲:۰۵" }
  ],
  surrender: [
    { name: "محمود رضایی", age: 65, title: "حل تضادهای کاری و خانوادگی با فضاگشایی", duration: "۱:۵۰" },
    { name: "مریم احمدی", age: 51, title: "پذیرش بیماری و رسیدن به صلح درونی", duration: "۲:۳۰" }
  ]
};

export default function CourseDetail() {
  const params = useParams();
  const router = useRouter();
  const { cart, addToCart } = useApp();
  const [course, setCourse] = useState<typeof COURSES_DATA[0] | null>(null);

  // Video Sample simulation state
  const [isPlayingSample, setIsPlayingSample] = useState(false);
  const [sampleProgress, setSampleProgress] = useState(0);
  const [sampleTime, setSampleTime] = useState("۰۰:۰۰");

  // Get course-specific reviews
  const courseReviews = course ? (COURSE_REVIEWS_MAP[course.id] || []) : [];
  const challenges = course ? (COURSE_CHALLENGES[course.id] || { before: "", after: "" }) : { before: "", after: "" };
  const videoReviews = course ? (COURSE_VIDEO_REVIEWS[course.id] || []) : [];

  // Accordion state
  const [openSyllabusIndex, setOpenSyllabusIndex] = useState<number | null>(0);
  const [showMoreDesc, setShowMoreDesc] = useState(false);

  useEffect(() => {
    if (params.id) {
      const found = COURSES_DATA.find((c) => c.id === params.id);
      if (found) {
        setCourse(found);
      }
    }
  }, [params.id]);

  // Video Playback Simulation Effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlayingSample) {
      interval = setInterval(() => {
        setSampleProgress((prev) => {
          if (prev >= 100) {
            setIsPlayingSample(false);
            return 0;
          }
          const next = prev + 1;
          // Format MM:SS for 3-minute mock sample video
          const totalSeconds = Math.floor((next / 100) * 180);
          const minutes = Math.floor(totalSeconds / 60);
          const seconds = totalSeconds % 60;
          const formattedMin = minutes.toLocaleString("fa-IR", { minimumIntegerDigits: 2 });
          const formattedSec = seconds.toLocaleString("fa-IR", { minimumIntegerDigits: 2 });
          setSampleTime(`${formattedMin}:${formattedSec}`);
          return next;
        });
      }, 800);
    }
    return () => clearInterval(interval);
  }, [isPlayingSample]);

  if (!course) {
    return (
      <div className="max-w-[1200px] mx-auto px-6 py-20 text-center flex flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold text-[#003049]">در حال بارگذاری اطلاعات دوره...</h1>
      </div>
    );
  }

  const isInCart = cart.some((item) => item.id === course.id);

  const handleAddToCart = () => {
    addToCart(course);
    router.push("/checkout");
  };

  const toggleSyllabus = (index: number) => {
    setOpenSyllabusIndex(openSyllabusIndex === index ? null : index);
  };

  const triggerSupportChat = () => {
    window.dispatchEvent(new CustomEvent("open-support-chat"));
  };

  return (
    <div className="flex flex-col gap-12 pb-32 bg-white">
      {/* 4.1. Hero Section & Intro */}
      <section className="bg-[#F8F9FA] py-16 md:py-24 border-b border-gray-150">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Right Column: Title, status, price, engaging paragraph */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-right items-start">
            <Link 
              href="/courses" 
              className="flex items-center gap-2 text-[#FF6B35] font-black hover:underline mb-2 text-base"
            >
              <ArrowLeft className="w-5 h-5 rotate-180" />
              <span>بازگشت به آرشیو دوره‌ها</span>
            </Link>

            {/* Status Badge */}
            <span className="px-4 py-1.5 border border-primary text-primary bg-transparent font-black text-xs md:text-sm rounded-full tracking-wider">
              در حال پذیرش دانشجو (ثبت‌نام فعال)
            </span>

            <h1 className="text-[32px] md:text-[44px] leading-[48px] md:leading-[60px] font-black text-[#003049] leading-tight">
              {course.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-base font-bold text-gray-500 mt-2">
              <span className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#FF6B35]" />
                <span>طول دوره: {course.duration}</span>
              </span>
              <span className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#FF6B35]" />
                <span>مدرس: {course.lecturer}</span>
              </span>
            </div>

            <p className="text-[18px] md:text-[20px] leading-[34px] md:leading-[38px] text-gray-800 font-normal mt-4">
              {course.description}
            </p>

            <p className="text-[18px] leading-[32px] text-gray-700 font-normal mt-2">
              این دوره حاصل سال‌ها تجربه در تبیین غزلیات و حقایق عرفانی است. ساختار جلسات به گونه‌ای چیده شده تا گام‌به‌گام موانع ذهنی حضور را بشناسید و بتوانید در زندگی روزمره صلح و تسلیم درونی را تمرین کنید.
            </p>
          </div>

          {/* Left Column: Sample Video Player Placeholder "چشیدن طعم آموزش" */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md aspect-video bg-[#003049] rounded-[24px] overflow-hidden relative border-4 border-white shadow-[0_12px_40px_rgba(0,0,0,0.1)] flex flex-col justify-between p-6 text-white group select-none">
              
              {/* Playback simulation display */}
              {isPlayingSample ? (
                <>
                  <div className="flex justify-between items-center w-full z-10">
                    <span className="px-2.5 py-0.5 bg-white/10 text-accent-gold font-bold text-[10px] rounded-full border border-white/10">
                      در حال پخش نمونه
                    </span>
                    <span className="text-xs text-white/70 font-semibold">{sampleTime} / ۰۳:۰۰</span>
                  </div>
                  
                  {/* Interactive Zen graphics during play */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 z-0">
                    <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center animate-ping"></div>
                    <span className="text-xs text-accent-gold font-bold z-10">گوش سپردن به کلام استاد...</span>
                  </div>

                  <div className="w-full flex flex-col gap-3 mt-auto z-10">
                    {/* Progress Bar */}
                    <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
                      <div className="h-full bg-[#FF6B35] transition-all duration-300" style={{ width: `${sampleProgress}%` }}></div>
                    </div>
                    
                    <div className="flex justify-between items-center w-full">
                      <button 
                        onClick={() => setIsPlayingSample(false)}
                        className="px-4 py-1.5 bg-white/10 hover:bg-white/20 text-xs font-bold rounded-lg border border-white/10 transition-colors"
                      >
                        توقف پخش
                      </button>
                      <Volume2 className="w-4 h-4 text-white/70" />
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex justify-between items-center w-full z-10">
                    <span className="text-xs font-bold text-accent-gold uppercase tracking-wider">چشیدن طعم آموزش</span>
                    <span className="text-[11px] bg-white/10 px-2.5 py-0.5 rounded-full border border-white/10 text-white font-medium">۳ دقیقه نمونه رایگان</span>
                  </div>

                  <div className="flex flex-col items-center justify-center gap-3 my-auto z-10">
                    <button
                      onClick={() => setIsPlayingSample(true)}
                      className="w-16 h-16 rounded-full bg-white/10 hover:bg-[#FF6B35] hover:text-white backdrop-blur-sm border border-white/30 flex items-center justify-center text-accent-gold cursor-pointer transition-all duration-300 hover:scale-110 shadow-lg"
                      aria-label="پخش ویدئوی نمونه"
                    >
                      <Play className="w-6 h-6 fill-current translate-x-[-1px]" />
                    </button>
                    <span className="text-sm font-bold text-white/90">ویدیوی معرفی و سرفصل‌ها</span>
                  </div>

                  <div className="text-right z-10 border-t border-white/10 pt-3">
                    <span className="text-xs text-white/60 block font-medium">چند دقیقه‌ای با آموزه‌های سعید قویدل</span>
                  </div>
                </>
              )}
              
              {/* Overlay filter */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent -z-10"></div>
            </div>
          </div>

        </div>
      </section>

      {/* Rumi Poem Separator */}
      <div className="max-w-4xl mx-auto w-full px-6 text-center py-4">
        <div className="py-4">
          <p className="font-nastaliq text-[28px] md:text-[32px] text-[#003049] leading-loose">
            عاشق جور یار شو عاشق مهر یار نی
            <br />
            تا که نگار نازگر عاشق زار آیدت
          </p>
          <span className="text-xs text-gray-400 block mt-2 font-bold">— مولانا، دیوان شمس</span>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-[1200px] mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Right Side: Achievements, challenges, and syllabus */}
        <div className="lg:col-span-8 flex flex-col gap-12">
          
          {/* 4.2. Before & After Challenges */}
          <div className="flex flex-col gap-6 text-right">
            <h2 className="text-2xl md:text-[28px] font-black text-[#003049]">کالبدشکافی درد و درمان</h2>
            <p className="text-sm text-gray-500 font-semibold leading-relaxed">این دوره دقیقاً چه دردی را از شما دوا می‌کند و چه تحولی در کیفیت زیست شما ایجاد می‌کند؟</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
              {/* Before Card */}
              <div className="bg-red-50/30 border border-red-100 rounded-[20px] p-6 text-right flex flex-col gap-4">
                <div className="flex items-center gap-2 justify-end text-[#DC2626]">
                  <span className="text-base font-black">وضعیت فعلی (چالش شما):</span>
                  <AlertTriangle className="w-6 h-6 shrink-0" />
                </div>
                <p className="text-base leading-[28px] text-gray-700 font-medium">
                  {challenges.before}
                </p>
              </div>

              {/* After Card */}
              <div className="bg-green-50/30 border border-green-100 rounded-[20px] p-6 text-right flex flex-col gap-4">
                <div className="flex items-center gap-2 justify-end text-status-success">
                  <span className="text-base font-black">پس از دوره (راه‌حل این کلاس):</span>
                  <CheckCircle2 className="w-6 h-6 shrink-0" />
                </div>
                <p className="text-base leading-[28px] text-gray-700 font-medium">
                  {challenges.after}
                </p>
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-[#F8F9FA] rounded-[24px] border border-gray-150 p-8 text-right">
            <h2 className="text-[20px] leading-[32px] font-black text-[#003049] mb-6 flex items-center gap-3 justify-end">
              <span>دستاوردهای عملی این دوره آموزشی</span>
              <Sparkles className="w-6 h-6 text-[#FF6B35]" />
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {course.achievements.map((item, idx) => (
                <div key={idx} className="flex gap-3 text-base font-semibold text-gray-800 leading-relaxed text-right">
                  <div className="w-6 h-6 rounded-full bg-[#FF6B35]/10 flex items-center justify-center text-[#FF6B35] shrink-0 mt-0.5">
                    <Check className="w-4 h-4 stroke-[3px]" />
                  </div>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Syllabus Section */}
          <div className="flex flex-col gap-6 text-right">
            <div className="flex flex-col gap-2">
              <h2 className="text-[28px] md:text-[32px] leading-[48px] font-black text-[#003049]">سرفصل‌های دوره</h2>
              <p className="text-lg text-gray-500 font-bold">مسیر گام به گام تا بیداری حضور</p>
            </div>
            
            <div className="flex flex-col gap-4 items-start">
              <div className="text-base leading-[30px] text-gray-700 font-normal transition-all duration-300">
                <p>
                  {course.id === "awakening" && "اگر مدت‌هاست به دنبال آرامش پایدار درونی، رهایی از اضطراب‌های فکری و نجواهای دائم ذهن هستید اما راه عملی آن را نمی‌دانید، دوره بیداری از خواب ذهن دقیقاً برای همین نقطه طراحی شده است تا گام‌به‌گام شما را به حضور هدایت کند."}
                  {course.id === "masnavi" && "اگر می‌خواهید فراتر از ابیات و تحلیل‌های ادبی، به مغز و استخوان آموزه‌های مولانا پی ببرید و کلیدهای شرح کاربردی مثنوی را در زندگی روزمره خود پیاده کنید، این دوره سفر معنوی شما را آغاز می‌کند."}
                  {course.id === "surrender" && "اگر در مواجهه با چالش‌های زندگی، روابط و تضادهای روزمره دچار مقاومت و خستگی ذهنی می‌شوید، دوره تسلیم و فضاگشایی عملی ابزارها و روتین‌های روزانه پذیرش فعال را به شما آموزش می‌دهد."}
                </p>
                {showMoreDesc && (
                  <p className="mt-2 text-gray-500 font-medium">
                    {course.id === "awakening" && "در این مسیر، نه با تئوری‌های خشک، بلکه با جلسات پرسش و پاسخ زنده و تمرین‌های فضاگشایی عملی همراه خواهید بود تا طعم واقعی رهایی را بچشید."}
                    {course.id === "masnavi" && "آموزه‌های این دوره به گونه‌ای طراحی شده که با ساده‌ترین زبان ممکن، دشوارترین مفاهیم عرفانی دیوان شمس و مثنوی معنوی را برای انسان امروز ملموس کند."}
                    {course.id === "surrender" && "این دوره به شما کمک می‌کند تا مقاومت ذهنی در برابر رویدادها را برداشته و فضا را برای جریان یافتن آرامش و راه‌حل‌های هوشمندانه هستی باز کنید."}
                  </p>
                )}
              </div>
              <button 
                onClick={() => setShowMoreDesc(!showMoreDesc)}
                className="px-4 py-1 text-xs md:text-sm font-black text-[#003049] bg-[#F8F9FA] hover:bg-gray-150 rounded-full border border-gray-250 transition-colors cursor-pointer"
              >
                {showMoreDesc ? "بستن توضیحات..." : "مشاهده بیشتر..."}
              </button>
            </div>
            
            <div className="flex flex-col gap-4 w-full mt-2">
              {course.syllabus.map((item, idx) => {
                const isOpen = openSyllabusIndex === idx;
                const details = SYLLABUS_DETAILS[course.id]?.[idx] || {
                  desc: "در این بخش به تشریح مفاهیم پایه، غزلیات متناسب با سرفصل و ارائه تمرین‌های عملی روزمره برای نهادینه کردن مبحث پرداخته می‌شود. ویدیوهای این بخش در آرشیو دوره برای همیشه در دسترس خواهند بود.",
                  skill: "تسلط بر مفاهیم و تمرین‌های عملی این جلسه"
                };

                return (
                  <div 
                    key={idx}
                    className="bg-white rounded-[16px] border border-gray-150 overflow-hidden transition-all duration-200"
                  >
                    <button
                      onClick={() => toggleSyllabus(idx)}
                      className={`w-full px-6 py-5 flex items-center justify-between text-right font-black text-base md:text-lg transition-all duration-300 cursor-pointer ${
                        isOpen 
                          ? "bg-[#003049]/5 text-[#003049] font-black" 
                          : "text-gray-800 hover:bg-[#F8F9FA]"
                      }`}
                    >
                      <span>{item}</span>
                      <span className="flex items-center gap-3">
                        {isOpen ? (
                          <ChevronUp className="w-5 h-5 text-[#003049]" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-gray-400" />
                        )}
                      </span>
                    </button>
                    
                    {isOpen && (
                      <div className="px-6 pb-6 pt-5 bg-white text-[16px] md:text-base leading-[28px] text-gray-700 font-normal border-t border-gray-100">
                        <p>{details.desc}</p>
                        
                        <div className="flex items-center gap-3 mt-4 text-right">
                          <div className="w-5 h-5 rounded-full bg-status-success/15 flex items-center justify-center text-status-success shrink-0">
                            <Check className="w-3 h-3 stroke-[3px]" />
                          </div>
                          <p className="text-sm md:text-[15px] text-gray-800 font-semibold">
                            <span className="font-black text-[#003049]">مهارتی که یاد می‌گیرید:</span> {details.skill}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Left Side: 4.4. Sticky Checkout Card */}
        <div className="lg:col-span-4">
          <div className="bg-white rounded-[24px] border border-gray-150 p-8 sticky top-24 flex flex-col gap-6 text-right shadow-[0_8px_30px_rgba(0,0,0,0.02)]">
            <h3 className="font-black text-xl text-[#003049]">ثبت‌نام و سرمایه‌گذاری</h3>
            <p className="text-sm text-gray-500 font-semibold leading-relaxed">
              با ثبت‌نام در این دوره، دسترسی دائمی به فایل‌ها و جلسات پخش زنده پرسش و پاسخ برای شما فعال خواهد شد.
            </p>
            
            <div className="flex items-center justify-between py-4 my-2 bg-[#F8F9FA] px-4 rounded-xl border border-gray-100">
              <span className="text-sm font-bold text-gray-500">بهای نهایی دوره:</span>
              <span className="text-[24px] font-black text-[#FF6B35]">
                {course.price.toLocaleString("fa-IR")} <span className="text-sm font-bold text-gray-400 mr-1">تومان</span>
              </span>
            </div>

            <button
              onClick={handleAddToCart}
              className="w-full py-4 bg-[#FF6B35] hover:bg-[#e05a2b] text-white text-[18px] font-black rounded-xl shadow-[0_4px_16px_rgba(255,107,53,0.15)] hover:shadow-[0_8px_24px_rgba(255,107,53,0.25)] transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>{isInCart ? "ادامه فرآیند خرید" : "افزودن به سبد خرید"}</span>
            </button>
            
            {/* Sales Support Area */}
            <div className="border-t border-gray-100 pt-5 mt-2 flex flex-col gap-3">
              <span className="text-xs text-gray-500 font-bold block text-center">
                نیاز به راهنمایی بیشتری برای این دوره دارید؟
              </span>
              
              <button
                onClick={triggerSupportChat}
                className="w-full py-3 bg-white hover:bg-[#003049]/5 text-[#003049] border border-[#003049]/35 hover:border-[#003049] font-black text-sm rounded-xl flex items-center justify-center gap-2.5 transition-all duration-200 cursor-pointer"
              >
                <Headset className="w-4 h-4" />
                <span>مشاوره رایگان با پشتیبان</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 4.3. Social Proof (Reviews & Video Testimonials) */}
      <section className="bg-[#F8F9FA] py-20 w-full border-t border-b border-gray-150">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-12">
          
          <div className="text-right pb-4">
            <h2 className="text-2xl md:text-[32px] font-black text-[#003049]">صدای هنرآموزان و بیداران دوره</h2>
            <p className="text-sm text-gray-500 mt-1 font-semibold">تأثیر حضور و رهایی از خواب ذهن در کلام دانشجویان قبلی</p>
          </div>
          
          {/* Video Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
            {videoReviews.map((v, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-[24px] border border-gray-150 p-6 flex flex-col md:flex-row gap-6 items-center shadow-[0_4px_16px_rgba(0,0,0,0.01)]"
              >
                {/* Mock video player wrapper */}
                <div 
                  onClick={triggerSupportChat}
                  className="w-full md:w-44 aspect-video md:aspect-square bg-[#003049]/95 rounded-xl flex flex-col items-center justify-center text-white shrink-0 relative cursor-pointer select-none group"
                >
                  <Play className="w-8 h-8 text-accent-gold fill-current group-hover:scale-110 transition-transform duration-300" />
                  <span className="text-[10px] text-white/50 absolute bottom-3 left-3">{v.duration} دقیقه</span>
                  <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded border border-white/10 text-white absolute top-3 right-3 font-medium">رضایت ویدیویی</span>
                </div>
                
                {/* Meta details */}
                <div className="flex-1 text-right flex flex-col gap-2 justify-center">
                  <div className="flex items-center gap-2 justify-end">
                    <span className="text-xs text-[#FF6B35] font-black bg-[#FF6B35]/5 px-2 py-0.5 rounded-full border border-[#FF6B35]/10">سن: {v.age.toLocaleString("fa-IR")} سال</span>
                    <h4 className="text-base font-black text-[#003049]">{v.name}</h4>
                  </div>
                  <h5 className="text-sm font-bold text-gray-600 mt-1">{v.title}</h5>
                  <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                    این ویدیو تجربه‌نامه عملی یکی از همراهان دوره است. برای اطلاعات تکمیلی یا پخش نمونه‌های صوتی بیشتر با ادمین چت کنید.
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Text Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {courseReviews.map((review, idx) => (
              <div 
                key={idx}
                className="bg-white border border-gray-100 rounded-2xl p-6 flex flex-col justify-between min-h-[200px] transition-all duration-300 text-right shadow-[0_4px_12px_rgba(0,0,0,0.01)] hover:border-[#FF6B35]/25"
              >
                <p className="text-[16px] leading-[28px] text-gray-700 font-medium">
                  « {review.quote} »
                </p>
                <div className="flex items-center gap-3 mt-6 justify-end border-t border-gray-50 pt-4">
                  <span className="text-xs text-gray-500 font-bold">{review.author}</span>
                  <div className="w-8 h-8 rounded-full bg-[#003049]/5 flex items-center justify-center text-[#003049] shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Sticky Bottom CTA for Mobile */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-gray-150 py-4 px-6 md:hidden shadow-[0_-8px_30px_rgba(0,0,0,0.06)]">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-4">
          <div className="text-right">
            <span className="text-xs text-gray-400 block font-bold">بهای دوره:</span>
            <span className="text-lg font-black text-[#FF6B35] block">
              {course.price.toLocaleString("fa-IR")} تومان
            </span>
          </div>
          <button
            onClick={handleAddToCart}
            className="px-6 py-3.5 bg-[#FF6B35] hover:bg-[#e05a2b] text-white font-black text-base rounded-xl flex items-center gap-2"
          >
            <ShoppingBag className="w-5 h-5" />
            <span>{isInCart ? "تکمیل خرید" : "ثبت‌نام"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
