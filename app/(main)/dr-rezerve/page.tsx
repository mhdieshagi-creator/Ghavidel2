"use client";

import React, { useState } from "react";
import Link from "next/link";

// Local image paths for Doctor Appointment page
const imgUnion = "/assets/e56ebffa71bc34632397d2bf201f3e567a0abc80.svg";
const imgSizeLarge = "/assets/14d1c6e2ab29455c83628d27e1e3cdc49b831063.svg";
const imgUnion1 = "/assets/bdc5829ddae30620f6263ad9f0ab8a42237b2a2a.svg";
const imgSizeMedium = "/assets/530fc7812c23ac4857c4823e7b28456f17b89f80.svg";
const imgUnion2 = "/assets/8bf885ecd77e3820eadcea4a34aa156ecb0af0ab.svg";
const imgSizeSmall = "/assets/52ae74b39392ae9f1cf10185b8a12a75066e25ac.svg";
const imgVectorStroke = "/assets/d01b6d12eb0326051deca924e3f32df8b7d7ea45.svg";
const imgElements = "/assets/2069d78c144030c31df5cf825c4d2f89f7a030f6.svg";
const imgElements1 = "/assets/d1d08685bf6a257d775d909b11b6731643c7ba56.svg";
const imgElements2 = "/assets/d554f5abfaca4219475550508e58ecb4c149b49e.svg";
const imgDoctors = "/assets/1bd55d0505205777aa7a3506940e60d1ade98dd2.png";
const imgSearchBox = "/assets/71914d79109d416ee9ce0021435d24699271c4b3.png";
const imgDentalFloss1 = "/assets/7aa07c105536e482bc00db746869e5169979b5e2.png";
const imgPediatric1 = "/assets/e89d1dae19d7e8262a4c01fe1c1b0b2b12b51bab.png";
const imgEyeTest1 = "/assets/1383b7914fa9633e30e1eb9647c7228ca2a85d43.png";
const imgPulmonology1 = "/assets/fc68d26d0c6c0a7c0d0c90c6da6aa47551711785.png";
const imgBrain = "/assets/2b58cfea483d2c1d94a9cc715f43db4c17a25ed9.png";
const imgOrthopedics1 = "/assets/c2e271786d2ac843e2885a43929a5a2b641711c4.png";
const imgHeart = "/assets/9306af2ebbc33f87f4882e6b1479efc4d5767d12.png";
const imgDrVarasteh = "/assets/961c036890a630f92c36afd2994a52fe5f5a68bf.png";
const imgDrSaadati = "/assets/5b8f6ec9b72b77e78402d9a33f9e2cc25d12d30c.png";
const imgDrPanahi = "/assets/9efcc716c706596a082975041388e32208af7acc.png";
const imgDrZanganeh = "/assets/d89ec25877c7772e16886cc23d96be18b50ff783.png";
const imgAvatar = "/assets/121d6d1417514c85486a5134d901b80125d3445a.png";
const imgAvatar1 = "/assets/5d2330cd4094716dfc7952d3756dd22cafd0d4a7.png";
const imgAvatar2 = "/assets/49d4ca8140dded8f0366ab18e402435f7f9e5bf6.png";
const imgBlog1 = "/assets/cda3d553a76382c68be14376de07f54a3a9bdf13.png";
const imgBlog2 = "/assets/30cb3aab5f69389777914a9dd863b988c1ed7237.png";
const imgBlog3 = "/assets/398a672e1f5bb3048e7c266a37805fb51019433d.png";
const imgElements3 = "/assets/c865c761ce1a923900f5dc3c7c8a97c69f558f80.svg";
const imgElements4 = "/assets/8960cda159716c4336954018abaab26c726ef08e.svg";
const imgFavorite24Solid = "/assets/7b4c0fa1379d32b96b0e97b079f55613839e3b8d.svg";
const imgElements5 = "/assets/20db9adf6255da654eb482a5554092d42282a236.svg";
const imgElements6 = "/assets/9cd34f8e303e3ba6b51dddd14b3c9c8b56f27719.svg";
const imgElements7 = "/assets/64f42a9b8731e83623677baa34f715269796f6fe.svg";
const imgElements8 = "/assets/c877bf7cb321cbcfd85941dd3c848312912d108d.svg";
const imgElements9 = "/assets/23798c1ace984696996658055ef46a731918c6b4.svg";
const imgFavorite24Solid1 = "/assets/11e71622ed03f5ab8e2c2f5af12ac3c1f70ed9b7.svg";
const imgFavorite24Solid2 = "/assets/80fe0e4f25d209dcdd4ac322b6c984d7a3f404d6.svg";
const imgBackground = "/assets/cc3bc8103dac4d8d19a53dc4ff64ed9dfe97fb7f.svg";
const imgFill = "/assets/0da950cbd1c681e144b652a2f3999daa2c1f9889.svg";
const imgElements10 = "/assets/69217d06e044f71ce35ae068a10aaacc90d6774e.svg";
const imgArrowsDownTopMove1 = "/assets/7077981bbadc2b6613c2bd0a0ca7d156e1b8b7f6.svg";
const imgSmartPhone01StrokeRounded1 = "/assets/d51e09318da0ac84becb3d91601f98d9ffae9ef9.svg";
const imgPhone3 = "/assets/1ca06e4b5b9f23f540716f675b7519ee21ed7ced.svg";
const imgLinkedin01 = "/assets/e22f65406d21bf5fb0ff6b1b5b2459befde73bb3.svg";
const imgTelegram = "/assets/97ed42c5e8c69ed0f69d45d146aaaea160bfc5e4.svg";
const imgInstagram = "/assets/7ba16072400feb29fe3e981c983840ecbdf7db25.svg";
const imgWhatsapp = "/assets/0f88df722fb35b3920feeed4b01ea1e9180152f8.svg";

