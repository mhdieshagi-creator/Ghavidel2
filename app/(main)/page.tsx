"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { COURSES_DATA, useApp } from "../../context/AppContext";
import { ArrowLeft, Play, Calendar, Star, ChevronLeft, ChevronRight, User, ShoppingCart, Clock, PlayCircle, Compass, ChevronDown, Sparkles, Quote } from "lucide-react";

const PROMO_SLIDES = [
  {
    title: "دوره بیداری از خواب ذهن",
    subtitle: "ریشه‌یابی رنج‌های فکری و رسیدن به آرامش حقیقی در لحظه حال",
    cta: "شروع گام اول",
    image: "/images/saeed_sitting.png",
    link: "/courses/awakening",
    color: "from-primary-dark via-[#003b5a] to-[#00486e]"
  },
  {
    title: "دوره تسلیم و فضاگشایی عملی",
    subtitle: "تمرین‌های روزانه پذیرش فعال برای حل چالش‌ها و تضادهای زندگی",
    cta: "مشاهده جزئیات",
    image: "/images/saeed_portrait.png",
    link: "/courses/surrender",
    color: "from-[#002437] via-[#003049] to-[#003d5c]"
  },
  {
    title: "شرح هفتگی مثنوی معنوی",
    subtitle: "پخش زنده جلسات تحلیل عرفانی داستان‌های مولانا - یکشنبه‌ها ساعت ۲۰",
    cta: "ورود به پخش زنده",
    image: "/images/saeed_speech.png",
    link: "/courses/masnavi",
    color: "from-primary-dark via-[#003855] to-[#00283d]"
  }
];

const TESTIMONIALS = [
  {
    quote: "من سال‌ها با اضطراب و ترس از آینده زندگی کردم. سادگی کلام استاد قویدل و آموزه‌های مولانا، پیچیده‌ترین گره‌های ذهنم را باز کرد. حالا معنی آرامش واقعی را می‌فهمم.",
    author: "مریم ر. - دانشجوی دوره‌ها"
  },
  {
    quote: "بزرگترین دستاورد من از این جلسات، درک مفهوم 'تسلیم' بود. از وقتی دست از مقاومت برداشته‌ام، زندگی‌ام پر از برکت و اتفاقات خوب شده است. بی‌نهایت سپاسگزارم.",
    author: "علیرضا ف. - شرکت‌کننده دوره جامع"
  },
  {
    quote: "همیشه فکر می‌کردم عرفان و خودشناسی کلمات قلمبه‌سلمبه نیاز دارد. اما زبان ساده این پلتفرم، ارتباط من با خالق را در این دوره‌ها به زیباترین شکل ممکن باز کرد.",
    author: "سارا خ. - عضو خانواده جویندگان"
  },
  {
    quote: "جلسات شرح مثنوی معنوی فراتر از یک تحلیل ادبی ساده است. استاد قویدل با تطبیق ابیات با زندگی عملی امروزی، کلیدهای ارزشمندی برای خاموشی ذهن به ما ارائه می‌دهند.",
    author: "رضا م. - پژوهشگر ادبیات"
  },
  {
    quote: "کورس رهایی از کالبد درد به من آموخت چگونه رنج‌های انباشته گذشته را به جای فرار کردن، با فضاگشایی و سکوت مشاهده کنم. این دوره زندگی‌ام را متحول کرد.",
    author: "زهرا س. - مربی مهارت‌های زندگی"
  },
  {
    quote: "سال‌ها کتاب‌های معنوی مختلف خوانده بودم، اما فایده‌ای نداشت. تمرین‌های عملی و ۱۵ دقیقه‌ای انتهای هر سرفصل این سایت، بالاخره طعم سکوت ذهنی را به من چشاند.",
    author: "محمد ک. - جوینده حضور"
  },
  {
    quote: "این پلتفرم فضایی آرام و فاقد زرق‌وبرق‌های مزاحم دارد. برای من که بیش از ۶۰ سال سن دارم، استفاده از کلاس‌های لایو بسیار ساده و بدون استرس است.",
    author: "فاطمه ن. - کاربر دوره بیداری"
  },
  {
    quote: "پخش زنده هفتگی و پاسخ به سوالات ارسالی، حس حضور در یک کلاس حقیقی را به من می‌دهد. صمیمیت و خیرخواهی کلام استاد در سراسر جلسات جاری است.",
    author: "احسان د. - شرکت‌کننده وبینارها"
  }
];

