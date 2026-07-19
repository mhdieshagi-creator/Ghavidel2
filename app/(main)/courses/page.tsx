"use client";

import React, { useState } from "react";
import Link from "next/link";
import { COURSES_DATA, useApp } from "../../../context/AppContext";
import { BookOpen, Clock, ArrowLeft, ShoppingCart, Compass, Search } from "lucide-react";

export default function Courses() {
  const { cart, addToCart } = useApp();
  const [filterType, setFilterType] = useState<"all" | "self" | "molana">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCourses = COURSES_DATA.filter((course) => {
    const matchesSearch = 
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      course.description.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (filterType === "all") return true;
    if (filterType === "self") return course.id === "awakening" || course.id === "surrender";
    if (filterType === "molana") return course.id === "masnavi";
    return true;
  });

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-12 flex flex-col gap-10">
      {/* Page Header */}
      <div className="text-right flex flex-col gap-4">
        <h1 className="text-[32px] leading-[48px] font-black text-text-heading">آرشیو دوره‌های آموزشی</h1>
        <p className="text-[18px] leading-[32px] text-text-body font-medium max-w-3xl">
          دوره‌های آموزشی گام‌به‌گام برای رهایی از اضطراب، درک عمیق اشعار بیدارکننده مولانا، و تجربه حضور قلبی در لحظه حال.
        </p>
      </div>

      {/* Rumi Poem Separator */}
      <div className="bg-white p-6 rounded-[16px] text-center italic font-serif text-[20px] leading-[36px] text-accent-gold font-bold">
        « دگر به هر چه تو گویی مخالفت نکنم
        <br />
        که بی تو عیش میسر نمی‌شود ما را »
      </div>

      {/* Search & Filters Row */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6 pb-6">
        {/* Filter Tabs (Big targets for elderly) */}
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setFilterType("all")}
            className={`px-5 py-3 rounded-[12px] font-bold text-base transition-all duration-200 ${ filterType === "all" ? "bg-primary-dark text-white" : "bg-bg-surface text-primary-dark hover:bg-bg-surface/85" }`}
          >
            همه دوره‌ها
          </button>
          <button
            onClick={() => setFilterType("self")}
            className={`px-5 py-3 rounded-[12px] font-bold text-base transition-all duration-200 ${ filterType === "self" ? "bg-primary-dark text-white" : "bg-bg-surface text-primary-dark hover:bg-bg-surface/85" }`}
          >
            دوره‌های خودشناسی و تسلیم
          </button>
          <button
            onClick={() => setFilterType("molana")}
            className={`px-5 py-3 rounded-[12px] font-bold text-base transition-all duration-200 ${ filterType === "molana" ? "bg-primary-dark text-white" : "bg-bg-surface text-primary-dark hover:bg-bg-surface/85" }`}
          >
            شرح و تفسیر اشعار مولانا
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-80 flex items-center">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="جستجو در دوره‌ها..."
            className="w-full h-12 px-4 pr-11 rounded-xl bg-bg-surface text-right text-base text-text-heading font-medium focus:outline-none focus:ring-2 focus:ring-primary-dark/10 transition-all duration-200"
            dir="rtl"
          />
          <div className="absolute right-4 text-text-muted">
            <Search className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {filteredCourses.map((course) => (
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

              {/* Card Body */}
              <div className="p-6 text-right flex flex-col gap-3">
                <div className="flex justify-end">
                  <span className="text-[13px] font-bold px-3 py-1 border border-primary text-primary bg-transparent rounded-full">
                    در حال برگزاری
                  </span>
                </div>

                <h2 className="text-[20px] leading-[32px] font-black text-text-heading mt-2 line-clamp-2 group-hover/card:text-accent-gold transition-colors duration-250">
                  {course.title}
                </h2>
                
                <div className="flex items-center gap-4 text-[14px] text-text-muted mt-3 justify-end font-semibold">
                  <span className="flex items-center gap-1">
                    <span>{course.duration}</span>
                    <Clock className="w-4 h-4 text-accent-gold" />
                  </span>
                  <span className="flex items-center gap-1">
                    <span>توسط {course.lecturer}</span>
                    <BookOpen className="w-4 h-4 text-accent-gold" />
                  </span>
                </div>

                <p className="text-[18px] leading-[32px] text-text-body font-normal mt-2 line-clamp-3">
                  {course.description}
                </p>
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

        {filteredCourses.length === 0 && (
          <div className="col-span-full py-16 text-center bg-white rounded-[16px] flex flex-col items-center justify-center p-8 gap-4">
            <Compass className="w-16 h-16 text-accent-gold/60 animate-pulse" />
            <h3 className="text-xl font-bold text-text-heading">
              {searchQuery ? "موردی یافت نشد" : "هنوز دوره‌ای در این بخش منتشر نشده است."}
            </h3>
            <p className="text-text-muted max-w-md text-base font-semibold">
              {searchQuery 
                ? "هیچ دوره‌ای متناسب با عبارت جستجو شده پیدا نشد. لطفاً کلمات کلیدی دیگری را امتحان کنید." 
                : "به زودی دوره‌های جدید شرح اشعار مولانا و خودشناسی عملی در این بخش قرار خواهد گیرد. از صبوری شما سپاسگزاریم."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
