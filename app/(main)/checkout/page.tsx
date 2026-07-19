"use client";

import React, { useState, useEffect, useRef } from "react";
import { useApp } from "../../../context/AppContext";
import { CreditCard, Upload, CheckCircle2, ShieldCheck, HelpCircle, ShoppingCart, Phone, Send } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Checkout() {
  const { cart, user, removeFromCart, clearCart, openAuthModal, addPurchasedCourse } = useApp();
  const router = useRouter();

  const [paymentMethod, setPaymentMethod] = useState<"gateway" | "card">("gateway");
  
  // Card-to-card states
  const [receiptFile, setReceiptFile] = useState<File | null>(null);
  const [receiptName, setReceiptName] = useState("");
  const [referenceNumber, setReferenceNumber] = useState("");
  
  // Toast Notification states
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const showToast = (message: string) => {
    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }
    setToastMessage(message);
    toastTimeoutRef.current = setTimeout(() => {
      setToastMessage(null);
      toastTimeoutRef.current = null;
    }, 6000);
  };
  
  // Checkout flow states
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [checkoutStatus, setCheckoutStatus] = useState<"pending_admin" | "success" | null>(null);

  // Total calculation
  const totalAmount = cart.reduce((sum, item) => sum + item.price, 0);

  // Auto-login if not logged in
  useEffect(() => {
    if (!user && cart.length > 0) {
      openAuthModal();
    }
  }, [user, cart.length]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setReceiptFile(file);
      setReceiptName(file.name);
    }
  };

  const handleProcessPayment = () => {
    if (!user) {
      openAuthModal();
      return;
    }

    if (cart.length === 0) return;

    setIsProcessing(true);

    if (paymentMethod === "gateway") {
      // Mock Bank gateway flow
      setTimeout(() => {
        setIsProcessing(false);
        setIsSuccess(true);
        setCheckoutStatus("success");
        cart.forEach((course) => addPurchasedCourse(course.id));
        clearCart();
      }, 2000);
    } else {
      // Card to card validation
      if (!receiptFile) {
        showToast("تست: تصویر فیش واریزی آپلود نشده است! برای تکمیل خرید کارت‌به‌کارت، ابتدا باید عکس رسید واریزی خود را آپلود کنید. لطفاً روی کادر مشخص‌شده برای فیش ضربه زده و فایل رسید را انتخاب کنید.");
        setIsProcessing(false);
        return;
      }
      if (!referenceNumber.trim() || referenceNumber.length < 4) {
        showToast("تست: شماره پیگیری نامعتبر است! لطفاً شماره پیگیری یا شماره فیش بانکی خود (حداقل ۴ رقم) را در کادر مربوطه وارد نمایید تا پرداخت شما توسط ادمین قابل تأیید باشد.");
        setIsProcessing(false);
        return;
      }

      setTimeout(() => {
        setIsProcessing(false);
        setIsSuccess(true);
        setCheckoutStatus("pending_admin");
        cart.forEach((course) => addPurchasedCourse(course.id));
        clearCart();
      }, 2000);
    }
  };

  // Render Success State
  if (isSuccess) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-16 text-center flex flex-col items-center gap-8 animate-in fade-in zoom-in duration-300">
        <div className="w-20 h-20 rounded-full bg-primary-dark/5 flex items-center justify-center text-accent-gold border-2 border-accent-gold">
          <CheckCircle2 className="w-12 h-12" />
        </div>

        <div className="flex flex-col gap-4">
          <h1 className="text-3xl font-black text-text-heading">
            {checkoutStatus === "success" ? "پرداخت شما با موفقیت انجام شد" : "رسید شما با موفقیت ثبت گردید"}
          </h1>
          <p className="text-lg text-text-body font-semibold max-w-lg leading-relaxed">
            {checkoutStatus === "success"
              ? "مبلغ با موفقیت پرداخت گردید. لایسنس و دسترسی به دوره‌ها در پنل کاربری شما بلافاصله باز شده و پیامک تایید حاوی لینک ورود ارسال گردید."
              : "رسید پرداخت کارت‌به‌کارت شما ثبت و به ادمین ارسال شد. دسترسی موقت به دوره‌ها در پنل شما ثبت شده و پس از تایید نهایی سند واریزی فعال خواهد شد."}
          </p>
        </div>

        <div className="bg-white p-6 rounded-[16px] w-full flex flex-col gap-3 text-right">
          <h3 className="font-bold text-lg text-text-heading pb-2">خلاصه تراکنش</h3>
          <div className="flex justify-between text-base font-semibold text-text-body">
            <span>خریدار:</span>
            <span>{user?.name}</span>
          </div>
          <div className="flex justify-between text-base font-semibold text-text-body">
            <span>شماره موبایل:</span>
            <span>{user?.phone}</span>
          </div>
          <div className="flex justify-between text-base font-semibold text-text-body">
            <span>روش پرداخت:</span>
            <span>{paymentMethod === "gateway" ? "درگاه مستقیم بانکی" : "کارت به کارت (سند رسید)"}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
          <Link
            href="/dashboard"
            className="px-8 py-4 bg-accent-gold hover:bg-accent-gold-hover text-primary-dark text-lg font-bold rounded-[12px] transition-all duration-200"
          >
            ورود به داشبورد و تماشای دوره‌ها
          </Link>
          <Link
            href="/"
            className="px-8 py-4 bg-white text-primary-dark text-lg font-bold rounded-[12px] hover:bg-bg-surface transition-all duration-200"
          >
            بازگشت به صفحه اصلی
          </Link>
        </div>
      </div>
    );
  }

  // Render Empty State (PRD 5.1)
  if (cart.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20 text-center flex flex-col items-center justify-center gap-6">
        {/* Minimal very big icon, size 120px, light gray #E5E7EB */}
        <div className="w-[120px] h-[120px] flex items-center justify-center text-[#E5E7EB] shrink-0">
          <ShoppingCart className="w-[120px] h-[120px]" />
        </div>
        
        {/* Text 1, size 24px, jade green #0A3326 */}
        <h1 className="text-[24px] font-black text-primary-dark">
          سبد خرید شما خالی است.
        </h1>
        
        {/* Poem, size 18px, gray, italic */}
        <p className="text-[18px] text-text-muted leading-relaxed max-w-lg italic font-serif font-bold">
          « هر که دامن بر میان در مسلک تسلیم زد
          <br />
          سد راه همتش دنیا و مافیها نشد »
        </p>

        {/* Button Secondary, border jade green #0A3326, margin top 32px */}
        <Link
          href="/courses"
          className="mt-8 px-8 py-4 bg-transparent border-2 border-primary-dark hover:bg-primary-dark hover:text-white text-primary-dark text-lg font-bold rounded-[12px] transition-all duration-300"
        >
          بازگشت به آرشیو دوره‌ها
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-12 flex flex-col gap-8">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-xl px-4 animate-in fade-in slide-in-from-top-5 duration-300">
          <div className="bg-red-50 text-red-900 p-5 rounded-2xl text-right flex flex-col gap-2">
            <h4 className="font-bold text-lg text-red-950">توجه</h4>
            <p className="text-base font-semibold leading-relaxed">{toastMessage}</p>
          </div>
        </div>
      )}

      {/* Title */}
      <div className="text-right flex flex-col gap-2">
        <h1 className="text-[32px] leading-[48px] font-black text-text-heading">سبد خرید و تکمیل ثبت‌نام</h1>
        <p className="text-sm font-semibold text-text-muted">مراحل نهایی فعال‌سازی دوره‌های آموزشی</p>
      </div>

      {/* Support Message Banner at the Top */}
      <div className="bg-[#FAF7EC] rounded-[16px] p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-right animate-in fade-in duration-300">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-accent-gold/10 flex items-center justify-center text-accent-gold shrink-0">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="font-bold text-lg text-text-heading">نیاز به راهنمایی در پرداخت دارید؟</h3>
            <p className="text-sm text-text-body font-semibold">
              با شماره پشتیبانی <a href="tel:09120000000" className="font-black text-primary-dark select-all hover:underline decoration-accent-gold">۰۹۱۲۰۰۰۰۰۰۰</a> تماس بگیرید یا در تلگرام به ادمین پیام دهید.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto self-stretch md:self-center">
          <a
            href="tel:09120000000"
            className="flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 bg-white text-primary-dark rounded-xl text-sm font-bold hover:bg-bg-surface transition-all duration-200"
          >
            <Phone className="w-4 h-4 text-accent-gold" />
            تماس با پشتیبانی
          </a>
          <a
            href="https://t.me"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 bg-white text-primary-dark rounded-xl text-sm font-bold hover:bg-bg-surface transition-all duration-200"
          >
            <Send className="w-4 h-4 text-accent-gold rotate-[-45deg]" />
            ارسال پیام در تلگرام
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Invoice Summary */}
        <div className="lg:col-span-5 lg:order-last bg-white rounded-[16px] p-6 flex flex-col gap-6 text-right">
          <h2 className="font-bold text-xl text-text-heading pb-3">فاکتور پرداخت</h2>
          
          {/* Cart items */}
          <div className="flex flex-col gap-4">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between items-start gap-4 text-base pb-4">
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 font-bold hover:underline text-sm shrink-0"
                >
                  حذف
                </button>
                <div className="flex-1 text-right">
                  <span className="font-bold text-text-heading block">{item.title}</span>
                  <span className="text-xs text-text-muted block font-semibold">مدرس: {item.lecturer}</span>
                </div>
                <span className="font-black text-accent-gold text-base shrink-0">
                  {item.price.toLocaleString("fa-IR")} تومان
                </span>
              </div>
            ))}
          </div>

          {/* Sum Price (Absolutely NO coupon code field!) */}
          <div className="flex justify-between items-center text-lg font-black text-text-heading pt-2">
            <span>مجموع مبلغ سبد خرید:</span>
            <span className="text-2xl text-accent-gold">{totalAmount.toLocaleString("fa-IR")} تومان</span>
          </div>

          {/* Trust Seal */}
          <div className="flex items-center gap-3 bg-bg-surface p-3 rounded-xl text-right">
            <ShieldCheck className="w-6 h-6 text-primary-dark shrink-0" />
            <span className="text-xs font-semibold text-text-body leading-relaxed">
              پرداخت شما در بستر امن و با ضمانت بازگشت وجه در صورت عدم رضایت تا ۳۰ روز انجام می‌شود.
            </span>
          </div>

          {/* Green complete button (Jade green #0A3326) */}
          <button
            onClick={handleProcessPayment}
            disabled={isProcessing}
            className="w-full py-4 bg-primary-dark hover:bg-primary-dark/95 text-white font-bold text-lg rounded-[12px] transition-all duration-200 flex items-center justify-center gap-3"
          >
            {isProcessing ? "در حال ارتباط با سرور پرداخت..." : `تکمیل خرید و پرداخت نهایی`}
          </button>
        </div>

        {/* Right Column: User details & Payment Method selection */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-right">
          {/* User Details */}
          <div className="bg-white rounded-[16px] p-6 flex flex-col gap-4">
            <h2 className="font-bold text-xl text-text-heading pb-3">اطلاعات خریدار</h2>
            
            {user ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <span className="text-xs font-bold text-text-muted">نام و نام خانوادگی</span>
                  <input
                    type="text"
                    disabled
                    value={user.name}
                    className="h-12 px-4 rounded-xl bg-bg-surface text-text-body/60 font-bold"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-xs font-bold text-text-muted">شماره موبایل (قفل شده)</span>
                  <input
                    type="text"
                    disabled
                    value={user.phone}
                    className="h-12 px-4 rounded-xl bg-bg-surface text-text-body/60 font-bold text-center"
                  />
                </div>
                <div className="flex flex-col gap-1.5 md:col-span-2">
                  <span className="text-xs font-bold text-text-muted">آدرس ایمیل (قفل شده)</span>
                  <input
                    type="text"
                    disabled
                    value={user.email}
                    className="h-12 px-4 rounded-xl bg-bg-surface text-text-body/60 font-bold text-center"
                  />
                </div>
              </div>
            ) : (
              <div className="py-6 text-center flex flex-col items-center gap-4">
                <p className="text-base font-bold text-text-heading">برای تکمیل ثبت‌نام و فعال‌سازی، ابتدا باید وارد حساب کاربری خود شوید.</p>
                <button
                  onClick={openAuthModal}
                  className="px-6 py-3 bg-accent-gold text-primary-dark font-bold rounded-xl hover:bg-accent-gold-hover transition-all duration-200"
                >
                  ورود یا ثبت نام سریع
                </button>
              </div>
            )}
          </div>

          {/* Payment Method Selector */}
          <div className="bg-white rounded-[16px] p-6 flex flex-col gap-6">
            <h2 className="font-bold text-xl text-text-heading pb-3">انتخاب روش پرداخت</h2>
            
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setPaymentMethod("gateway")}
                className={`p-5 rounded-[12px] text-right flex flex-col gap-2 transition-all duration-200 ${ paymentMethod === "gateway" ? "bg-accent-gold/10 font-black" : "bg-bg-surface hover:bg-bg-surface/80" }`}
              >
                <span className="font-bold text-lg text-text-heading">درگاه پرداخت بانکی</span>
                <span className="text-xs text-text-muted font-medium">اتصال به شتاب با کلیه کارت‌های عضو شتاب</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("card")}
                className={`p-5 rounded-[12px] text-right flex flex-col gap-2 transition-all duration-200 ${ paymentMethod === "card" ? "bg-accent-gold/10 font-black" : "bg-bg-surface hover:bg-bg-surface/80" }`}
              >
                <span className="font-bold text-lg text-text-heading">کارت به کارت آفلاین</span>
                <span className="text-xs text-text-muted font-medium">واریز مستقیم و بارگذاری فیش رسید خرید</span>
              </button>
            </div>

            {/* Render subform based on payment method */}
            {paymentMethod === "card" && (
              <div className="p-5 rounded-[12px] bg-bg-surface flex flex-col gap-5 text-right animate-in fade-in duration-200">
                <div className="flex flex-col gap-2">
                  <span className="font-bold text-base text-text-heading">اطلاعات حساب واریزی:</span>
                  <div className="p-4 bg-white rounded-xl flex flex-col gap-2">
                    <div className="flex justify-between text-base font-semibold">
                      <span className="text-text-muted">شماره کارت:</span>
                      <span className="font-bold text-text-heading select-all tracking-widest">۶۰۳۷ ۹۹۷۹ ۱۲۳۴ ۵۶۷۸</span>
                    </div>
                    <div className="flex justify-between text-base font-semibold">
                      <span className="text-text-muted">بانک:</span>
                      <span className="font-bold text-text-heading">بانک ملی ایران</span>
                    </div>
                    <div className="flex justify-between text-base font-semibold">
                      <span className="text-text-muted">صاحب حساب:</span>
                      <span className="font-bold text-text-heading">سعید قویدل</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="receipt-upload" className="font-bold text-base text-text-heading">بارگذاری تصویر فیش واریزی (عکس یا PDF)</label>
                  <div className="relative border border-dashed border-primary-dark/10 hover:border-accent-gold rounded-xl bg-white p-6 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all duration-200">
                    <input
                      id="receipt-upload"
                      type="file"
                      accept="image/*,application/pdf"
                      onChange={handleFileUpload}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    <Upload className="w-8 h-8 text-accent-gold" />
                    <span className="text-sm font-semibold text-text-body">
                      {receiptName ? `فایل انتخاب شده: ${receiptName}` : "لمس برای انتخاب و آپلود فیش"}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="ref-num" className="font-bold text-base text-text-heading">شماره پیگیری تراکنش (ارجاع فیش)</label>
                  <input
                    id="ref-num"
                    type="text"
                    placeholder="مثال: ۱۲۳۴۵۶"
                    value={referenceNumber}
                    onChange={(e) => setReferenceNumber(e.target.value)}
                    className="h-12 px-4 rounded-[8px] bg-white text-text-heading text-center font-bold text-lg focus:border-primary-dark focus:ring-4 focus:ring-primary-dark/10 focus:outline-none transition-all duration-200"
                  />
                </div>

                {/* Local error display removed, using top toast */}
              </div>
            )}
          </div>

          {/* Support info moved to top */}
        </div>
      </div>
    </div>
  );
}