// Custom Sub-components to keep code clean and maintainable

type LogoProps = {
  className?: string;
  size?: "Large" | "Medium" | "Small";
};

function Logo({ className, size = "Large" }: LogoProps) {
  const isMedium = size === "Medium";
  const isSmall = size === "Small";
  return (
    <div className={className || `relative ${isSmall ? "h-[20px] w-[21.667px]" : isMedium ? "h-[24px] w-[26px]" : "h-[28px] w-[30.625px]"}`}>
      <div className="absolute inset-[-3.13%_-2.86%]" data-name="Union">
        <div className={`absolute ${isSmall ? "inset-[-25.88%_-32.74%_-44.71%_-32.75%]" : isMedium ? "inset-[-21.57%_-27.29%_-37.26%_-27.29%]" : "inset-[-8.4%_-20.08%_-35.3%_-20.08%]"}`}>
          <img alt="Logo" className="block max-w-none size-full animate-pulse" src={isSmall ? imgUnion2 : isMedium ? imgUnion1 : imgUnion} />
        </div>
      </div>
      <div className={`absolute ${isSmall ? "inset-[-20%_-32.31%_-60%_-55.39%]" : isMedium ? "inset-[-16.67%_-26.92%_-50%_-46.15%]" : "inset-[-16.07%_-24.49%_-44.64%_-40.82%]"}`}>
        <img alt="Logo Ring" className="block max-w-none size-full" src={isSmall ? imgSizeSmall : isMedium ? imgSizeMedium : imgSizeLarge} />
      </div>
    </div>
  );
}

type LogoRezerveProps = {
  className?: string;
  doctorText?: string;
  show?: boolean;
  showLogo?: boolean;
};

function LogoRezerve({ className, doctorText = "دکتر رزرو", show = true, showLogo = true }: LogoRezerveProps) {
  return (
    <div className={className || "flex gap-[12px] h-[48px] items-center p-[4px] relative"}>
      {showLogo && <Logo className="h-[28px] relative shrink-0 w-[30px]" />}
      {show && (
        <div className="flex flex-col font-sans font-bold justify-center leading-[0] relative shrink-0 text-right whitespace-nowrap">
          <p className="text-[20px] sm:text-[24px]" dir="rtl">
            <span className="text-[#262626] font-extrabold">دکتر </span>
            <span className="text-[#4179f0] font-black">رزرو</span>
          </p>
        </div>
      )}
    </div>
  );
}

