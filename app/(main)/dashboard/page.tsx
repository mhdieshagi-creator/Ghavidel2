"use client";

import React, { useState, useEffect } from "react";
import { useApp, COURSES_DATA } from "../../../context/AppContext";
import { BookOpen, User, ShieldAlert, Monitor, LogOut, Play, Lock, CreditCard } from "lucide-react";
import Link from "next/link";

const TRANSACTIONS_DATA = [
  {
    title: "دوره بیداری از خواب ذهن",
    date: "۱۴۰۶/۰۴/۱۵",
    time: "۱۸:۳۰",
    price: 1800000,
    type: "کارت به کارت (فیش دستی)",
    status: "pending",
    statusText: "در انتظار بررسی",
    refId: "TRX-983174",
    cardNum: "۶۰۳۷-****-****-۱۲۳۴",
    failureReason: undefined
  },
  {
    title: "دوره تسلیم و فضاگشایی عملی",
    date: "۱۴۰۶/۰۳/۱۰",
    time: "۱۲:۱۵",
    price: 1500000,
    type: "درگاه پرداخت آنلاین",
    status: "success",
    statusText: "موفق",
    refId: "TRX-482910",
    cardNum: "۵۸۹۲-****-****-۵۶۷۸",
    failureReason: undefined
  },
  {
    title: "دوره شرح و تفسیر مثنوی معنوی",
    date: "۱۴۰۶/۰۲/۰۵",
    time: "۱۵:۴۵",
    price: 2400000,
    type: "درگاه پرداخت آنلاین",
    status: "failed",
    statusText: "ناموفق / رد شده",
    refId: "TRX-103984",
    cardNum: "۶۲۱۹-****-****-۹۰۱۲",
    failureReason: "کد خطای بانکی: کسر وجه ناموفق (عدم تایید بانک صادرکننده کارت / موجودی کافی نیست)"
  }
];

