"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "../context/AppContext";
import { Compass, ShoppingBag, User, Menu, X } from "lucide-react";

export default function Header() {
  const pathname = usePathname();
  const { user, cart, openAuthModal } = useApp();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isCheckoutPage = pathname === "/checkout";

  // If we are on checkout page, PRD requires a minimal "Secure Header" with a "Back" button
  if (isCheckoutPage) {
    return (
      <header className="sticky top-0 z-40 w-full bg-white -[0_2px_8px_rgba(0,0,0,0.03)]">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-dark/5 flex items-center justify-center text-primary-dark">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <span className="font-bold text-xl text-primary-dark block tracking-wide">سعید قویدل</span>
              <span className="text-xs text-accent-gold font-medium block">دوره‌های بیداری امن</span>
            </div>
          </div>
          <Link
            href="/"
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-primary-dark font-medium transition-all duration-200"
          >
            <span>بازگشت به صفحه اصلی</span>
          </Link>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-40 w-full bg-white -[0_2px_8px_rgba(0,0,0,0.03)] flex flex-col">
      {/* 2. Dynamic Live Banner */}
      {!isCheckoutPage && (
        <div className="w-full bg-primary-dark py-3.5 text-white">
          <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-right">
              <div className="relative flex h-3 w-3 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-orange opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-accent-orange"></span>
              </div>
              <span className="text-sm sm:text-base font-bold text-white leading-relaxed">
                نشست زنده بعدی: سه‌شنبه ساعت ۲۱:۰۰ - موضوع: رهایی از منِ ذهنی
              </span>
            </div>

            {user ? (
              <Link
                href="/live-room/awakening"
                className="px-4 py-1.5 bg-white text-primary-dark hover:bg-bg-surface font-bold text-sm rounded-lg transition-all duration-200"
              >
                رزرو صندلی و ورود
              </Link>
            ) : (
              <button
                onClick={openAuthModal}
                className="px-4 py-1.5 bg-white text-primary-dark hover:bg-bg-surface font-bold text-sm rounded-lg transition-all duration-200"
              >
                رزرو صندلی و ورود
              </button>
            )}
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between w-full">
        {/* Navigation Links and Logo */}
        <div className="flex items-center gap-12">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-full bg-primary-dark flex items-center justify-center text-accent-gold group-hover:scale-105 transition-all duration-300">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <span className="font-bold text-2xl text-text-heading block tracking-wide">سعید قویدل</span>
              <span className="text-xs text-accent-gold font-medium block -mt-1">آموزه‌های خودشناسی و مولانا</span>
            </div>
          </Link>

          {/* Navigation Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className={`font-bold text-lg transition-all duration-200 py-1 ${ pathname === "/" ? "text-primary-dark font-black scale-105" : "text-text-body/70 hover:text-primary-dark" }`}
            >
              صفحه اصلی
            </Link>
            <Link
              href="/courses"
              className={`font-bold text-lg transition-all duration-200 py-1 ${ pathname.startsWith("/courses") ? "text-primary-dark font-black scale-105" : "text-text-body/70 hover:text-primary-dark" }`}
            >
              آرشیو دوره‌ها
            </Link>
            <Link
              href="/about"
              className={`font-bold text-lg transition-all duration-200 py-1 ${ pathname === "/about" ? "text-primary-dark font-black scale-105" : "text-text-body/70 hover:text-primary-dark" }`}
            >
              درباره سعید قویدل
            </Link>
          </nav>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-4">
          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <>
                {/* Cart Button */}
                <Link
                  href="/checkout"
                  className="relative w-12 h-12 rounded-xl bg-primary-dark/5 flex items-center justify-center text-primary-dark hover:bg-primary-dark/10 hover:scale-105 transition-all duration-200"
                  aria-label="سبد خرید"
                >
                  <ShoppingBag className="w-6 h-6" />
                  {cart.length > 0 && (
                    <span className="absolute -top-1.5 -left-1.5 w-6 h-6 rounded-full bg-accent-gold text-primary-dark font-bold text-sm flex items-center justify-center border-2 border-white animate-pulse">
                      {cart.length}
                    </span>
                  )}
                </Link>

                {/* Dashboard Button */}
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary-dark text-white font-semibold hover:bg-primary-dark/90 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <User className="w-5 h-5 text-accent-gold" />
                  <span>پنل کاربری</span>
                </Link>
              </>
            ) : (
              /* Login CTA */
              <button
                onClick={openAuthModal}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-accent-gold text-primary-dark font-bold text-lg -[0_4px_12px_rgba(0,0,0,0.05)] hover:bg-accent-gold-hover -[0_12px_24px_rgba(0,0,0,0.08)] hover:-translate-y-[2px] transition-all duration-300"
              >
                <User className="w-5 h-5" />
                <span>ورود / ثبت‌نام</span>
              </button>
            )}
          </div>

          {/* Mobile Actions: Cart (if logged in) & Hamburger menu button */}
          <div className="flex md:hidden items-center gap-3">
            {user && (
              <Link
                href="/checkout"
                className="relative w-11 h-11 rounded-xl bg-primary-dark/5 flex items-center justify-center text-primary-dark hover:bg-primary-dark/10"
                aria-label="سبد خرید"
              >
                <ShoppingBag className="w-5 h-5" />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -left-1 w-5 h-5 rounded-full bg-accent-gold text-primary-dark font-bold text-xs flex items-center justify-center border border-white">
                    {cart.length}
                  </span>
                )}
              </Link>
            )}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-11 h-11 rounded-xl bg-primary-dark/5 flex items-center justify-center text-primary-dark hover:bg-primary-dark/10 hover:scale-105 transition-all duration-200"
              aria-label="منوی اصلی"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer / Dropdown Panel */}
      {isMobileMenuOpen && (
        <div className="md:hidden w-full bg-white absolute top-20 right-0 left-0 p-6 flex flex-col gap-6 text-right animate-in slide-in-from-top duration-250 z-50">
          <nav className="flex flex-col gap-4">
            <Link
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`font-bold text-lg py-2 px-3 rounded-lg ${ pathname === "/" ? "text-primary-dark bg-bg-surface font-black" : "text-text-body/75 hover:bg-bg-surface/50" }`}
            >
              صفحه اصلی
            </Link>
            <Link
              href="/courses"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`font-bold text-lg py-2 px-3 rounded-lg ${ pathname.startsWith("/courses") ? "text-primary-dark bg-bg-surface font-black" : "text-text-body/75 hover:bg-bg-surface/50" }`}
            >
              آرشیو دوره‌ها
            </Link>
            <Link
              href="/about"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`font-bold text-lg py-2 px-3 rounded-lg ${ pathname === "/about" ? "text-primary-dark bg-bg-surface font-black" : "text-text-body/75 hover:bg-bg-surface/50" }`}
            >
              درباره سعید قویدل
            </Link>
          </nav>

          {/* Spacer instead of Divider */}
          <div className="h-2 w-full"></div>

          {/* Support Phone & CTA Area inside Hamburger */}
          <div className="flex flex-col gap-4">
            {/* Phone Support */}
            <div className="flex items-center justify-between p-3.5 bg-bg-surface rounded-xl">
              <span className="text-sm font-bold text-text-muted">شماره پشتیبانی:</span>
              <a href="tel:09120000000" className="text-base font-black text-primary-dark select-all tracking-wider hover:underline">
                ۰۹۱۲۰۰۰۰۰۰۰
              </a>
            </div>

            {/* CTA Button */}
            {user ? (
              <Link
                href="/dashboard"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full py-3.5 bg-primary-dark text-white font-bold text-base rounded-xl hover:bg-primary-dark/95 flex items-center justify-center gap-2"
              >
                <User className="w-5 h-5 text-accent-gold" />
                <span>ورود به پنل کاربری</span>
              </Link>
            ) : (
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  openAuthModal();
                }}
                className="w-full py-3.5 bg-accent-gold text-primary-dark font-black text-base rounded-xl hover:bg-accent-gold-hover flex items-center justify-center gap-2"
              >
                <User className="w-5 h-5" />
                <span>ورود / ثبت‌نام در سایت</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