export default function Home() {
  const { user, addToCart, openAuthModal } = useApp();
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeMidSlide, setActiveMidSlide] = useState(0);
  const [isPlayingIntro, setIsPlayingIntro] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);
  const midSliderRef = useRef<HTMLDivElement>(null);

  const scrollToMidSlide = (idx: number) => {
    if (midSliderRef.current) {
      const container = midSliderRef.current;
      const slides = container.children;
      if (slides && slides[idx]) {
        const slide = slides[idx] as HTMLElement;
        container.scrollTo({
          left: slide.offsetLeft - container.offsetLeft - (container.clientWidth - slide.clientWidth) / 2,
          behavior: "smooth"
        });
        setActiveMidSlide(idx);
      }
    }
  };
  
  const [isDown, setIsDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftState, setScrollLeftState] = useState(0);

  const scrollToCard = (index: number) => {
    if (sliderRef.current) {
      const container = sliderRef.current;
      const cards = container.children;
      if (cards && cards[index]) {
        const card = cards[index] as HTMLElement;
        container.scrollTo({
          left: card.offsetLeft - container.offsetLeft - (container.clientWidth - card.clientWidth) / 2,
          behavior: "smooth"
        });
      }
    }
  };

  const handleScroll = () => {
    if (sliderRef.current && !isDown) {
      const container = sliderRef.current;
      const containerCenter = container.scrollLeft + container.clientWidth / 2;
      const cards = container.children;
      let closestIndex = 0;
      let minDistance = Infinity;

      for (let i = 0; i < cards.length; i++) {
        const card = cards[i] as HTMLElement;
        const cardCenter = card.offsetLeft + card.clientWidth / 2;
        const distance = Math.abs(containerCenter - cardCenter);
        if (distance < minDistance) {
          minDistance = distance;
          closestIndex = i;
        }
      }
      setActiveIndex(closestIndex);
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!sliderRef.current) return;
    setIsDown(true);
    sliderRef.current.style.scrollBehavior = "auto";
    sliderRef.current.classList.remove("snap-x");
    setStartX(e.pageX - sliderRef.current.offsetLeft);
    setScrollLeftState(sliderRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    if (!sliderRef.current) return;
    if (isDown) {
      setIsDown(false);
      sliderRef.current.style.scrollBehavior = "smooth";
      sliderRef.current.classList.add("snap-x");
    }
  };

  const handleMouseUp = () => {
    if (!sliderRef.current) return;
    setIsDown(false);
    sliderRef.current.style.scrollBehavior = "smooth";
    sliderRef.current.classList.add("snap-x");
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDown || !sliderRef.current) return;
    e.preventDefault();
    const x = e.pageX - sliderRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    sliderRef.current.scrollLeft = scrollLeftState - walk;
  };

  const nextTestimonial = () => {
    const nextIndex = (activeIndex + 1) % TESTIMONIALS.length;
    setActiveIndex(nextIndex);
    scrollToCard(nextIndex);
  };

  const prevTestimonial = () => {
    const prevIndex = (activeIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
    setActiveIndex(prevIndex);
    scrollToCard(prevIndex);
  };

  useEffect(() => {
    if (isDown) return;
    const timer = setInterval(() => {
      const nextIndex = (activeIndex + 1) % TESTIMONIALS.length;
      setActiveIndex(nextIndex);
      scrollToCard(nextIndex);
    }, 10000); // 10 seconds

    return () => clearInterval(timer);
  }, [activeIndex, isDown]);

  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero Section */}
      <section className="relative h-auto lg:h-[calc(100vh-136px)] min-h-[520px] lg:min-h-[620px] flex items-center bg-primary-dark overflow-visible py-12 lg:py-16 text-white">
        {/* Decorative ambient background blur blobs */}
        <div className="absolute top-1/4 left-1/10 w-[400px] h-[400px] rounded-full bg-accent-gold/10 filter blur-3xl -z-10 animate-pulse" style={{ animationDuration: '8s' }}></div>
        <div className="absolute bottom-1/4 right-1/10 w-[350px] h-[350px] rounded-full bg-white/5 filter blur-3xl -z-10"></div>
        
        <div className="max-w-[1200px] mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Right Column: Text */}
          <div className="lg:col-span-6 flex flex-col gap-6 text-right items-start justify-center">
            <span className="px-4 py-1.5 bg-white/10 text-accent-gold font-bold text-sm rounded-full tracking-wider border border-white/15">
              مکتب خودشناسی و حضور معنوی
            </span>

            <h1 className="text-[32px] md:text-[48px] font-black text-white leading-[44px] md:leading-[64px] mt-2">
              از روی گنج خدا بلند شو؛
              <br />
              <span className="text-accent-gold">بیداری</span> در انتظار توست
            </h1>
            
            <p className="text-base md:text-[20px] leading-[28px] md:leading-[36px] text-white/80 font-normal max-w-[520px] mt-4">
              سفری به درون با آموزه‌های ناب مولانا برای رهایی از رنج‌ها، ترس‌ها و یافتن آرامش ابدی. اینجا پایان جستجو در بیرون، و آغازِ یافتنِ گنجِ درون است.
            </p>

            {/* Steps / Milestones list for modern redesign */}
            <div className="grid grid-cols-3 gap-6 w-full max-w-[550px] mt-6 border-r-4 border-accent-gold pr-6 py-2">
              <div className="text-right">
                <span className="text-xs font-bold text-white/60 block mb-0.5">گام اول</span>
                <span className="text-base font-black text-white block">خاموشی افکار</span>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-white/60 block mb-0.5">گام دوم</span>
                <span className="text-base font-black text-white block">تسلیم و پذیرش</span>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-white/60 block mb-0.5">گام سوم</span>
                <span className="text-base font-black text-white block">آرامش و حضور</span>
              </div>
            </div>

            <Link
              href="/courses"
              className="mt-10 px-8 py-4.5 bg-accent-gold hover:bg-accent-gold-hover text-primary-dark text-[18px] font-bold rounded-[12px] -[0_4px_12px_rgba(0,0,0,0.05)] -[0_12px_24px_rgba(0,0,0,0.08)] hover:-translate-y-[2px] transition-all duration-300 flex items-center gap-3 border border-accent-gold/25 font-semibold cursor-pointer"
            >
              <span>آغاز دوره‌های بیداری</span>
              <ArrowLeft className="w-5 h-5" />
            </Link>
          </div>

          {/* Left Column: Image with Zen Designs & Floating Badges */}
          <div className="lg:col-span-6 flex justify-center relative mt-8 lg:mt-0">
            <div className="relative w-full max-w-[480px]">
              
              {/* Backside Glowing Aura */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full bg-gradient-to-tr from-accent-gold/20 to-white/5 filter blur-3xl -z-10 animate-pulse" style={{ animationDuration: '6s' }}></div>
              
              {/* Main Image with Transparent Zen background */}
              <img
                src="/images/saeed_hero_zen.png"
                alt="استاد سعید قویدل"
                className="relative z-10 w-full rounded-[16px] border-4 border-white object-cover"
              />

              {/* Floating Badge 1: Top Left */}
              <div className="absolute -top-6 -left-6 z-20 bg-white/90 backdrop-blur-md rounded-2xl p-4 flex items-center gap-3 hover:scale-105 transition-transform duration-300 border border-gray-100/60 shadow-none">
                <div className="w-10 h-10 rounded-full bg-accent-gold/10 flex items-center justify-center text-accent-gold shrink-0">
                  <Compass className="w-5 h-5" />
                </div>
                <div className="text-right">
                  <span className="text-[11px] font-bold text-text-muted block">رسالت معنوی</span>
                  <span className="text-sm font-black text-primary-dark block leading-none mt-1">رهایی از اضطراب</span>
                </div>
              </div>

              {/* Floating Badge 2: Bottom Right */}
              <div className="absolute -bottom-6 -right-6 z-20 bg-white/90 backdrop-blur-md rounded-2xl p-4 flex items-center gap-3 hover:scale-105 transition-transform duration-300 border border-gray-100/60 shadow-none">
                <div className="w-10 h-10 rounded-full bg-accent-orange/10 flex items-center justify-center text-accent-orange shrink-0">
                  <Play className="w-5 h-5 fill-current" />
                </div>
                <div className="text-right">
                  <span className="text-[11px] font-bold text-text-muted block">آموزش حضور</span>
                  <span className="text-sm font-black text-primary-dark block leading-none mt-1">۱۹۰+ جلسه ویدئویی</span>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Curved U-Shape Bottom Hook with Bouncing Chevron Down */}
        <button
          onClick={() => {
            const element = document.getElementById("intro-video-section");
            if (element) {
              element.scrollIntoView({ behavior: "smooth" });
            }
          }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[98%] z-20 w-44 h-12 pointer-events-auto cursor-pointer focus:outline-none bg-transparent border-0 p-0"
          aria-label="اسکرول به بخش بعدی"
        >
          <svg
            viewBox="0 0 200 50"
            preserveAspectRatio="none"
            className="w-full h-full text-primary-dark fill-current filter drop--[0_4px_6px_rgba(0,0,0,0.02)]"
          >
            <path d="M 0 0 C 40 0, 60 45, 100 45 C 140 45, 160 0, 200 0 Z" />
          </svg>
          <div className="absolute top-1 left-1/2 -translate-x-1/2 animate-bounce">
            <ChevronDown className="w-6 h-6 text-white/85" />
          </div>
        </button>
      </section>

      {/* 2. Introduction Video Section (Task 2) */}
      <section id="intro-video-section" className="bg-white py-16 w-full flex flex-col items-center">
        <div className="max-w-[800px] mx-auto px-6 w-full text-center flex flex-col gap-6">
          <h2 className="text-2xl md:text-[32px] font-black text-text-heading leading-tight">
            ویدیوی معرفی و آشنایی با استاد سعید قویدل
          </h2>
          <p className="text-sm md:text-base text-text-muted font-semibold">
            پیش از آغاز مسیر، این ویدیوی کوتاه را مشاهده کنید تا با رسالت مکتب حضور، مبانی خودشناسی و لزوم عبور از افکار تکرارشونده توسط استاد آشنا شوید:
          </p>

          {/* Video Player Box */}
          <div className="relative w-full aspect-video rounded-[2rem] overflow-hidden bg-zinc-950 border border-gray-100/50">
            {isPlayingIntro ? (
              <iframe
                src="https://www.aparat.com/video/video/embed/videohash/mock/vt/frame"
                className="w-full h-full border-0"
                title="معرفی دوره بیداری"
                allowFullScreen
              />
            ) : (
              <div className="absolute inset-0 w-full h-full">
                <img
                  src="/images/saeed_sitting.png"
                  alt="ویدئوی معرفی سعید قویدل"
                  className="w-full h-full object-cover brightness-95"
                />
                {/* Central Glassmorphic Play Button */}
                <button
                  onClick={() => setIsPlayingIntro(true)}
                  className="absolute inset-0 m-auto w-20 h-20 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/40 flex items-center justify-center text-white cursor-pointer hover:scale-110 transition-all duration-300 shadow-none"
                  aria-label="پخش ویدئو"
                >
                  <Play className="w-8 h-8 fill-current translate-x-[-2px]" />
                </button>
              </div>
            )}
          </div>

          <div className="mt-4">
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white hover:bg-gray-50 text-primary-dark font-bold rounded-xl border border-gray-200/60 transition-colors cursor-pointer"
            >
              <span>مشاهده و شروع دوره‌های آموزشی</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>


      {/* 3. Philosophy & Mission Section */}
      <section id="philosophy-section" className="bg-bg-surface py-[100px] text-center w-full">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col items-center">
          <span className="px-4 py-1 bg-accent-gold/10 text-accent-gold font-bold text-sm rounded-full tracking-wider">
            دوره‌های خودشناسی
          </span>
          
          <h2 className="text-[32px] leading-[48px] font-black text-text-heading mt-6">
            چرا به این جهان آمده‌ایم؟
          </h2>

          <p className="text-[18px] leading-[32px] text-text-body max-w-3xl mt-6 text-center">
            انسان قرن‌هاست که در بیرون به دنبال آرامش می‌گردد، غافل از آنکه تمام دردها و رنج‌های ما ریشه در دوری از اصلِ خویش دارد. ما در پلتفرم آموزشی سعید قویدل، با تکیه بر حکمت عظیم مولانا جلال‌الدین، به شما کمک می‌کنیم تا هویت‌های ذهنی کاذب را رها کرده و به شادی بی‌دلیل، برکت و تسلیم حقیقی دست یابید.
          </p>
        </div>
      </section>

      {/* 3.5. Mid-page Promo Slider Section */}
      <section className="max-w-[1200px] mx-auto px-6 py-12 w-full flex flex-col gap-6 text-right">
        <div className="flex flex-col gap-1.5">
          <span className="text-accent-gold font-bold text-sm block">پیشنهادهای ویژه حضور</span>
          <h2 className="text-2xl md:text-3xl font-black text-text-heading">برنامه‌ها و وبینارهای پیش‌رو</h2>
        </div>

        {/* Carousel Container */}
        <div className="relative w-full overflow-hidden rounded-3xl">
          <div
            ref={midSliderRef}
            onScroll={(e) => {
              const container = e.currentTarget;
              const scrollPos = container.scrollLeft;
              const width = container.clientWidth;
              const index = Math.round(Math.abs(scrollPos) / width);
              if (index >= 0 && index < PROMO_SLIDES.length) {
                setActiveMidSlide(index);
              }
            }}
            className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth scrollbar-none w-full dir-rtl"
          >
            {PROMO_SLIDES.map((slide, idx) => (
              <div
                key={idx}
                className={`w-full shrink-0 snap-start relative overflow-hidden bg-gradient-to-l ${slide.color} p-5 md:p-12 rounded-3xl text-white flex flex-row justify-between items-center gap-4 md:gap-8 min-h-[170px] md:min-h-[320px]`}
              >
                {/* Decorative background visual patterns */}
                <div className="absolute inset-0 bg-persian-glow opacity-10"></div>
                
                {/* Promo text details */}
                <div className="flex-1 text-right flex flex-col items-start gap-2 md:gap-4 z-10">
                  <span className="px-2 py-0.5 bg-white/10 text-accent-gold font-bold text-[10px] md:text-sm rounded-full border border-white/10">
                    ویژه طلاب حضور
                  </span>
                  <h3 className="text-base md:text-3xl font-black text-white leading-tight">{slide.title}</h3>
                  <p className="text-[11px] md:text-base text-white/80 leading-relaxed max-w-[500px] line-clamp-2 md:line-clamp-none">
                    {slide.subtitle}
                  </p>
                  <Link
                    href={slide.link}
                    className="mt-1 md:mt-2 px-4 py-2 md:px-6 md:py-3 bg-accent-gold hover:bg-accent-gold-hover text-primary-dark font-bold text-xs md:text-base rounded-lg md:rounded-xl transition-all duration-200 hover:-translate-y-0.5 flex items-center gap-1.5 md:gap-2 cursor-pointer shadow-none"
                  >
                    <span>{slide.cta}</span>
                    <ArrowLeft className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  </Link>
                </div>

                {/* Portrait Image */}
                <div className="relative w-24 h-24 md:w-56 md:h-56 shrink-0 flex items-center justify-center z-10">
                  <div className="absolute inset-0 bg-white/5 rounded-full filter blur-xl"></div>
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-full object-cover rounded-xl md:rounded-2xl border border-white/20"
                  />
                </div>

                {/* Fractional Glassmorphic Indicator on the card */}
                <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 z-20 bg-white/15 backdrop-blur-md border border-white/15 text-white px-2.5 py-1 md:px-3.5 md:py-1.5 rounded-full text-[10px] md:text-sm font-bold tracking-wider select-none">
                  {((activeMidSlide + 1).toLocaleString("fa-IR"))} از {((PROMO_SLIDES.length).toLocaleString("fa-IR"))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots Indicator below the slider */}
        <div className="flex justify-center items-center gap-2.5 mt-2">
          {PROMO_SLIDES.map((_, idx) => {
            const isActive = activeMidSlide === idx;
            return (
              <button
                key={idx}
                onClick={() => scrollToMidSlide(idx)}
                className={`transition-all duration-300 focus:outline-none cursor-pointer ${
                  isActive 
                    ? "w-8 h-2 bg-primary-dark rounded-full" 
                    : "w-2.5 h-2.5 bg-gray-300 rounded-full hover:bg-gray-400"
                }`}
                aria-label={`اسلاید ${idx + 1}`}
              ></button>
            );
          })}
        </div>
      </section>

      {/* 4. Course Archive Previews */}
      <section className="bg-white/40 py-[100px] w-full relative">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-6">
            <h2 className="text-[32px] leading-[48px] font-black text-text-heading">
              دوره‌های آموزشی
            </h2>
            <Link
              href="/courses"
              className="text-primary-dark hover:text-accent-gold font-bold text-lg transition-all duration-200 flex items-center gap-1.5 group"
            >
              <span>مشاهده همه دوره‌ها</span>
              <ArrowLeft className="w-5 h-5 group-hover:translate-x-[-4px] transition-transform duration-200" />
            </Link>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {COURSES_DATA.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-[24px] overflow-hidden hover:-translate-y-1.5 transition-all duration-350 flex flex-col justify-between persian-card-glow -[0_20px_40px_rgba(10,51,38,0.06)]"
              >
                <Link href={`/courses/${course.id}`} className="block flex-1 group/card">
                  {/* Cover image 16:9 */}
                  <div className="aspect-[16/9] w-full relative overflow-hidden bg-bg-surface">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Content Padding 24px */}
                  <div className="p-6 text-right flex flex-col gap-3">
                    {/* Status Badge */}
                    <div className="flex justify-end">
                      <span className="text-[13px] font-bold px-3 py-1 border border-primary text-primary bg-transparent rounded-full">
                        در حال برگزاری
                      </span>
                    </div>

                    <h3 className="text-[20px] leading-[32px] font-black text-text-heading mt-2 line-clamp-2 group-hover/card:text-accent-gold transition-colors duration-250">
                      {course.title}
                    </h3>

                    {/* Metadata */}
                    <div className="flex items-center gap-4 text-[14px] text-text-muted mt-3 justify-end font-semibold">
                      <span className="flex items-center gap-1">
                        <span>{course.duration}</span>
                        <Clock className="w-4 h-4 text-accent-gold" />
                      </span>
                      <span className="flex items-center gap-1">
                        <span>۵ فصل</span>
                        <PlayCircle className="w-4 h-4 text-accent-gold" />
                      </span>
                    </div>
                  </div>
                </Link>

                {/* Card Footer */}
                <div className="px-6 pb-6 pt-4 flex items-center justify-between bg-bg-surface/10">
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      addToCart(course);
                    }}
                    className="w-11 h-11 rounded-[10px] bg-accent-gold hover:bg-accent-gold-hover text-primary-dark flex items-center justify-center hover:scale-105 transition-all duration-200 cursor-pointer"
                    aria-label="افزودن به سبد خرید"
                  >
                    <ShoppingCart className="w-5.5 h-5.5" />
                  </button>

                  <div className="text-right">
                    <span className="text-[24px] font-black text-primary-dark">
                      {course.price.toLocaleString("fa-IR")}
                    </span>
                    <span className="text-[14px] text-text-muted mr-1 font-bold">تومان</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Testimonials Section (Slider Carousel) */}
      <section className="bg-[#003049] py-[100px] text-white w-full border-t border-accent-gold/15 relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/4 w-[300px] h-[300px] rounded-full bg-white/5 filter blur-3xl -z-10"></div>
        
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-10">
          <div className="flex items-center justify-between border-b border-white/10 pb-6">
            <h2 className="text-[32px] leading-[48px] font-black text-white text-right">
              صدای جویندگان حقیقت
            </h2>
            {/* Carousel Controls */}
            <div className="flex items-center gap-3">
              <button
                onClick={prevTestimonial}
                className="w-12 h-12 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-all duration-200 cursor-pointer"
                aria-label="قبلی"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
              <button
                onClick={nextTestimonial}
                className="w-12 h-12 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-all duration-200 cursor-pointer"
                aria-label="بعدی"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Testimonial slider viewport with Drag & Scroll Snapping support */}
          <div 
            ref={sliderRef}
            onScroll={handleScroll}
            onMouseDown={handleMouseDown}
            onMouseLeave={handleMouseLeave}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
            className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-6 scrollbar-none scroll-smooth select-none cursor-grab active:cursor-grabbing dir-rtl w-full"
          >
            {TESTIMONIALS.map((item, idx) => (
              <div 
                key={idx}
                className="bg-white border border-white/10 rounded-[24px] p-8 text-right flex flex-col justify-between min-h-[240px] md:min-h-[280px] hover:border-accent-gold/45 transition-all duration-300 group snap-start shrink-0 w-[85%] sm:w-[60%] md:w-[calc((100%-48px)/3)] shadow-[0_8px_30px_rgba(0,0,0,0.03)] relative overflow-hidden"
              >
                {/* Orange Quote Icon in the corner */}
                <div className="absolute top-6 left-6 text-[#FF6B35] opacity-20 group-hover:opacity-40 transition-opacity duration-300">
                  <Quote className="w-8 h-8 rotate-180" />
                </div>

                <p className="text-base md:text-[18px] leading-[30px] md:leading-[34px] text-gray-800 italic font-medium select-none pointer-events-none pr-2">
                  « {item.quote} »
                </p>
                <div className="flex items-center gap-3 mt-6 justify-end select-none pointer-events-none border-t border-gray-100 pt-4">
                  <span className="text-xs md:text-[14px] text-[#003049] font-black block">
                    {item.author}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-[#003049]/5 flex items-center justify-center text-[#003049] shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* 6. YouTube Free Teachings Section (Task 2.1) */}
      <section className="bg-[#F8F9FA] py-20 md:py-28 w-full text-text-body overflow-hidden border-t border-gray-100">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Right Column: Content and CTA */}
          <div className="lg:col-span-6 flex flex-col gap-6 text-right items-start">
            <span className="px-4 py-1.5 bg-[#FF6B35]/10 text-[#FF6B35] font-bold text-xs md:text-sm rounded-full tracking-wider border border-[#FF6B35]/15 self-start">
              محتوای ویدئویی رایگان
            </span>
            
            <h2 className="text-3xl md:text-4xl lg:text-[42px] font-black text-[#003049] leading-tight mt-2">
              گنجینه‌ای از آموزه‌ها، در قاب یوتیوب
            </h2>
            
            <p className="text-base md:text-lg leading-[32px] md:leading-[36px] text-gray-650 font-normal max-w-[540px]">
              بیشتر از ۱۹۰ ساعت آموزش ویدیویی رایگان، جلسات پرسش و پاسخ و تحلیل گره‌های ذهنی. ما در کانال یوتیوب، قدم به قدم مسیر رهایی از منِ ذهنی را با زبانی ساده بررسی می‌کنیم. همین حالا به هزاران جوینده حقیقت در یوتیوب بپیوندید.
            </p>

            <a
              href="https://youtube.com/@saeedghavidel"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 px-8 py-4 bg-white hover:bg-gray-50 text-[#003049] font-black rounded-xl border border-gray-200/80 shadow-[0_4px_16px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] flex items-center gap-3 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer text-base md:text-lg self-start"
            >
              <span className="text-[#FF0000] flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current" xmlns="http://www.w3.org/2000/svg">
                  <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.518 0-9.388.507a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.87.508 9.388.508 9.388.508s7.518 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </span>
              <span>ورود به کانال یوتیوب</span>
            </a>
          </div>

          {/* Left Column: Creative Stacked Video covers Graphic */}
          <div className="lg:col-span-6 flex justify-center relative w-full py-8">
            {/* Ambient Red Glow in background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] rounded-full bg-[#FF6B35]/5 filter blur-3xl -z-10 animate-pulse" style={{ animationDuration: '7s' }}></div>
            
            <div className="relative w-full max-w-[480px] aspect-[4/3] flex items-center justify-center">
              
              {/* Card 3 (Back Card) - tilted right */}
              <div className="absolute w-[80%] aspect-[16/10] bg-[#003049]/90 rounded-2xl shadow-md border border-white/10 -rotate-6 translate-x-4 -translate-y-8 select-none p-4 flex flex-col justify-between text-right opacity-60">
                <span className="text-[10px] text-white/50 block">درس‌گفتار ۱۲</span>
                <span className="text-xs md:text-sm font-bold text-white block mt-2">تسلیم در برابر تضادهای کار و زندگی</span>
                <div className="h-1 w-full bg-white/15 rounded-full mt-auto"></div>
              </div>

              {/* Card 2 (Middle Card) - tilted left */}
              <div className="absolute w-[85%] aspect-[16/10] bg-[#FF6B35] rounded-2xl shadow-lg border border-white/10 rotate-3 -translate-x-4 -translate-y-2 select-none p-5 flex flex-col justify-between text-right opacity-85">
                <span className="text-[11px] text-white/80 block">جلسه پرسش و پاسخ</span>
                <span className="text-sm md:text-base font-black text-white block mt-2">چگونه منِ ذهنی ما را به ترس می‌کشاند؟</span>
                <div className="h-1 w-full bg-white/20 rounded-full mt-auto"></div>
              </div>

              {/* Card 1 (Front Card) - Straight */}
              <div className="absolute w-[90%] aspect-[16/10] bg-gradient-to-tr from-[#002437] to-[#003049] rounded-2xl shadow-xl border border-white/20 select-none p-6 flex flex-col justify-between text-right z-10 transition-transform duration-300 hover:scale-[1.02]">
                <div className="flex justify-between items-center w-full">
                  <span className="px-2.5 py-0.5 bg-white/10 text-accent-gold font-bold text-[10px] rounded-full border border-white/10">
                    آموزش ویژه حضور
                  </span>
                  <span className="text-xs text-white/60 font-medium">جلسه چهل و سوم</span>
                </div>
                <div className="flex flex-col gap-2 mt-4">
                  <h3 className="text-base md:text-[20px] font-black text-white leading-tight">راز حضور در لحظه حال و خاموشی افکار</h3>
                  <p className="text-xs text-white/70">تحلیل غزل معنوی مولانا و فضاگشایی عملی</p>
                </div>
                <div className="flex items-center justify-between w-full mt-auto pt-4 border-t border-white/10">
                  <span className="text-[11px] text-white/50">طول ویدیو: ۴۵ دقیقه</span>
                  <span className="text-xs text-[#FF6B35] font-bold">پخش رایگان</span>
                </div>
              </div>

              {/* Central Glassmorphic Play Button overlay on top of all */}
              <a 
                href="https://youtube.com/@saeedghavidel" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="absolute w-20 h-20 rounded-full bg-white/25 hover:bg-white/35 backdrop-blur-md border border-white/40 flex items-center justify-center text-white cursor-pointer hover:scale-110 transition-all duration-300 shadow-[0_12px_36px_rgba(0,0,0,0.15)] z-20"
                aria-label="ورود به کانال یوتیوب"
              >
                <Play className="w-8 h-8 fill-current translate-x-[-2px] text-[#FF6B35]" />
              </a>

            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