export default function Dashboard() {
  const { user, purchasedCourses, activeDevices, removeDevice, logout, openAuthModal } = useApp();
  const [activeTab, setActiveTab] = useState<"courses" | "profile" | "security" | "transactions">("courses");
  const [selectedTx, setSelectedTx] = useState<typeof TRANSACTIONS_DATA[0] | null>(null);


  // Redirect to login if not logged in
  useEffect(() => {
    if (!user) {
      openAuthModal();
    }
  }, [user]);

  if (!user) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-24 text-center flex flex-col items-center gap-6">
        <ShieldAlert className="w-16 h-16 text-accent-gold animate-pulse" />
        <h1 className="text-2xl font-black text-text-heading">برای دسترسی به پنل، لطفا وارد شوید</h1>
        <p className="text-base text-text-body font-semibold max-w-sm">
          جهت مشاهده دوره‌های ثبت‌نامی و مدیریت حساب کاربری خود، باید وارد پلتفرم شوید.
        </p>
        <button
          onClick={openAuthModal}
          className="px-8 py-4 bg-accent-gold hover:bg-accent-gold-hover text-primary-dark text-lg font-bold rounded-[12px] transition-all duration-200"
        >
          ورود یا ثبت‌نام سریع
        </button>
      </div>
    );
  }

  const myCourses = COURSES_DATA.filter((course) => purchasedCourses.includes(course.id));

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-12 flex flex-col gap-8">
      {/* Dashboard Title & Welcome */}
      <div className="bg-white rounded-[16px] p-8 flex flex-col md:flex-row items-center justify-between gap-6 text-right">
        <div>
          <span className="text-accent-gold font-bold text-sm block mb-1">پنل دانشجو</span>
          <h1 className="text-3xl font-black text-text-heading">سلام، {user.name} خوش آمدید</h1>
          <p className="text-sm font-semibold text-text-muted mt-1">امروز روزی نو برای حضور و صلح درونی است.</p>
        </div>
        <button
          onClick={logout}
          className="px-5 py-3 rounded-xl text-red-600 hover:bg-red-50 font-bold text-base transition-all duration-200 flex items-center gap-2"
        >
          <LogOut className="w-5 h-5" />
          <span>خروج از حساب</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sidebar Nav */}
        <div className="lg:col-span-3 flex flex-col gap-2 bg-white rounded-[16px] p-4 text-right">
          <button
            onClick={() => setActiveTab("courses")}
            className={`w-full py-4 px-4 rounded-xl font-bold text-base flex items-center justify-between transition-all duration-200 ${ activeTab === "courses" ? "bg-primary-dark text-white " : "text-text-body hover:bg-bg-surface" }`}
          >
            <div className="flex items-center gap-3">
              <BookOpen className="w-5 h-5 text-accent-gold" />
              <span>دوره‌های من</span>
            </div>
            <span className="bg-accent-gold/10 text-accent-gold px-2 py-0.5 rounded-md text-xs font-black">{myCourses.length}</span>
          </button>

          <button
            onClick={() => setActiveTab("profile")}
            className={`w-full py-4 px-4 rounded-xl font-bold text-base flex items-center justify-between transition-all duration-200 ${ activeTab === "profile" ? "bg-primary-dark text-white " : "text-text-body hover:bg-bg-surface" }`}
          >
            <div className="flex items-center gap-3">
              <User className="w-5 h-5 text-accent-gold" />
              <span>پروفایل من</span>
            </div>
            <span></span>
          </button>
          <button
            onClick={() => setActiveTab("security")}
            className={`w-full py-4 px-4 rounded-xl font-bold text-base flex items-center justify-between transition-all duration-200 cursor-pointer ${ activeTab === "security" ? "bg-primary-dark text-white " : "text-text-body hover:bg-bg-surface" }`}
          >
            <div className="flex items-center gap-3">
              <Monitor className="w-5 h-5 text-accent-gold" />
              <span>امنیت و دستگاه‌ها</span>
            </div>
            <span className="bg-red-500/10 text-red-500 px-2 py-0.5 rounded-md text-xs font-black">امن</span>
          </button>

          <button
            onClick={() => setActiveTab("transactions")}
            className={`w-full py-4 px-4 rounded-xl font-bold text-base flex items-center justify-between transition-all duration-200 cursor-pointer ${ activeTab === "transactions" ? "bg-primary-dark text-white " : "text-text-body hover:bg-bg-surface" }`}
          >
            <div className="flex items-center gap-3">
              <CreditCard className="w-5 h-5 text-accent-gold" />
              <span>تاریخچه تراکنش‌ها</span>
            </div>
            <span></span>
          </button>
        </div>

        {/* Tab Contents Area */}
        <div className="lg:col-span-9 bg-white rounded-[16px] p-8 text-right">
          
          {/* TAB 1: My Courses */}
          {activeTab === "courses" && (
            <div className="flex flex-col gap-6">
              <h2 className="text-2xl font-black text-text-heading pb-3">دوره‌های ثبت‌نام شده</h2>
              
              {myCourses.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {myCourses.map((course) => (
                    <div
                      key={course.id}
                      className="bg-bg-surface/50 rounded-[16px] p-5 flex flex-col justify-between gap-6"
                    >
                      <div className="flex flex-col gap-3">
                        <div className="h-40 rounded-xl bg-white overflow-hidden">
                          <img
                            src={course.image}
                            alt={course.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <h3 className="font-bold text-lg text-text-heading">{course.title}</h3>
                        <p className="text-sm text-text-muted font-semibold">مدرس: {course.lecturer}</p>
                      </div>

                      <Link
                        href={`/live-room/${course.id}`}
                        className="py-3 px-4 bg-accent-gold hover:bg-accent-gold-hover text-primary-dark text-base font-bold rounded-xl text-center hover:-translate-y-[2px] transition-all duration-200 flex items-center justify-center gap-2"
                      >
                        <Play className="w-5 h-5" />
                        <span>ورود به کلاس (پخش زنده و آرشیو)</span>
                      </Link>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center flex flex-col items-center justify-center gap-4 bg-bg-surface/30 rounded-[16px]">
                  <BookOpen className="w-12 h-12 text-accent-gold/60" />
                  <h3 className="text-lg font-bold text-text-heading">هنوز در هیچ دوره‌ای ثبت‌نام نکرده‌اید</h3>
                  <p className="text-sm text-text-muted font-semibold max-w-sm">
                    برای شروع دوره‌های بیداری و حضور، می‌توانید لیست دوره‌ها را بررسی کنید.
                  </p>
                  <Link
                    href="/courses"
                    className="px-6 py-3 bg-accent-gold hover:bg-accent-gold-hover text-primary-dark font-bold rounded-xl transition-all duration-200"
                  >
                    مشاهده دوره‌های آموزشی
                  </Link>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: My Profile */}
          {activeTab === "profile" && (
            <div className="flex flex-col gap-6">
              <h2 className="text-2xl font-black text-text-heading pb-3">پروفایل کاربری</h2>

              {/* Security Lock Banner */}
              <div className="p-4 rounded-[16px] bg-amber-50 text-amber-950 flex gap-3 text-base leading-relaxed">
                <ShieldAlert className="w-6 h-6 text-amber-800 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-text-heading">قفل دیتابیسی اطلاعات هویتی</h4>
                  <p className="text-amber-900/90 font-medium">
                    به منظور حفظ انحصار مالکیت حساب‌ها، فیلدهای شماره موبایل و آدرس ایمیل در سیستم قفل گردیده و غیرقابل تغییر می‌باشند. در صورت نیاز ضروری به تغییر، با پشتیبانی تلفنی تماس بگیرید.
                  </p>
                </div>
              </div>

              {/* Form fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-1.5">
                  <label className="font-bold text-base text-text-body pr-1">نام و نام خانوادگی</label>
                  <input
                    type="text"
                    disabled
                    value={user.name}
                    className="h-12 px-4 rounded-[8px] bg-bg-surface text-text-body/60 font-bold"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-bold text-base text-text-body pr-1 flex items-center justify-end gap-1.5">
                    <span>شماره موبایل (غیرقابل تغییر)</span>
                    <Lock className="w-4 h-4 text-amber-600" />
                  </label>
                  <input
                    type="text"
                    disabled
                    value={user.phone}
                    className="h-12 px-4 rounded-[8px] bg-bg-surface text-text-body/40 font-bold text-center"
                  />
                </div>

                <div className="flex flex-col gap-1.5 md:col-span-2">
                  <label className="font-bold text-base text-text-body pr-1 flex items-center justify-end gap-1.5">
                    <span>آدرس ایمیل (غیرقابل تغییر)</span>
                    <Lock className="w-4 h-4 text-amber-600" />
                  </label>
                  <input
                    type="text"
                    disabled
                    value={user.email}
                    className="h-12 px-4 rounded-[8px] bg-bg-surface text-text-body/40 font-bold text-center"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Security & Devices */}
          {activeTab === "security" && (
            <div className="flex flex-col gap-6">
              <div className="pb-3">
                <h2 className="text-2xl font-black text-text-heading">امنیت و دستگاه‌های فعال</h2>
                <span className="text-sm font-bold text-text-muted block mt-1">حداکثر ۲ نشست فعال مجاز است.</span>
              </div>

              {/* Warning box */}
              <div className="p-4 rounded-[16px] bg-primary-dark/5 text-primary-dark flex gap-3 text-base leading-relaxed">
                <ShieldAlert className="w-6 h-6 text-accent-gold flex-shrink-0" />
                <div>
                  <p className="font-medium text-text-body">
                    طبق قوانین آموزشی پلتفرم، هر دانشجو مجاز است به طور همزمان حداکثر بر روی **۲ دستگاه** فعال به تماشای جلسات بپردازد. در صورت ورود با دستگاه سوم، دسترسی دستگاه‌های قبلی شما با سامانه قطع خواهد شد.
                  </p>
                </div>
              </div>

              {/* Active Sessions List */}
              <div className="flex flex-col gap-4">
                <h3 className="font-bold text-lg text-text-heading pr-1">دستگاه‌های متصل به حساب شما:</h3>
                
                {activeDevices.map((device) => (
                  <div
                    key={device.id}
                    className={`p-5 rounded-[16px] flex items-center justify-between gap-6 ${ device.isActive ? "bg-accent-gold/5 font-black" : "bg-bg-surface " }`}
                  >
                    {!device.isActive ? (
                      <button
                        onClick={() => removeDevice(device.id)}
                        className="py-2.5 px-4 rounded-[12px] hover:bg-red-50 text-red-500 font-bold text-sm transition-all duration-200 flex items-center gap-1.5"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>قطع اتصال این دستگاه</span>
                      </button>
                    ) : (
                      <span className="text-sm font-bold text-accent-gold bg-accent-gold/10 px-3 py-1 rounded-full">
                        دستگاه فعلی شما
                      </span>
                    )}

                    <div className="flex items-center gap-4 text-right">
                      <div className="text-right">
                        <span className="font-bold text-text-heading text-base block">{device.name}</span>
                        <span className="text-xs text-text-muted block mt-0.5">آخرین فعالیت: {device.lastActive}</span>
                      </div>
                      <div className="w-12 h-12 rounded-[12px] bg-primary-dark/5 flex items-center justify-center text-primary-dark">
                        <Monitor className="w-6 h-6" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: Transactions History (Task 4) */}
          {activeTab === "transactions" && (
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-1 text-right">
                <h2 className="text-2xl font-black text-text-heading">تاریخچه تراکنش‌ها</h2>
                <p className="text-xs text-text-muted font-semibold">برای مشاهده رسید پرداخت رسمی و خروجی PDF، روی هر تراکنش کلیک کنید.</p>
              </div>
              
              <div className="overflow-x-auto w-full">
                <table className="w-full text-right border-collapse">
                  <thead>
                    <tr className="border-b border-gray-100 text-text-muted text-sm font-bold">
                      <th className="pb-4 font-bold text-right">عنوان دوره / تراکنش</th>
                      <th className="pb-4 font-bold text-right">تاریخ</th>
                      <th className="pb-4 font-bold text-right">مبلغ</th>
                      <th className="pb-4 font-bold text-right">نوع پرداخت</th>
                      <th className="pb-4 font-bold text-right">وضعیت</th>
                    </tr>
                  </thead>
                  <tbody className="text-base text-text-body">
                    {TRANSACTIONS_DATA.map((tx, idx) => (
                      <tr 
                        key={idx} 
                        onClick={() => setSelectedTx(tx)}
                        className="border-b border-gray-50/80 hover:bg-bg-surface/50 transition-colors cursor-pointer group"
                      >
                        <td className="py-4 font-bold text-text-heading group-hover:text-[#FF6B35] transition-colors">{tx.title}</td>
                        <td className="py-4 font-medium text-text-muted">{tx.date}</td>
                        <td className="py-4 font-bold text-primary-dark">{tx.price.toLocaleString("fa-IR")} تومان</td>
                        <td className="py-4 text-sm text-text-muted font-medium">{tx.type}</td>
                        <td className="py-4">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-xs font-black ${
                              tx.status === "success"
                                ? "bg-green-50 text-status-success"
                                : tx.status === "pending"
                                ? "bg-amber-50 text-amber-700"
                                : "bg-red-50 text-status-error"
                            }`}
                          >
                            {tx.statusText}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Transaction Receipt Modal (Task 4) */}
      {selectedTx && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 print:p-0 animate-in fade-in duration-200">
          <div 
            id="printable-receipt" 
            className="w-full max-w-[480px] bg-white rounded-3xl border border-gray-150 p-8 flex flex-col gap-6 text-right relative shadow-[0_20px_50px_rgba(0,0,0,0.1)] print:shadow-none print:border-none print:w-full print:rounded-none"
          >
            {/* Header: Brand and Receipt label */}
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <span className="text-xs text-gray-400 font-bold">رسید پرداخت رسمی</span>
              <div className="text-right">
                <span className="font-black text-[#003049] text-lg block">سعید قویدل</span>
                <span className="text-[10px] text-accent-gold font-bold block">مکتب خودشناسی و حضور</span>
              </div>
            </div>

            {/* Status indicator banner */}
            <div className={`p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-1.5 ${
              selectedTx.status === "success" 
                ? "bg-green-50/50 text-status-success border border-green-100" 
                : selectedTx.status === "pending"
                ? "bg-amber-50/50 text-amber-700 border border-amber-100"
                : "bg-red-50/50 text-status-error border border-red-100"
            }`}>
              <span className="text-sm font-bold opacity-75">وضعیت تراکنش</span>
              <span className="text-xl font-black">{selectedTx.statusText}</span>
            </div>

            {/* Receipt Details List */}
            <div className="flex flex-col gap-3.5 text-sm font-semibold text-gray-700">
              <div className="flex justify-between items-center py-1.5 border-b border-dashed border-gray-100">
                <span className="text-gray-400 font-medium">عنوان دوره</span>
                <span className="text-[#003049] font-black text-left max-w-[260px] truncate">{selectedTx.title}</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-dashed border-gray-100">
                <span className="text-gray-400 font-medium">نام دانشجو</span>
                <span className="text-[#003049] font-bold">{user.name}</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-dashed border-gray-100">
                <span className="text-gray-400 font-medium">تاریخ و زمان</span>
                <span className="text-gray-800">{selectedTx.date} - ساعت {selectedTx.time}</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-dashed border-gray-100">
                <span className="text-gray-400 font-medium">کد رهگیری</span>
                <span className="text-gray-800 font-bold select-all">{selectedTx.refId}</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-dashed border-gray-100">
                <span className="text-gray-400 font-medium">کارت پرداخت‌کننده</span>
                <span className="text-gray-800 tracking-wider font-bold">{selectedTx.cardNum}</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-dashed border-gray-100">
                <span className="text-gray-400 font-medium">روش پرداخت</span>
                <span className="text-gray-800">{selectedTx.type}</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-dashed border-gray-100">
                <span className="text-gray-400 font-medium">مبلغ پرداختی</span>
                <span className="text-[#FF6B35] font-black text-base">{selectedTx.price.toLocaleString("fa-IR")} تومان</span>
              </div>
              {selectedTx.failureReason && (
                <div className="flex flex-col gap-1.5 py-2 text-right text-status-error bg-red-50/30 p-3.5 rounded-xl border border-red-100 mt-2">
                  <span className="text-xs font-black">علت عدم موفقیت:</span>
                  <span className="text-xs leading-relaxed font-semibold">{selectedTx.failureReason}</span>
                </div>
              )}
            </div>

            {/* Receipt Dotted Tear Cut effect at bottom */}
            <div className="w-full flex justify-between items-center gap-1 opacity-25 py-2">
              {Array.from({ length: 28 }).map((_, i) => (
                <div key={i} className="w-1.5 h-1.5 rounded-full bg-gray-400 shrink-0"></div>
              ))}
            </div>

            {/* Modal actions (hidden during print) */}
            <div className="flex gap-3 mt-2 print:hidden w-full">
              <button
                onClick={() => window.print()}
                className="flex-1 py-3 bg-[#003049] hover:bg-[#002437] text-white font-black text-sm rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-sm transition-all"
              >
                <svg className="w-4 h-4 text-accent-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
                <span>چاپ رسید / خروجی PDF</span>
              </button>
              
              <button
                onClick={() => setSelectedTx(null)}
                className="py-3 px-5 bg-gray-100 hover:bg-gray-200 text-[#003049] font-black text-sm rounded-xl cursor-pointer transition-colors"
              >
                بستن
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
