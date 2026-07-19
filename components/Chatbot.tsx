"use client";

import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Sparkles, Send } from "lucide-react";

interface ChatMessage {
  sender: "user" | "bot";
  text: string;
}

const FAQ_RESPONSES = [
  {
    question: "نحوه شرکت در دوره‌ها به چه صورت است؟",
    answer: "دوره‌های آموزشی به دو صورت پخش زنده (وبینار) و فایل‌های ضبط‌‌شده آرشیوی برگزار می‌شوند. پس از تهیه دوره، از منوی پنل کاربری بخش «دوره‌های من» می‌توانید به جلسات دسترسی داشته باشید."
  },
  {
    question: "چگونه در کلاس پخش زنده شرکت کنم؟",
    answer: "کلاس‌های زنده در بستر اسکای‌روم به صورت مستقیم داخل سایت ما پخش می‌شوند. کافی است وارد پنل کاربری خود شوید، به بخش «دوره‌های من» بروید و دکمه پخش زنده را لمس کنید تا کلاس در چند ثانیه باز شود."
  },
  {
    question: "آیا بعد از خرید، به فایل‌های ضبط‌شده دسترسی دارم؟",
    answer: "بله، تمام جلسات پخش زنده ضبط شده و حداکثر ۲۴ ساعت پس از برگزاری، در بخش آرشیو دوره در پنل کاربری شما برای همیشه قابل مشاهده، تماشا و دانلود خواهند بود."
  },
  {
    question: "روش‌های پرداخت برای ثبت‌نام در دوره‌ها چیست؟",
    answer: "شما می‌توانید به دو روش پرداخت آنلاین مستقیم از طریق درگاه امن بانکی یا پرداخت کارت‌به‌کارت آفلاین (با بارگذاری عکس فیش رسید واریزی) ثبت‌نام خود را در صفحه پرداخت نهایی کنید."
  }
];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: "bot",
      text: "سلام دوست گرامی، به بخش پشتیبانی و راهنمای دوره‌ها خوش آمدید. چطور می‌توانم به شما در ثبت‌نام یا شرکت در کلاس‌ها کمک کنم؟ لطفا سوال خود را بنویسید یا از گزینه‌های زیر انتخاب کنید:"
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  useEffect(() => {
    const handleOpenChat = () => setIsOpen(true);
    window.addEventListener("open-support-chat", handleOpenChat);
    return () => window.removeEventListener("open-support-chat", handleOpenChat);
  }, []);

  const handleQuestionClick = (q: string, a: string) => {
    const updatedMessages = [
      ...messages,
      { sender: "user", text: q } as ChatMessage
    ];
    setMessages(updatedMessages);

    setTimeout(() => {
      setMessages([
        ...updatedMessages,
        { sender: "bot", text: a } as ChatMessage
      ]);
    }, 400);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const q = inputValue.trim();
    setInputValue("");

    const updatedMessages = [
      ...messages,
      { sender: "user", text: q } as ChatMessage
    ];
    setMessages(updatedMessages);

    setTimeout(() => {
      // Basic keyword answering logic
      const match = FAQ_RESPONSES.find(faq => 
        faq.question.includes(q) || q.includes(faq.question) ||
        faq.answer.includes(q) ||
        q.toLowerCase().includes("پخش زنده") ||
        q.toLowerCase().includes("اسکای") ||
        q.toLowerCase().includes("کلاس")
      );

      let reply = "";
      if (match) {
        reply = match.answer;
      } else if (q.includes("سلام") || q.includes("درود")) {
        reply = "سلام! چطور می‌توانم در مورد دوره‌ها، نحوه برگزاری یا ثبت‌نام به شما کمک کنم؟";
      } else if (q.includes("قیمت") || q.includes("خرید") || q.includes("ثبت نام") || q.includes("پرداخت") || q.includes("کارت")) {
        reply = "ثبت‌نام دوره‌ها به دو صورت آنلاین با درگاه بانکی و کارت‌به‌کارت امکان‌پذیر است. در صورت نیاز به راهنمایی بیشتر با شماره پشتیبانی ۰۹۱۲۰۰۰۰۰۰۰ تماس بگیرید.";
      } else if (q.includes("پشتیبان") || q.includes("تلفن") || q.includes("تماس") || q.includes("تلگرام") || q.includes("شماره")) {
        reply = "شما می‌توانید با شماره پشتیبانی ۰۹۱۲۰۰۰۰۰۰۰ تماس بگیرید یا در تلگرام به آدرس کانال‌ها و ادمین‌های ما پیام دهید تا در سریع‌ترین زمان ممکن پاسخگوی شما باشیم.";
      } else {
        reply = "پیام شما دریافت شد. جهت راهنمایی دقیق‌تر در این مورد، می‌توانید با شماره پشتیبانی ۰۹۱۲۰۰۰۰۰۰۰ تماس بگیرید یا در تلگرام به ادمین پیام دهید.";
      }

      setMessages([
        ...updatedMessages,
        { sender: "bot", text: reply } as ChatMessage
      ]);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Floating Chat Box */}
      {isOpen && (
        <div className="w-[420px] max-w-[calc(100vw-32px)] h-[580px] bg-white rounded-[16px] -[0_15px_40px_rgba(0,0,0,0.1)] flex flex-col overflow-hidden mb-4 transition-all duration-300 animate-in fade-in slide-in-from-bottom-5">
          {/* Header */}
          <div className="bg-primary-dark px-6 py-5 flex items-center justify-between text-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-accent-gold/10 flex items-center justify-center text-accent-gold">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-white">پشتیبانی و راهنمای دوره‌ها</h4>
                <span className="text-xs text-accent-gold font-medium block">پاسخگویی به سوالات شما</span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white/80 hover:text-white hover:bg-white/20 transition-all duration-200"
              aria-label="بستن گفتگو"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-6 bg-bg-surface/20 flex flex-col gap-4">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`max-w-[85%] rounded-[16px] p-4 text-base leading-relaxed ${ msg.sender === "user" ? "bg-accent-gold text-primary-dark ml-auto rounded-tr-none font-bold" : "bg-white text-text-body mr-auto rounded-tl-none" }`}
              >
                <p>{msg.text}</p>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick FAQ Options */}
          <div className="p-4 bg-white">
            <span className="text-sm font-bold text-text-heading/50 block mb-2 pr-1">پرسش‌های متداول:</span>
            <div className="flex flex-col gap-1.5 max-h-[120px] overflow-y-auto pl-1">
              {FAQ_RESPONSES.map((faq, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuestionClick(faq.question, faq.answer)}
                  className="text-xs font-bold text-text-body bg-bg-surface hover:bg-accent-gold hover:text-primary-dark px-3 py-2 rounded-xl transition-all duration-200 text-right w-full block"
                >
                  {faq.question}
                </button>
              ))}
            </div>
          </div>

          {/* Text Input Form */}
          <form onSubmit={handleSendMessage} className="p-3 bg-white flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="سوال خود را بنویسید..."
              className="flex-1 h-11 px-4 rounded-xl bg-bg-surface text-sm text-text-heading focus:outline-none transition-all duration-200 text-right focus:ring-2 focus:ring-primary-dark/10"
              dir="rtl"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-primary-dark text-white rounded-xl text-sm font-bold hover:bg-primary-dark/95 transition-all duration-200 flex items-center justify-center gap-1.5"
            >
              <Send className="w-4 h-4 rotate-180" />
              <span>ارسال</span>
            </button>
          </form>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 rounded-full bg-accent-gold hover:bg-accent-gold-hover text-primary-dark flex items-center justify-center -[0_8px_25px_rgba(212,175,55,0.4)] -[0_10px_30px_rgba(212,175,55,0.6)] hover:-translate-y-1 transition-all duration-300 border-2 border-white/20"
        aria-label="راهنمای بیداری"
      >
        {isOpen ? <X className="w-7 h-7" /> : <MessageSquare className="w-7 h-7" />}
      </button>
    </div>
  );
}
