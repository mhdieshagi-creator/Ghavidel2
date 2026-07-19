"use client";

import React from "react";
import Link from "next/link";
import { 
  Camera, 
  Video, 
  Send, 
  Tv, 
  Phone, 
  UserCheck, 
  ShieldCheck, 
  HelpCircle,
  Compass
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-bg-surface/90 mt-auto">
      {/* Poetry Banner Section */}
      <div className="bg-[#F8F9FA] py-12 text-center px-4 border-t border-b border-gray-150">
        <div className="max-w-4xl mx-auto flex flex-col gap-2">
          <p className="font-nastaliq text-[28px] md:text-[34px] text-[#003049] leading-loose">
            هر که دامن بر میان در مسلک تسلیم زد
            <br />
            سد راه همتش دنیا و مافیها نشد
          </p>
          <span className="text-xs text-gray-400 block mt-2 font-bold">— مولانا، دیوان شمس</span>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Column 1: Social Media Channels */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-accent-gold/10 flex items-center justify-center text-accent-gold">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-xl text-white">همراهی با ما در فضای مجازی</h3>
          </div>
          <p className="text-sm text-bg-surface/70 leading-relaxed">
            آموزه‌ها، شرح غزلیات و نکات روزانه خودشناسی را در کانال‌ها و صفحات رسمی ما دنبال کنید:
          </p>
          <ul className="flex flex-col gap-3 text-base">
            <li>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-3 hover:text-accent-gold transition-colors duration-200"
              >
                <Camera className="w-5 h-5 text-accent-gold" />
                <span>صفحه اینستاگرام رسمی</span>
              </a>
            </li>
            <li>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-3 hover:text-accent-gold transition-colors duration-200"
              >
                <Camera className="w-5 h-5 text-accent-gold/70" />
                <span>صفحه پشتیبان اینستاگرام</span>
              </a>
            </li>
            <li>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-3 hover:text-accent-gold transition-colors duration-200"
              >
                <Video className="w-5 h-5 text-accent-gold" />
                <span>کانال رسمی یوتیوب</span>
              </a>
            </li>
            <li>
              <a 
                href="https://t.me" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-3 hover:text-accent-gold transition-colors duration-200"
              >
                <Send className="w-5 h-5 text-accent-gold" />
                <span>کانال اصلی تلگرام (آموزه‌ها)</span>
              </a>
            </li>
            <li>
              <a 
                href="https://t.me" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-3 hover:text-accent-gold transition-colors duration-200"
              >
                <Send className="w-5 h-5 text-accent-gold/70" />
                <span>کانال تلگرام شرح و معرفی دوره‌ها</span>
              </a>
            </li>
            <li>
              <a 
                href="https://aparat.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-3 hover:text-accent-gold transition-colors duration-200"
              >
                <Tv className="w-5 h-5 text-accent-gold" />
                <span>صفحه رسمی آپارات</span>
              </a>
            </li>
          </ul>
        </div>

        {/* Column 2: Quick Links */}
        <div className="flex flex-col gap-6 md:pr-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-accent-gold/10 flex items-center justify-center text-accent-gold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-xl text-white">دسترسی سریع</h3>
          </div>
          <p className="text-sm text-bg-surface/70">
            لینک‌های دسترسی آسان به صفحات پلتفرم آموزشی:
          </p>
          <ul className="flex flex-col gap-4 text-base font-medium">
            <li>
              <Link href="/" className="hover:text-accent-gold transition-colors duration-200">
                صفحه اصلی
              </Link>
            </li>
            <li>
              <Link href="/courses" className="hover:text-accent-gold transition-colors duration-200">
                آرشیو دوره‌های آموزشی
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-accent-gold transition-colors duration-200">
                درباره سعید قویدل
              </Link>
            </li>
            <li>
              <Link href="/dashboard" className="hover:text-accent-gold transition-colors duration-200">
                پنل کاربری و داشبورد دانشجو
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Support */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-accent-gold/10 flex items-center justify-center text-accent-gold">
              <HelpCircle className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-xl text-white">پشتیبانی و راهنمایی</h3>
          </div>
          <p className="text-sm text-bg-surface/70">
            در صورت بروز هرگونه مشکل یا ابهام در ثبت‌نام، پرداخت و ورود به جلسات با ما در ارتباط باشید:
          </p>
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/10">
              <Phone className="w-6 h-6 text-accent-gold" />
              <div>
                <span className="text-xs text-bg-surface/55 block">پشتیبانی تلفنی مستقیم</span>
                <span className="text-lg font-bold text-white block select-all tracking-wider">۰۹۱۲۰۰۰۰۰۰۰</span>
              </div>
            </div>
            
            <a 
              href="https://t.me" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/10 hover:bg-white/10 transition-all duration-200"
            >
              <UserCheck className="w-6 h-6 text-accent-gold" />
              <div>
                <span className="text-xs text-bg-surface/55 block">ارتباط با ادمین در تلگرام</span>
                <span className="text-base font-bold text-white block">پشتیبانی آنلاین تلگرام</span>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Footer Section */}
      <div className="bg-black/20">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-sm text-bg-surface/60 text-center md:text-right">
            <span>© تمامی حقوق مادی و معنوی این پلتفرم متعلق به مجموعه آموزشی استاد سعید قویدل می‌باشد.</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-lg border border-white/10">
              <ShieldCheck className="w-5 h-5 text-accent-gold" />
              <span className="text-xs font-bold text-white">نماد اعتماد الکترونیکی</span>
            </div>
            <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-lg border border-white/10">
              <ShieldCheck className="w-5 h-5 text-accent-gold" />
              <span className="text-xs font-bold text-white">نشان ملی ساماندهی</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
