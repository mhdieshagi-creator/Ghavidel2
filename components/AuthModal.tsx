"use client";

import React, { useState, useRef, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { X, Mail, Phone, Globe, ShieldAlert, ArrowRight } from "lucide-react";

export default function AuthModal() {
  const { 
    isAuthModalOpen, 
    closeAuthModal, 
    authModalStep, 
    tempAuthType, 
    tempAuthValue, 
    startAuth, 
    verifyOtp, 
    registerUser,
    activeDevices
  } = useApp();

  const [loginMethod, setLoginMethod] = useState<"phone" | "email">("phone");
  const [inputValue, setInputValue] = useState("");
  const [inputError, setInputError] = useState("");
  const [shouldShake, setShouldShake] = useState(false);
  
  // Device limit states (PRD 5.3)
  const [showDeviceLimitAlert, setShowDeviceLimitAlert] = useState(false);

  // OTP input states
  const [otp, setOtp] = useState<string[]>(Array(6).fill(""));
  const [otpError, setOtpError] = useState("");
  const otpInputsRef = useRef<(HTMLInputElement | null)[]>([]);

  // Registration states
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regError, setRegError] = useState("");

  // Clear inputs when modal state changes
  useEffect(() => {
    if (!isAuthModalOpen) {
      setInputValue("");
      setInputError("");
      setOtp(Array(6).fill(""));
      setOtpError("");
      setRegName("");
      setRegEmail("");
      setRegPhone("");
      setRegError("");
      setShowDeviceLimitAlert(false);
    }
  }, [isAuthModalOpen]);

  // Focus first OTP input when reaching OTP step
  useEffect(() => {
    if (authModalStep === "otp" && otpInputsRef.current[0]) {
      setTimeout(() => otpInputsRef.current[0]?.focus(), 100);
    }
  }, [authModalStep]);

  if (!isAuthModalOpen) return null;

  // Handle initial input submission (email or phone)
  const handleInputSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInputError("");
    setShouldShake(false);

    if (!inputValue.trim()) {
      triggerError("لطفاً این فیلد را خالی نگذارید.");
      return;
    }

    if (loginMethod === "phone") {
      // Validate Persian mobile number (11 digits, starts with 09)
      const phoneRegex = /^09\d{9}$/;
      if (inputValue.length < 11 || !phoneRegex.test(inputValue)) {
        triggerError("شماره موبایل وارد شده معتبر نیست. (مثال: 09120000000)");
        return;
      }
    } else {
      // Validate email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(inputValue)) {
        triggerError("لطفاً یک ایمیل معتبر وارد کنید.");
        return;
      }
    }

    startAuth(loginMethod, inputValue);
  };

  const triggerError = (msg: string) => {
    setInputError(msg);
    setShouldShake(true);
    // Reset shake after animation completes (500ms) so it can shake again
    setTimeout(() => setShouldShake(false), 500);
  };

  // Handle OTP digit changes
  const handleOtpChange = (index: number, val: string) => {
    const cleanVal = val.replace(/[^0-9]/g, "");
    if (!cleanVal) {
      const newOtp = [...otp];
      newOtp[index] = "";
      setOtp(newOtp);
      return;
    }

    const digit = cleanVal[cleanVal.length - 1]; // get last character
    const newOtp = [...otp];
    newOtp[index] = digit;
    setOtp(newOtp);

    // Auto-advance to next input
    if (index < 5 && digit) {
      otpInputsRef.current[index + 1]?.focus();
    }

    // Auto-submit code when all 6 digits are entered
    const currentCode = newOtp.join("");
    if (currentCode.length === 6) {
      handleOtpVerify(currentCode);
    }
  };

  // Handle backspace navigation in OTP
  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const newOtp = [...otp];
      newOtp[index - 1] = "";
      setOtp(newOtp);
      otpInputsRef.current[index - 1]?.focus();
    }
  };

  // Trigger verification
  const handleOtpVerify = (code: string) => {
    setOtpError("");
    
    // Check if the user is logging in with a mock test value that simulates device limit
    // E.g., if phone is "09120000000", we simulate that device limit is exceeded!
    if (tempAuthType === "phone" && tempAuthValue === "09120000000") {
      setShowDeviceLimitAlert(true);
      return;
    }

    const needsRegistration = verifyOtp(code);
    if (!needsRegistration) {
      // Logged in
    }
  };

  // Proceed login after warning
  const confirmDeviceLimitLogin = () => {
    setShowDeviceLimitAlert(false);
    verifyOtp("123456"); // Log in user bypass
  };

  // Handle registration form submit
  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegError("");

    if (!regName.trim()) {
      setRegError("لطفاً نام و نام خانوادگی را وارد کنید.");
      return;
    }

    if (tempAuthType === "phone") {
      if (!regEmail.trim()) {
        setRegError("وارد کردن ایمیل برای تکمیل حساب الزامی است.");
        return;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(regEmail)) {
        setRegError("لطفاً یک ایمیل معتبر وارد کنید.");
        return;
      }
    } else if (tempAuthType === "email") {
      if (!regPhone.trim()) {
        setRegError("وارد کردن شماره موبایل برای تکمیل حساب الزامی است.");
        return;
      }
      const phoneRegex = /^09\d{9}$/;
      if (!phoneRegex.test(regPhone)) {
        setRegError("لطفاً یک شماره موبایل معتبر وارد کنید (مانند ۰۹۱۲۰۰۰۰۰۰۰).");
        return;
      }
    }

    registerUser(regName, regEmail, regPhone);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary-dark/40 backdrop-blur-sm p-4">
      {/* 5.3 Device Limit Alert Modal (renders on top of or instead of main modal body) */}
      {showDeviceLimitAlert ? (
        <div className="w-full max-w-md bg-white rounded-[16px] -[0_15px_50px_rgba(0,0,0,0.1)] p-8 text-right flex flex-col gap-6 animate-in fade-in zoom-in duration-200">
          <div className="w-12 h-12 rounded-full bg-accent-orange/10 flex items-center justify-center text-accent-orange self-center">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div className="text-center flex flex-col gap-2">
            <h3 className="font-bold text-xl text-text-heading">ورود به دستگاه جدید</h3>
            <p className="text-base text-text-body font-medium leading-relaxed mt-2">
              شما روی ۲ دستگاه دیگر فعال هستید. برای ورود از این دستگاه، ارتباط دستگاه‌های قبلی شما با سامانه قطع خواهد شد. آیا ادامه می‌دهید؟
            </p>
          </div>

          <div className="flex flex-col gap-3 mt-2">
            <button
              onClick={confirmDeviceLimitLogin}
              className="w-full h-14 rounded-xl bg-accent-gold text-primary-dark font-bold text-base hover:bg-accent-gold-hover hover:-translate-y-[2px] transition-all duration-300"
            >
              بله، وارد سیستم شو
            </button>
            <button
              onClick={() => { setShowDeviceLimitAlert(false); closeAuthModal(); }}
              className="w-full h-12 bg-transparent text-text-muted font-bold text-base hover:text-text-heading transition-colors"
            >
              انصراف
            </button>
          </div>
        </div>
      ) : (
        /* Standard Auth Modal Card */
        <div className="w-full max-w-xl bg-white rounded-[16px] -[0_15px_50px_rgba(0,0,0,0.1)] overflow-hidden">
          {/* Modal Header */}
          <div className="px-8 py-6 flex items-center justify-between bg-bg-surface">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary-dark/5 flex items-center justify-center text-primary-dark">
                <Mail className="w-5 h-5 text-accent-gold" />
              </div>
              <h2 className="text-xl font-bold text-text-heading">
                {authModalStep === "input" && "ورود یا ثبت‌نام در پلتفرم"}
                {authModalStep === "otp" && "تایید شماره / ایمیل"}
                {authModalStep === "register" && "تکمیل اطلاعات حساب کاربری"}
              </h2>
            </div>
            <button 
              onClick={closeAuthModal}
              className="w-10 h-10 rounded-full bg-white border border-bg-surface flex items-center justify-center text-text-muted hover:text-text-heading hover:bg-bg-surface transition-all duration-200"
              aria-label="بستن"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-8">
            {/* STEP 1: Method selection & Input */}
            {authModalStep === "input" && (
              <div className="flex flex-col gap-6">
                {/* Tab Selector */}
                <div className="grid grid-cols-2 gap-2 bg-bg-surface p-1.5 rounded-xl">
                  <button
                    type="button"
                    onClick={() => { setLoginMethod("phone"); setInputValue(""); setInputError(""); }}
                    className={`py-3.5 rounded-lg text-lg font-bold transition-all duration-200 ${ loginMethod === "phone" ? "bg-white text-primary-dark " : "text-text-body/60 hover:text-primary-dark" }`}
                  >
                    <div className="flex items-center justify-center gap-2">
                      <Phone className="w-5 h-5" />
                      <span>شماره موبایل</span>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => { setLoginMethod("email"); setInputValue(""); setInputError(""); }}
                    className={`py-3.5 rounded-lg text-lg font-bold transition-all duration-200 ${ loginMethod === "email" ? "bg-white text-primary-dark " : "text-text-body/60 hover:text-primary-dark" }`}
                  >
                    <div className="flex items-center justify-center gap-2">
                      <Mail className="w-5 h-5" />
                      <span>آدرس ایمیل</span>
                    </div>
                  </button>
                </div>

                {/* Form Input */}
                <form onSubmit={handleInputSubmit} className="flex flex-col gap-5">
                  <div className={`flex flex-col gap-2 ${shouldShake ? "animate-shake" : ""}`}>
                    <label htmlFor="auth-input" className="font-bold text-base text-text-heading pr-1">
                      {loginMethod === "phone" ? "شماره تلفن همراه خود را وارد کنید" : "آدرس ایمیل خود را وارد کنید"}
                    </label>
                    <input
                      id="auth-input"
                      type={loginMethod === "phone" ? "tel" : "email"}
                      dir="ltr"
                      maxLength={loginMethod === "phone" ? 11 : 120}
                      inputMode={loginMethod === "phone" ? "numeric" : "email"}
                      placeholder={loginMethod === "phone" ? "مثلاً ۰۹۱۲۰۰۰۰۰۰۰" : "مثلاً name@domain.com"}
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      className={`w-full h-14 px-5 rounded-[8px] bg-bg-surface text-text-heading font-bold text-xl tracking-wider focus:outline-none transition-all duration-200 text-center border ${ inputError ? "border-status-error focus:border-status-error focus:ring-1 focus:ring-status-error" : "border-transparent focus:border-primary-dark focus:ring-4 focus:ring-primary-dark/10" }`}
                    />
                    {inputError && (
                      <div className="flex items-center gap-1.5 text-status-error font-semibold text-sm mt-1 justify-end">
                        <span>{inputError}</span>
                        <ShieldAlert className="w-4 h-4 shrink-0" />
                      </div>
                    )}
                  </div>

                  {/* Submit button with soft  */}
                  <button
                    type="submit"
                    className="w-full h-14 rounded-xl bg-accent-gold text-primary-dark font-bold text-lg -[0_4px_12px_rgba(0,0,0,0.05)] hover:bg-accent-gold-hover -[0_12px_24px_rgba(0,0,0,0.08)] hover:-translate-y-[2px] transition-all duration-300 border border-accent-gold/25"
                  >
                    ارسال کد تایید ۶ رقمی
                  </button>
                </form>

                {/* Separator */}
                <div className="flex items-center justify-center py-4">
                  <span className="text-sm font-bold text-text-muted">یا ورود سریع</span>
                </div>

                {/* Google CTA */}
                <button
                  onClick={() => startAuth("google", "ali.mohammadi@gmail.com")}
                  className="w-full h-14 rounded-xl bg-white text-primary-dark hover:bg-bg-surface font-bold text-lg flex items-center justify-center gap-3 hover:-translate-y-[2px] transition-all duration-300"
                >
                  <Globe className="w-5 h-5 text-red-500" />
                  <span>ورود آسان با حساب گوگل (Google)</span>
                </button>

                <p className="text-center text-sm text-text-muted leading-relaxed">
                  ورود به پلتفرم به معنای پذیرش قوانین حریم خصوصی و شرایط عضویت است. 
                  <br />
                  شماره تستی آماده جهت شبیه‌سازی قفل دستگاه: <span className="font-bold text-primary-dark select-all">09120000000</span>
                </p>
              </div>
            )}

            {/* STEP 2: OTP Verification */}
            {authModalStep === "otp" && (
              <div className="flex flex-col gap-6 text-center">
                <p className="text-lg font-medium text-text-body">
                  کد تایید ۶ رقمی به{" "}
                  <span className="font-bold text-text-heading select-all dir-ltr inline-block">
                    {tempAuthValue}
                  </span>{" "}
                  ارسال شد.
                </p>

                {/* OTP Digits input */}
                <div className="flex items-center justify-center gap-3 dir-ltr">
                  {otp.map((digit, idx) => (
                    <input
                      key={idx}
                      type="text"
                      maxLength={1}
                      inputMode="numeric"
                      value={digit}
                      ref={(el) => { otpInputsRef.current[idx] = el; }}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                      className="w-12 h-16 rounded-[8px] bg-bg-surface text-text-heading text-2xl font-bold text-center focus:border-primary-dark focus:ring-4 focus:ring-primary-dark/10 focus:outline-none transition-all duration-150"
                    />
                  ))}
                </div>

                {otpError && (
                  <span className="text-status-error font-semibold text-base">{otpError}</span>
                )}

                <p className="text-base text-text-muted">
                  کد را وارد کنید تا سیستم به صورت خودکار آن را اعتبارسنجی کند.
                </p>

                <button
                  onClick={() => { setOtp(Array(6).fill("")); setOtpError(""); }}
                  className="text-accent-gold font-bold text-base hover:underline"
                >
                  پاک کردن تمام خانه‌ها
                </button>
              </div>
            )}

            {/* STEP 3: Register Form */}
            {authModalStep === "register" && (
              <form onSubmit={handleRegisterSubmit} className="flex flex-col gap-6">
                {/* Security Banner: Lock Notice */}
                <div className="p-4 rounded-[16px] bg-amber-50 text-amber-950 flex gap-3 text-base leading-relaxed">
                  <ShieldAlert className="w-6 h-6 text-amber-800 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-text-heading">قانون قفل امنیتی هویت</h4>
                    <p className="text-amber-900/90 font-medium">
                      به منظور حفظ امنیت حساب‌ها و جلوگیری از اشتراک‌گذاری غیرمجاز، شماره تلفن همراه و آدرس ایمیل ثبت‌شده قفل شده و به هیچ عنوان بعداً قابل تغییر نخواهند بود.
                    </p>
                  </div>
                </div>

              <div className="flex flex-col gap-4">
                {/* Full name field */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="reg-name" className="font-bold text-base text-text-heading pr-1">
                    نام و نام خانوادگی
                  </label>
                  <input
                    id="reg-name"
                    type="text"
                    required
                    placeholder="مثال: رضا محمدی"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    className="w-full h-14 px-4 rounded-[8px] bg-bg-surface text-text-heading font-bold text-lg focus:border-primary-dark focus:ring-4 focus:ring-primary-dark/10 focus:outline-none transition-all duration-200"
                  />
                </div>

                {/* Email field */}
                {tempAuthType === "phone" && (
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="reg-email" className="font-bold text-base text-text-heading pr-1">
                      آدرس ایمیل
                    </label>
                    <input
                      id="reg-email"
                      type="email"
                      required
                      placeholder="مثال: name@domain.com"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      className="w-full h-14 px-4 rounded-[8px] bg-bg-surface text-text-heading font-bold text-lg focus:border-primary-dark focus:ring-4 focus:ring-primary-dark/10 focus:outline-none transition-all duration-200"
                    />
                  </div>
                )}

                {/* Phone field */}
                {tempAuthType === "email" && (
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="reg-phone" className="font-bold text-base text-text-heading pr-1">
                      شماره موبایل
                    </label>
                    <input
                      id="reg-phone"
                      type="tel"
                      required
                      placeholder="مثال: 09123456789"
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                      className="w-full h-14 px-4 rounded-[8px] bg-bg-surface text-text-heading font-bold text-lg focus:border-primary-dark focus:ring-4 focus:ring-primary-dark/10 focus:outline-none transition-all duration-200 text-center"
                    />
                  </div>
                )}
              </div>

                {regError && (
                  <span className="text-status-error font-semibold text-base">{regError}</span>
                )}

                {/* Complete Registration Button */}
                <button
                  type="submit"
                  className="w-full h-14 rounded-xl bg-accent-gold text-primary-dark font-bold text-lg -[0_4px_12px_rgba(0,0,0,0.05)] hover:bg-accent-gold-hover hover:-translate-y-[2px] transition-all duration-300 border border-accent-gold/25"
                >
                  تایید نهایی و ایجاد حساب کاربری
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
