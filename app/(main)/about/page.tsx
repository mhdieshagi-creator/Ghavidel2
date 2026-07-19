"use client";

import React from "react";
import Link from "next/link";
import { Check, ArrowLeft } from "lucide-react";

// Beautiful custom placeholder component adhering to instructions
const PlaceholderImage = ({ label }: { label: string }) => (
  <div className="w-full aspect-[16/9] bg-[#F8F9FA] rounded-[24px] border border-dashed border-[#003049]/20 flex flex-col items-center justify-center p-6 text-center select-none shadow-[inset_0_4px_12px_rgba(0,0,0,0.01)] my-6">
    <div className="w-12 h-12 rounded-full bg-[#003049]/5 flex items-center justify-center text-[#003049]/40 mb-3">
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    </div>
    <span className="text-sm font-bold text-[#003049]/70">{label}</span>
    <span className="text-xs text-gray-400 mt-1 font-medium">(پس از قرارگیری تصویر نهایی توسط کارفرما جایگزین می‌شود)</span>
  </div>
);

export default function About() {
  return (
    <div className="w-full bg-white py-16 md:py-24 flex flex-col items-center">
      {/* Article Mode Container: centered, max-w-[760px] */}
      <article className="w-full max-w-[760px] px-6 flex flex-col gap-12 text-right">
        
        {/* 1. Hero Image Placeholder */}
        <PlaceholderImage label="تصویر پرتره عریض استاد سعید قویدل" />

        {/* 2. Title & Brand Introduction */}
        <div className="flex flex-col gap-6">
          <h1 className="text-[28px] md:text-[36px] leading-[46px] md:leading-[56px] font-black text-[#003049] border-r-4 border-[#003049] pr-4">
            از روی گنج خدا بلند شو. تمام ترس‌ها و رنج‌ها فقط یک خواب هستند.
          </h1>
          
          <p className="text-[18px] md:text-[20px] leading-[34px] md:leading-[38px] text-gray-800 font-normal mt-2">
            سعید قویدل، گوینده و پژوهشگر حوزه خودشناسی، نزدیک به سه دهه است که با تمرکز بر حکمت عمیق مولانا جلال‌الدین، مسیر بیداری و بازگشت به حقیقت وجودی را به جویندگان آرامش آموزش می‌دهد.
          </p>
          
          <p className="text-[18px] md:text-[20px] leading-[34px] md:leading-[38px] text-gray-800 font-normal">
            رسالت این مسیر و پلتفرم آموزشی، ترجمه آموزه‌های پیچیده عرفانی به زبان ساده و روزمره است. هدف ما این است که هر فرد، فارغ از دغدغه‌ها و شلوغی‌های دنیای مدرن، بتواند به صلح، تسلیم و آرامش عمیق در لحظه حال دست یابد.
          </p>
        </div>

        {/* 3. Second Image Placeholder */}
        <PlaceholderImage label="تصویری از یکی از همایش‌ها یا کلاس‌های حضوری استاد" />

        {/* 4. Starting Point (Story Box with orange side border) */}
        <div className="border-r-4 border-[#FF6B35] bg-[#F8F9FA] pr-6 py-6 pl-6 rounded-l-2xl my-4 flex flex-col gap-3">
          <span className="text-xs font-black text-[#FF6B35] tracking-widest uppercase">نقطه آغاز مسیر</span>
          <p className="text-[18px] leading-[32px] text-gray-800 font-medium italic">
            « شروع این حرکت برای من از یک تحول عمیق شخصی و احساس نیاز به عبور از لایه‌های سطحی ذهن آغاز شد. سال‌ها جستجو در بیرون و تلاش برای حل چالش‌ها از طریق ذهن تحلیل‌گر، نتیجه‌ای جز خستگی در پی نداشت. تا اینکه با دریای بیکران حکمت مولانا آشنا شدم. دریافتم که رنج انسان از هویت‌های ذهنی کاذب اوست. فروپاشی این منِ ذهنی و ورود به ساحت تسلیم، همان نقطه شروع بیداری بود که اکنون سه دهه است برای اشتراک‌گذاری اصول عملی آن تلاش می‌کنم. »
          </p>
          <span className="text-xs text-gray-500 font-bold self-start mt-2">— سعید قویدل</span>
        </div>

        {/* 5. CTA to Courses */}
        <div className="flex justify-start my-2">
          <Link
            href="/courses"
            className="px-8 py-4 bg-[#FF6B35] hover:bg-[#e05a2b] text-white text-[18px] font-black rounded-xl shadow-[0_4px_16px_rgba(255,107,53,0.15)] hover:shadow-[0_8px_24px_rgba(255,107,53,0.25)] transition-all duration-300 flex items-center gap-2 hover:-translate-y-0.5 cursor-pointer"
          >
            <span>ورود به مسیر آموزشی</span>
            <ArrowLeft className="w-5 h-5" />
          </Link>
        </div>

        {/* 6. Educational Pillars / Features List */}
        <div className="flex flex-col gap-6 mt-4">
          <h2 className="text-2xl md:text-[28px] font-black text-[#003049]">
            محورها و ستون‌های اصلی آموزش‌ها
          </h2>
          <p className="text-[18px] leading-[32px] text-gray-600 font-normal">
            در دوره‌های آموزشی و جلسات هفتگی، مفاهیم زیر با بیانی روان و تمرین‌های روزانه آموزش داده می‌شوند:
          </p>
          <ul className="flex flex-col gap-4 pr-2">
            {[
              "آشنایی با مکانیزم‌های منِ ذهنی و رهایی از بند افکار تکرارشونده",
              "برقراری ارتباط مستقیم و حقیقی با خالق از طریق سکوت ذهن",
              "فرمول‌های کاربردی فضاگشایی عملی در مواجهه با چالش‌های زندگی",
              "شناسایی و تطهیر کالبد درد (رنج‌های انباشته گذشته)",
              "هنر تسلیم و پذیرش فعال برای دستیابی به شادی عمیق و بی‌دلیل"
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-[18px] leading-[32px] text-gray-800 font-semibold">
                <div className="w-6 h-6 rounded-full bg-[#003049]/10 flex items-center justify-center text-[#003049] shrink-0 mt-1">
                  <Check className="w-4 h-4 stroke-[3px]" />
                </div>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 7. Third Image Placeholder */}
        <PlaceholderImage label="پرتره پایانی استاد سعید قویدل" />

        {/* 8. Poetry Accent & YouTube CTA */}
        <div className="border-t border-gray-150 pt-12 mt-4 flex flex-col items-center gap-8 text-center">
          <div className="flex flex-col gap-2">
            <p className="font-nastaliq text-[28px] md:text-[32px] text-[#003049] leading-loose">
              شود شود که دل و جان و تن کنم تسلیم
              <br />
              برای خویش نباشم شوم تمام ترا
            </p>
            <span className="text-xs text-gray-400 font-bold mt-2">— مولانا، دیوان شمس</span>
          </div>

          <div className="flex flex-col items-center gap-3">
            <span className="text-sm text-gray-500 font-semibold">
              شرح هفتگی ابیات مولانا و جلسات پرسش و پاسخ را در یوتیوب دنبال کنید
            </span>
            <a
              href="https://youtube.com/@saeedghavidel"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-white hover:bg-red-50/20 text-[#003049] font-black rounded-xl border border-gray-200 shadow-[0_4px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] flex items-center gap-3 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer text-[18px]"
            >
              <span className="text-[#FF0000] flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current" xmlns="http://www.w3.org/2000/svg">
                  <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.518 0-9.388.507a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.87.508 9.388.508 9.388.508s7.518 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </span>
              <span>ورود به کانال یوتیوب</span>
            </a>
          </div>
        </div>

      </article>
    </div>
  );
}