export default function DrRezervePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const FAQS = [
    {
      q: "چگونه می‌توانم نوبت رزرو کنم؟",
      a: "پس از پیدا کردن پزشک مورد نظر، بر روی دکمه \"دریافت نوبت\" کلیک کنید. سپس، تاریخ و ساعت مورد نظر خود را از تقویم پزشک انتخاب کنید و اطلاعات خود را وارد کنید. پس از تایید، نوبت شما ثبت خواهد شد و پیامک تایید برای شما ارسال می‌شود."
    },
    {
      q: "چگونه می‌توانم پزشک مورد نظرم را پیدا کنم؟",
      a: "شما می‌توانید از کادر جستجوی بالای صفحه استفاده کرده و نام پزشک، تخصص یا بیماری مورد نظر را وارد کنید یا از لیست تخصص‌ها به دسته‌بندی دلخواه خود مراجعه نمایید."
    },
    {
      q: "چگونه می‌توانم نوبت خود را لغو یا جابجا کنم؟",
      a: "با ورود به پنل کاربری خود در بخش نوبت‌های من، می‌توانید نوبت‌های فعال خود را مشاهده کرده و بر اساس قوانین لغو یا جابجایی تا ۲۴ ساعت قبل از موعد، اقدام نمایید."
    },
    {
      q: "آیا می‌توانم برای شخص دیگری نوبت رزرو کنم؟",
      a: "بله، در مرحله وارد کردن اطلاعات بیمار، می‌توانید گزینه \"رزرو نوبت برای دیگری\" را انتخاب نموده و مشخصات و شماره همراه فرد مورد نظر را ثبت نمایید."
    },
    {
      q: "چگونه می‌توانم هزینه ویزیت را پرداخت کنم؟",
      a: "شما می‌توانید از طریق درگاه پرداخت آنلاین امن بانکی موجود در وب‌سایت با استفاده از تمامی کارت‌های عضو شتاب، هزینه ویزیت را پرداخت کنید."
    },
    {
      q: "چگونه می‌توانم نزدیک‌ترین پزشک به محل سکونت خود را پیدا کنم؟",
      a: "با استفاده از فیلترهای پیشرفته در صفحه لیست پزشکان، می‌توانید لوکیشن و شهر خود را انتخاب کنید تا پزشکان بر اساس فاصله و موقعیت جغرافیایی مرتب شوند."
    },
    {
      q: "آیا می‌توانم نسخه‌های الکترونیکی خود را از طریق وبسایت دریافت کنم؟",
      a: "بله، پس از اتمام ویزیت و ثبت نسخه توسط پزشک در سیستم تامین اجتماعی یا سلامت همگانی، نسخه شما در پنل کاربری بخش پرونده سلامت قابل دسترس خواهد بود."
    }
  ];

  const SPECIALTIES = [
    { name: "گوش، حلق و بینی", count: "۱۴۵+ پزشک", img: imgDentalFloss1 },
    { name: "اطفال", count: "۹۸+ پزشک", img: imgPediatric1 },
    { name: "چشم پزشکی", count: "۱۲۰+ پزشک", img: imgEyeTest1 },
    { name: "دستگاه تنفسی", count: "۸۵+ پزشک", img: imgPulmonology1 },
    { name: "مغز و اعصاب", count: "۱۱۰+ پزشک", img: imgBrain },
    { name: "ارتوپد", count: "۱۳۰+ پزشک", img: imgOrthopedics1 },
    { name: "قلب و عروق", count: "۱۱۵+ پزشک", img: imgHeart }
  ];

  const DOCTORS = [
    { name: "دکتر علی وارسته", specialty: "فوق تخصص دندانپزشکی", rating: "۴.۸", reviews: "۳۵۰ نظر", loc: "تهران", img: imgDrVarasteh },
    { name: "دکتر زهرا سعادتی", specialty: "متخصص گوش و حلق و بینی", rating: "۳.۵", reviews: "۲۵۰ نظر", loc: "تهران", img: imgDrSaadati },
    { name: "دکتر یاشار پناهی", specialty: "متخصص روانشناس بالینی", rating: "۳.۰", reviews: "۱۰۰ نظر", loc: "تهران", img: imgDrPanahi },
    { name: "دکتر لعیا زنگنه", specialty: "متخصص قلب و عروق", rating: "۳.۵", reviews: "۱۰۵ نظر", loc: "تهران", img: imgDrZanganeh }
  ];

  const REVIEWS = [
    { author: "حسن احمدی", date: "۱۴۰۳/۱۰/۲۰", rating: 4, avatar: imgAvatar, comment: "دکتر عالی هستند و تشخیصشون درست بود و زود خوب شدم. محیط کلینیک هم بسیار تمیز بود." },
    { author: "میترا", date: "۱۴۰۳/۱۰/۱۸", rating: 4, avatar: imgAvatar1, comment: "دکتر عالی هستند و تشخیصشون درست در اولین معاینه بیماری را تشخیص دادند و با تجویز یک نسخه درمان کردند." },
    { author: "رها مرادی", date: "۱۴۰۳/۱۰/۱۵", rating: 5, avatar: imgAvatar2, comment: "سلام، دکتر بسیار خون گرم و مهربون بود و با صبر و حوصله زیاد به تمام سوالاتم پاسخ دادند." }
  ];

  const BLOGS = [
    { title: "چگونه بهترین دکتر را برای نیازهای خود پیدا کنیم؟", desc: "رزرو بهترین دکتر نیازمند یکسری پیش‌نیازها است که باید بدانید...", date: "۱۴۰۳/۰۸/۰۵", img: imgBlog1 },
    { title: "۵ گام ساده برای پیشگیری از دیابت نوع ۲", desc: "۵ گام ساده برای پیشگیری از دیابت نوع ۲ و داشتن سبک زندگی سالم...", date: "۱۴۰۳/۰۸/۱۰", img: imgBlog2 },
    { title: "۱۰ نشانه هشدار دهنده مشکلات قلبی", desc: "اگر این ۱۰ نشانه را داشتید حتما در اسرع وقت به پزشک مراجعه کنید...", date: "۱۴۰۳/۰۸/۱۵", img: imgBlog3 }
  ];

  return (
    <div className="bg-white min-h-screen w-full flex flex-col items-center relative overflow-x-hidden font-sans pb-0" dir="rtl">
      
      {/* 1. Header */}
      <header className="bg-white border-[#e7e7e7] border-b border-solid flex h-[80px] items-center justify-between px-6 lg:px-[112px] py-[12px] sticky top-0 w-full z-[100] shadow-sm">
        <div className="flex items-center gap-[12px] relative shrink-0">
          <LogoRezerve />
        </div>

        {/* Desktop Navbar links */}
        <nav className="hidden md:flex font-sans font-normal gap-[48px] items-center text-[#262626] text-[16px] whitespace-nowrap">
          <Link href="#doctors" className="hover:text-[#4179f0] transition-colors">لیست پزشکان</Link>
          <Link href="#faq" className="hover:text-[#4179f0] transition-colors">سوالات متداول</Link>
          <Link href="#about" className="hover:text-[#4179f0] transition-colors">درباره ما</Link>
          <Link href="#footer" className="hover:text-[#4179f0] transition-colors">تماس با ما</Link>
        </nav>

        {/* Desktop Login button */}
        <div className="hidden md:flex items-center justify-center pl-[8px]">
          <button className="border border-[#4179f0] hover:bg-[#4179f0]/10 font-sans font-medium text-[#4179f0] text-[14px] px-[18px] py-[10px] rounded-[8px] transition-all cursor-pointer">
            ورود / ثبت نام
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden flex flex-col justify-center items-center gap-1.5 w-8 h-8 rounded border border-gray-200 bg-white"
          aria-label="Toggle navigation menu"
        >
          <span className={`w-5 h-0.5 bg-gray-600 transition-all duration-300 ${mobileMenuOpen ? "transform rotate-45 translate-y-2" : ""}`}></span>
          <span className={`w-5 h-0.5 bg-gray-600 transition-all duration-300 ${mobileMenuOpen ? "opacity-0" : ""}`}></span>
          <span className={`w-5 h-0.5 bg-gray-600 transition-all duration-300 ${mobileMenuOpen ? "transform -rotate-45 -translate-y-2" : ""}`}></span>
        </button>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="absolute top-[80px] left-0 w-full bg-white border-b border-gray-200 shadow-xl flex flex-col p-6 gap-6 md:hidden z-[99] transition-all">
            <Link href="#doctors" onClick={() => setMobileMenuOpen(false)} className="font-sans font-medium text-[#262626] text-lg hover:text-[#4179f0]">لیست پزشکان</Link>
            <Link href="#faq" onClick={() => setMobileMenuOpen(false)} className="font-sans font-medium text-[#262626] text-lg hover:text-[#4179f0]">سوالات متداول</Link>
            <Link href="#about" onClick={() => setMobileMenuOpen(false)} className="font-sans font-medium text-[#262626] text-lg hover:text-[#4179f0]">درباره ما</Link>
            <Link href="#footer" onClick={() => setMobileMenuOpen(false)} className="font-sans font-medium text-[#262626] text-lg hover:text-[#4179f0]">تماس با ما</Link>
            <hr className="border-gray-100" />
            <button className="border border-[#4179f0] hover:bg-[#4179f0]/10 font-sans font-medium text-[#4179f0] py-3 rounded-[8px] text-center w-full">
              ورود / ثبت نام
            </button>
          </div>
        )}
      </header>

      {/* 2. Hero Section */}
      <section className="flex flex-col lg:flex-row items-center justify-between px-6 lg:px-[112px] py-12 md:py-20 w-full max-w-[1280px] gap-12 lg:gap-6 relative">
        
        {/* Right Content (Texts and Actions) */}
        <div className="flex-1 flex flex-col gap-[32px] items-start w-full lg:max-w-[490px] order-1 lg:order-2 text-right lg:text-right">
          <div className="flex flex-col gap-[16px] items-start lg:items-start w-full">
            <h1 className="font-sans font-black leading-[1.3] text-[36px] sm:text-[48px] text-black w-full" dir="rtl">
              سلامت شما، رسالت ما
            </h1>
            <p className="font-sans font-normal leading-[1.8] text-[#5d5d5d] text-[18px] sm:text-[20px] w-full" dir="rtl">
              بهترین پزشکان در دسترس شما،
              <br />
               نوبت‌دهی آنلاین مطمئن فقط با چند کلیک.
            </p>
          </div>
          <div className="flex gap-[16px] items-center justify-start w-full" dir="rtl">
            <button className="bg-[#4179f0] hover:bg-[#3462c7] text-white font-sans font-medium h-[56px] px-8 rounded-[8px] shadow-lg hover:shadow-xl transition-all cursor-pointer whitespace-nowrap text-lg">
              رزرو نوبت
            </button>
            <button className="border border-[#e7e7e7] hover:bg-gray-50 text-[#888] font-sans font-medium h-[56px] px-8 rounded-[8px] transition-all cursor-pointer whitespace-nowrap text-lg">
              پشتیبانی
            </button>
          </div>
        </div>

        {/* Left Content (Happy Doctors Image) */}
        <div className="flex-1 w-full max-w-[650px] lg:max-w-[720px] order-2 lg:order-1 relative rounded-[16px] overflow-hidden aspect-[834/520]">
          <img alt="Happy Doctors Team" className="object-cover size-full" src={imgDoctors} />
        </div>
      </section>

      {/* 3. Benefits Section */}
      <section id="about" className="px-6 lg:px-[112px] pb-16 w-full max-w-[1440px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-[1216px] mx-auto">
          
          {/* Benefit 1 */}
          <div className="bg-white border border-[#e7e7e7] p-6 lg:p-[40px] rounded-[10px] flex items-start gap-4 shadow-sm hover:shadow-md transition-shadow" dir="rtl">
            <div className="bg-[#4179f0]/10 p-3 rounded-[8px] shrink-0">
              <img alt="Clock icon" className="size-8" src={imgElements} />
            </div>
            <div className="flex flex-col gap-1 text-right">
              <h3 className="font-sans font-bold text-black text-lg">دسترسی ۲۴ ساعته به پزشکان</h3>
              <p className="font-sans font-normal text-[#454545] text-sm">در هر زمانی می‌توانید نوبت خود را به راحتی رزرو کنید.</p>
            </div>
          </div>

          {/* Benefit 2 */}
          <div className="bg-white border border-[#e7e7e7] p-6 lg:p-[40px] rounded-[10px] flex items-start gap-4 shadow-sm hover:shadow-md transition-shadow" dir="rtl">
            <div className="bg-[#4179f0]/10 p-3 rounded-[8px] shrink-0">
              <img alt="Comment icon" className="size-8" src={imgElements1} />
            </div>
            <div className="flex flex-col gap-1 text-right">
              <h3 className="font-sans font-bold text-black text-lg">اطمینان از مجرب‌ترین پزشکان</h3>
              <p className="font-sans font-normal text-[#454545] text-sm">بهترین پزشکان را با توجه به نظرات کاربران انتخاب کنید.</p>
            </div>
          </div>

          {/* Benefit 3 */}
          <div className="bg-white border border-[#e7e7e7] p-6 lg:p-[40px] rounded-[10px] flex items-start gap-4 shadow-sm hover:shadow-md transition-shadow" dir="rtl">
            <div className="bg-[#4179f0]/10 p-3 rounded-[8px] shrink-0">
              <img alt="Setting icon" className="size-8" src={imgElements2} />
            </div>
            <div className="flex flex-col gap-1 text-right">
              <h3 className="font-sans font-bold text-black text-lg">مدیریت آسان نوبت‌ها</h3>
              <p className="font-sans font-normal text-[#454545] text-sm">توانایی لغو، تغییر و مدیریت نوبت‌ها به راحتی و سرعت بالا.</p>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Search Box Section */}
      <section className="px-6 lg:px-[112px] py-8 w-full max-w-[1440px]">
        <div className="relative flex flex-col gap-[20px] sm:gap-[24px] items-center justify-center py-12 px-6 sm:px-12 rounded-[16px] w-full max-w-[1216px] mx-auto overflow-hidden shadow-xl min-h-[260px] text-center z-10">
          <div className="absolute inset-0 z-[-1] pointer-events-none">
            <img alt="Search Banner" className="object-cover size-full filter brightness-[0.55]" src={imgSearchBox} />
          </div>
          <h2 className="font-sans font-bold text-2xl sm:text-[32px] text-white leading-tight">
            فقط یک جستجو با بهترین پزشکان فاصله دارید
          </h2>
          <p className="font-sans font-medium text-white/90 text-base sm:text-[20px] max-w-xl">
            در کمتر از ۱ دقیقه نوبت خود را رزرو کنید
          </p>
          <div className="w-full max-w-[616px] mt-4">
            <div className="bg-white/95 backdrop-blur-sm border border-white/20 flex h-[56px] items-center px-4 rounded-[16px] shadow-lg w-full gap-3">
              <img alt="Search icon" className="size-6 opacity-60" src={imgElements3} />
              <input 
                type="text"
                placeholder="پزشک یا تخصص مورد نظر خود را جستجو کنید..."
                className="font-sans font-normal text-[#1d1d1d] placeholder-[#888] text-[14px] w-full outline-none border-none bg-transparent text-right"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Specialties Section */}
      <section className="bg-white flex flex-col gap-[32px] items-center py-16 px-6 lg:px-[112px] w-full max-w-[1440px]">
        <div className="flex items-center justify-between w-full max-w-[1216px] border-b border-gray-100 pb-4">
          <Link href="#" className="flex items-center gap-1.5 text-[#888] hover:text-[#4179f0] transition-colors group">
            <span className="font-sans font-medium text-sm">مشاهده همه</span>
            <img alt="Arrow icon" className="size-5 transform rotate-0 group-hover:-translate-x-1 transition-transform" src={imgElements4} />
          </Link>
          <h2 className="font-sans font-bold text-[24px] text-black text-right">لیست تخصص‌ها</h2>
        </div>

        {/* Specialties Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4 w-full max-w-[1216px] justify-items-center">
          {SPECIALTIES.map((spec, idx) => (
            <div key={idx} className="bg-white border border-[#e7e7e7] hover:border-[#4179f0]/40 flex flex-col gap-[12px] h-[165px] items-center justify-center p-[16px] rounded-[10px] w-full max-w-[162px] shadow-sm hover:shadow transition-all group cursor-pointer">
              <div className="relative size-[60px] lg:size-[64px] shrink-0 transition-transform duration-300 group-hover:scale-110">
                <img alt={spec.name} className="object-contain size-full" src={spec.img} />
              </div>
              <div className="flex flex-col gap-[4px] items-center text-center w-full">
                <p className="font-sans font-bold text-[#3d3d3d] text-sm lg:text-[16px] truncate w-full" dir="rtl">{spec.name}</p>
                <p className="font-sans font-normal text-[#5d5d5d] text-[12px] lg:text-[14px] whitespace-nowrap">{spec.count}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Popular Doctors Section */}
      <section id="doctors" className="bg-white flex flex-col gap-[32px] items-center py-12 px-6 lg:px-[112px] w-full max-w-[1440px]">
        <div className="flex items-center justify-between w-full max-w-[1216px] border-b border-gray-100 pb-4">
          <Link href="#" className="flex items-center gap-1.5 text-[#888] hover:text-[#4179f0] transition-colors group">
            <span className="font-sans font-medium text-sm">مشاهده همه</span>
            <img alt="Arrow icon" className="size-5 transform rotate-0 group-hover:-translate-x-1 transition-transform" src={imgElements4} />
          </Link>
          <h2 className="font-sans font-bold text-[24px] text-black text-right">
            محبوب‌ترین پزشکان <span className="font-sans font-normal text-base text-[#888]">(بر اساس تعداد نوبت‌ها)</span>
          </h2>
        </div>

        {/* Doctors list grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-[1216px]">
          {DOCTORS.map((doc, idx) => (
            <div key={idx} className="bg-white border border-[#e7e7e7] flex flex-col gap-[16px] pb-[16px] rounded-[10px] overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              
              {/* Doctor Photo */}
              <div className="h-[200px] w-full bg-[#f4f5f7] relative overflow-hidden flex items-end justify-center">
                <img alt={doc.name} className="h-[95%] object-contain" src={doc.img} />
              </div>

              {/* Title & Info */}
              <div className="flex flex-col gap-[8px] px-4 text-right">
                <div className="flex items-center justify-between w-full gap-2">
                  <div className="flex gap-[4px] items-center">
                    <p className="font-sans font-normal text-[#888] text-[11px] whitespace-nowrap">{doc.reviews}</p>
                    <div className="flex items-center gap-0.5">
                      <p className="font-sans font-bold text-[#ffb800] text-[13px]">{doc.rating}</p>
                      <img alt="Star icon" className="size-3.5" src={imgFavorite24Solid} />
                    </div>
                  </div>
                  <h3 className="font-sans font-bold text-[18px] text-black truncate">{doc.name}</h3>
                </div>

                <div className="flex items-center justify-between w-full text-[13px] text-[#6d6d6d] gap-2 border-t border-gray-50 pt-2">
                  <div className="flex gap-[4px] items-center">
                    <p className="font-sans font-normal">{doc.loc}</p>
                    <img alt="Location icon" className="size-4 opacity-75" src={imgElements8} />
                  </div>
                  <p className="font-sans font-normal truncate">{doc.specialty}</p>
                </div>
              </div>

              {/* Booking Action */}
              <div className="px-4 w-full mt-2">
                <button className="border border-[#4179f0] hover:bg-[#4179f0] hover:text-white text-[#4179f0] font-sans font-semibold py-2.5 rounded-[8px] w-full transition-all text-sm">
                  دریافت نوبت
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Patient Comments Section */}
      <section className="bg-white flex flex-col gap-[32px] items-center py-12 px-6 lg:px-[112px] w-full max-w-[1440px]">
        <div className="flex items-center justify-between w-full max-w-[1216px] border-b border-gray-100 pb-4">
          <Link href="#" className="flex items-center gap-1.5 text-[#888] hover:text-[#4179f0] transition-colors group">
            <span className="font-sans font-medium text-sm">مشاهده همه</span>
            <img alt="Arrow icon" className="size-5 transform rotate-0 group-hover:-translate-x-1 transition-transform" src={imgElements4} />
          </Link>
          <h2 className="font-sans font-bold text-[24px] text-black text-right">نظرات کاربران</h2>
        </div>

        {/* Comment Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-[1216px]">
          {REVIEWS.map((rev, idx) => (
            <div key={idx} className="bg-white border border-[#e7e7e7] flex flex-col gap-[16px] p-6 rounded-[12px] shadow-sm justify-between">
              
              {/* Commenter block */}
              <div className="flex items-start justify-between gap-4">
                <p className="font-sans font-normal text-[#888] text-[11px] mt-1">{rev.date}</p>
                <div className="flex gap-[10px] items-center text-right">
                  <div className="flex flex-col gap-1 items-end">
                    <p className="font-sans font-bold text-[#3d3d3d] text-base">{rev.author}</p>
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <img 
                          key={i} 
                          alt="Star" 
                          className="size-3" 
                          src={i < rev.rating ? imgFavorite24Solid1 : imgFavorite24Solid2} 
                        />
                      ))}
                    </div>
                  </div>
                  <div className="size-8 rounded-full overflow-hidden shrink-0 border border-gray-100">
                    <img alt={rev.author} className="size-full object-cover" src={rev.avatar} />
                  </div>
                </div>
              </div>

              {/* Comment text */}
              <p className="font-sans font-normal text-[#3d3d3d] text-[13.5px] leading-relaxed text-right my-4 flex-1" dir="rtl">
                &quot;{rev.comment}&quot;
              </p>

              {/* Doctor details link */}
              <div className="flex h-[32px] items-center justify-between w-full gap-4 border-t border-gray-50 pt-3">
                <button className="text-[#4179f0] hover:text-[#3462c7] font-sans font-medium text-xs">
                  مشاهده دکتر
                </button>
                <p className="font-sans font-normal text-[#888] text-xs truncate">
                  درباره پزشک معالج
                </p>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* 8. FAQ Accordion Section */}
      <section id="faq" className="bg-[#f4f5f7]/30 border-y border-gray-50 flex flex-col gap-[32px] items-center py-16 px-6 lg:px-[112px] w-full max-w-[1440px]">
        <div className="flex items-center justify-between w-full max-w-[1216px] border-b border-gray-100 pb-4">
          <Link href="#" className="flex items-center gap-1.5 text-[#888] hover:text-[#4179f0] transition-colors group">
            <span className="font-sans font-medium text-sm">مشاهده همه</span>
            <img alt="Arrow icon" className="size-5 transform rotate-0 group-hover:-translate-x-1 transition-transform" src={imgElements4} />
          </Link>
          <h2 className="font-sans font-bold text-[24px] text-[#2e2e2e] text-right">سوالات متداول</h2>
        </div>

        {/* Accordion container */}
        <div className="bg-white border border-[#e7e7e7] p-6 rounded-[16px] flex flex-col items-end w-full max-w-[1216px] shadow-sm">
          {FAQS.map((faq, idx) => (
            <div key={idx} className={`w-full border-b border-[#f2f2f2] last:border-none py-5 px-4 flex flex-col items-end transition-all`}>
              <button 
                onClick={() => toggleFaq(idx)}
                className="flex items-center justify-between w-full text-right"
              >
                <div className={`size-5 flex items-center justify-center transform transition-transform duration-200 ${activeFaq === idx ? "rotate-90" : ""}`}>
                  <img alt="Chevron" className="size-5" src={imgVectorStroke} />
                </div>
                <p className="font-sans font-bold text-[#262626] text-base md:text-lg pr-4">{faq.q}</p>
              </button>
              <div className={`overflow-hidden transition-all duration-300 w-full text-right ${activeFaq === idx ? "max-h-[300px] mt-4 opacity-100" : "max-h-0 opacity-0"}`}>
                <p className="font-sans font-normal leading-[28px] text-[#565656] text-sm md:text-[15px] pl-0 md:pl-8" dir="rtl">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Articles Blog Section */}
      <section className="bg-white flex flex-col gap-[32px] items-center py-16 px-6 lg:px-[112px] w-full max-w-[1440px]">
        <div className="flex items-center justify-between w-full max-w-[1216px] border-b border-gray-100 pb-4">
          <Link href="#" className="flex items-center gap-1.5 text-[#888] hover:text-[#4179f0] transition-colors group">
            <span className="font-sans font-medium text-sm">مشاهده همه</span>
            <img alt="Arrow icon" className="size-5 transform rotate-0 group-hover:-translate-x-1 transition-transform" src={imgElements4} />
          </Link>
          <h2 className="font-sans font-bold text-[24px] text-[#2e2e2e] text-right">آخرین مقالات</h2>
        </div>

        {/* Blog Cards list */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-[1216px]">
          {BLOGS.map((blog, idx) => (
            <div key={idx} className="border border-[#e7e7e7] flex flex-col rounded-[10px] overflow-hidden shadow-sm hover:shadow-md transition-shadow text-right">
              
              {/* Blog Image */}
              <div className="h-[230px] sm:h-[256px] w-full overflow-hidden relative">
                <img alt={blog.title} className="object-cover size-full hover:scale-105 transition-transform duration-500" src={blog.img} />
              </div>

              {/* Blog Body */}
              <div className="flex flex-col gap-4 p-5">
                <div className="flex flex-col gap-2">
                  <h3 className="font-sans font-bold text-[#1d1d1d] text-base lg:text-[18px] leading-relaxed">{blog.title}</h3>
                  <p className="font-sans font-normal text-[#565656] text-xs lg:text-sm leading-relaxed truncate">{blog.desc}</p>
                </div>
                <div className="flex items-center justify-between border-t border-gray-50 pt-3 text-xs text-[#757575] gap-4">
                  <button className="text-[#4179f0] hover:text-[#3462c7] font-sans font-medium hover:underline">
                    ادامه مطلب
                  </button>
                  <p className="font-sans font-normal">{blog.date}</p>
                </div>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* 10. Footer Section */}
      <footer id="footer" className="bg-white border-t border-gray-100 flex flex-col items-center py-12 px-6 lg:px-[120px] w-full relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 w-full max-w-[1200px] mb-12">
          
          {/* Newsletter / Subscribe */}
          <div className="bg-[#203c86]/[0.03] p-6 lg:p-8 rounded-[12px] flex flex-col gap-4 text-right">
            <h4 className="font-sans font-bold text-[#0a142f] text-base">مشترک شوید</h4>
            
            {/* Input wrap */}
            <div className="flex h-11 items-center bg-white border border-[#e7e8f2] rounded-[6px] px-3 w-full shadow-sm">
              <button className="bg-[#4179f0] p-2 rounded-[4px] hover:bg-[#3462c7] text-white shrink-0">
                <img alt="Subscribe" className="size-4" src={imgElements10} />
              </button>
              <input 
                type="email" 
                placeholder="آدرس ایمیل..." 
                className="font-sans font-normal text-xs text-[#0a142f] bg-transparent border-none outline-none w-full text-right pr-3" 
              />
            </div>
            
            <p className="font-sans font-normal text-[#4f4f4f] text-[13px] leading-relaxed opacity-60">
              اپلیکیشن رزرو نوبت برای گرفتن نوبت سریع و غیرحضوری و بهترین دکترهای متخصص با دکتر رزرو.
            </p>
          </div>

          {/* Contact Information */}
          <div className="flex flex-col gap-4 text-right items-end">
            <h4 className="font-sans font-bold text-[#3d3d3d] text-base">اطلاعات تماس</h4>
            <div className="flex flex-col gap-4 items-end opacity-60 text-[13px] text-[#3d3d3d] leading-relaxed">
              <div className="flex items-center gap-2">
                <p>۰۹۱۲ ۳۴۵ ۶۷۸۹</p>
                <img alt="Phone icon" className="size-5" src={imgSmartPhone01StrokeRounded1} />
              </div>
              <div className="flex items-center gap-2">
                <p>۰۲۱-۷۷ ۴۲۵۸۶۷</p>
                <img alt="Landline icon" className="size-5" src={imgPhone3} />
              </div>
            </div>
          </div>

          {/* Legal / Copyright */}
          <div className="flex flex-col gap-3 text-right items-end">
            <h4 className="font-sans font-bold text-[#3d3d3d] text-base">اطلاعات حقوقی</h4>
            <p className="font-sans font-normal text-[13px] text-[#3d3d3d] opacity-50 leading-relaxed">
              تمامی حقوق برای دکتر رزرو محفوظ است.
            </p>
            <p className="font-sans font-normal text-[13px] text-[#3d3d3d] opacity-50">
              سال تأسیس یا بروزرسانی: ۲۰۲۵
            </p>
          </div>

          {/* Quick links */}
          <div className="flex flex-col gap-3 text-right items-end">
            <h4 className="font-sans font-bold text-[#3d3d3d] text-base">لینک‌های سریع</h4>
            <div className="flex flex-col font-sans font-normal gap-[10px] items-end opacity-50 text-[13px] text-[#3d3d3d]">
              <Link href="#" className="hover:text-[#4179f0]">صفحه اصلی</Link>
              <Link href="#doctors" className="hover:text-[#4179f0]">لیست پزشکان</Link>
              <Link href="#faq" className="hover:text-[#4179f0]">سوالات متداول</Link>
              <Link href="#about" className="hover:text-[#4179f0]">درباره ما</Link>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="bg-[#0a142f] h-[1.5px] opacity-10 w-full max-w-[1214px] mb-8" />

        {/* Footer brand and social icons */}
        <div className="flex flex-col sm:flex-row items-center justify-between w-full max-w-[1200px] gap-6">
          
          {/* Social Icons */}
          <div className="flex gap-[12px] items-center">
            <a href="#" className="text-gray-400 hover:text-[#4179f0] transition-colors">
              <img alt="LinkedIn" className="size-6" src={imgLinkedin01} />
            </a>
            <a href="#" className="text-gray-400 hover:text-[#4179f0] transition-colors">
              <img alt="Telegram" className="size-6" src={imgTelegram} />
            </a>
            <a href="#" className="text-gray-400 hover:text-[#4179f0] transition-colors">
              <img alt="Instagram" className="size-6" src={imgInstagram} />
            </a>
            <a href="#" className="text-gray-400 hover:text-[#4179f0] transition-colors">
              <img alt="WhatsApp" className="size-6" src={imgWhatsapp} />
            </a>
          </div>

          {/* Logo brand */}
          <div className="flex gap-[12px] items-center shrink-0">
            <LogoRezerve />
          </div>

        </div>
      </footer>

    </div>
  );
}
