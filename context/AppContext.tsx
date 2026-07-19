"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface Course {
  id: string;
  title: string;
  price: number;
  description: string;
  image: string;
  syllabus: string[];
  achievements: string[];
  duration: string;
  lecturer: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  isLocked: boolean;
}

export interface SessionDevice {
  id: string;
  name: string;
  isActive: boolean;
  lastActive: string;
}

interface AppContextType {
  cart: Course[];
  user: UserProfile | null;
  activeDevices: SessionDevice[];
  purchasedCourses: string[]; // Course IDs
  isAuthModalOpen: boolean;
  authModalStep: "input" | "otp" | "register";
  tempAuthType: "email" | "phone" | "google" | null;
  tempAuthValue: string;
  addToCart: (course: Course) => void;
  removeFromCart: (courseId: string) => void;
  clearCart: () => void;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  setAuthStep: (step: "input" | "otp" | "register") => void;
  startAuth: (type: "email" | "phone" | "google", value: string) => void;
  verifyOtp: (otp: string) => boolean; // returns true if registration needed, false if logged in
  registerUser: (name: string, email: string, phone: string) => void;
  logout: () => void;
  removeDevice: (deviceId: string) => void;
  addPurchasedCourse: (courseId: string) => void;
}

const COURSES_DATA: Course[] = [
  {
    id: "awakening",
    title: "دوره بیداری از خواب ذهن",
    price: 1800000,
    description: "شناسایی هویت‌شدگی‌های کاذب ذهن و بازگشت به حقیقت وجودی و آرامش درونی. این دوره به شما کمک می‌کند از رنج افکار رهایی یابید.",
    image: "/images/saeed_sitting.png",
    duration: "۲۴ ساعت آموزش ویدئویی",
    lecturer: "سعید قویدل",
    achievements: [
      "شناسایی منِ ذهنی و تفاوت آن با حقیقت وجودی",
      "آشنایی با روش‌های تسلیم و فضاگشایی در زندگی روزمره",
      "رهایی قطعی از اضطراب‌ها و افکار مزاحم و تکرار شونده",
      "ایجاد ارتباط حقیقی و قلبی با خالق هستی"
    ],
    syllabus: [
      "بخش اول: انسان کیست و رنج‌های او از کجا آغاز می‌شود؟",
      "بخش دوم: منِ ذهنی و تصویر کاذب ما از خودمان",
      "بخش سوم: فضاگشایی و تسلیم؛ کلید طلایی آرامش",
      "بخش چهارم: رهایی از دردها و رنج‌های انباشته گذشته (کالبد درد)",
      "بخش پنجم: زندگی در لحظه حال و ورود به ساحت حضور"
    ]
  },
  {
    id: "masnavi",
    title: "دوره شرح و تفسیر مثنوی معنوی",
    price: 2400000,
    description: "سفر به اعماق حکایت‌ها و تمثیل‌های عرفانی مولانا جلال‌الدین بلخی جهت فهم عمیق خود و جهان هستی.",
    image: "/images/saeed_speech.png",
    duration: "۳۰ ساعت آموزش ویدئویی",
    lecturer: "سعید قویدل",
    achievements: [
      "درک عمیق زبان نمادین مولانا در مثنوی معنوی",
      "کاربرد عملی آموزه‌های عرفانی در حل مسائل عاطفی و ذهنی مدرن",
      "شناخت مراتب نفس و حرکت به سوی نفس مطمئنه",
      "فهم عمیق‌تر از معنای واقعی عشق و تسلیم"
    ],
    syllabus: [
      "بخش اول: نی‌نامه؛ عصاره تمام مثنوی و شرح غربت انسان",
      "بخش دوم: داستان پادشاه و کنیزک؛ رمزشناسی عشق و منِ ذهنی",
      "بخش سوم: داستان پیر چنگی؛ رهایی از خودنمایی و بازگشت به حق",
      "بخش چهارم: طوطی و بازرگان؛ آزادی از قفس مفاهیم و شرط رهایی",
      "بخش پنجم: دقوقی و کرامات او؛ مرتبه فنا و یگانگی با خلق"
    ]
  },
  {
    id: "surrender",
    title: "دوره تسلیم و فضاگشایی عملی",
    price: 1500000,
    description: "تمرین‌های روزمره برای پذیرش غیرمشروط لحظه حال و اجازه دادن به جریان هوش معنوی جهت حل تضادها.",
    image: "/images/saeed_portrait.png",
    duration: "۱۶ ساعت آموزش ویدئویی",
    lecturer: "سعید قویدل",
    achievements: [
      "تمایز بین تسلیم واقعی (پذیرش فعال) و تسلیم کاذب (انفعال)",
      "نحوه روبه‌رو شدن با بیماری، از دست دادن‌ها و تضادهای مالی",
      "باز شدن فضای حضور به جای واکنش‌های کورکورانه نفس",
      "ایجاد صلح در روابط خانوادگی و اجتماعی از طریق عدم مقاومت"
    ],
    syllabus: [
      "بخش اول: مقاومت درونی چیست و چگونه ما را فرسوده می‌کند؟",
      "بخش دوم: فضاگشایی در حین بروز مشکلات روزمره",
      "بخش سوم: هنر پذیرش تضادها به عنوان فرصتی برای بیداری",
      "بخش چهارم: رابطه بین تسلیم و باز شدن درهای رحمت الهی",
      "بخش پنجم: تمرین‌های روزانه تنفس و سکوت"
    ]
  }
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Course[]>([]);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [activeDevices, setActiveDevices] = useState<SessionDevice[]>([
    { id: "dev-1", name: "اینترنت اکسپلورر / ویندوز شخصی شما (فعال)", isActive: true, lastActive: "هم‌اکنون" }
  ]);
  const [purchasedCourses, setPurchasedCourses] = useState<string[]>([]);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalStep, setAuthModalStep] = useState<"input" | "otp" | "register">("input");
  const [tempAuthType, setTempAuthType] = useState<"email" | "phone" | "google" | null>(null);
  const [tempAuthValue, setTempAuthValue] = useState("");

  // Load cart and user data on client mount
  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    const savedUser = localStorage.getItem("user");
    const savedPurchased = localStorage.getItem("purchasedCourses");
    const savedDevices = localStorage.getItem("activeDevices");

    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedPurchased) setPurchasedCourses(JSON.parse(savedPurchased));
    
    if (savedDevices) {
      setActiveDevices(JSON.parse(savedDevices));
    } else {
      const defaultDevices = [
        { id: "dev-1", name: "اینترنت اکسپلورر / ویندوز شخصی شما (فعال)", isActive: true, lastActive: "هم‌اکنون" }
      ];
      setActiveDevices(defaultDevices);
      localStorage.setItem("activeDevices", JSON.stringify(defaultDevices));
    }
  }, []);

  const addToCart = (course: Course) => {
    if (cart.some((item) => item.id === course.id)) return;
    const newCart = [...cart, course];
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  const removeFromCart = (courseId: string) => {
    const newCart = cart.filter((item) => item.id !== courseId);
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("cart");
  };

  const openAuthModal = () => {
    setAuthModalStep("input");
    setTempAuthType(null);
    setTempAuthValue("");
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const setAuthStep = (step: "input" | "otp" | "register") => {
    setAuthModalStep(step);
  };

  const startAuth = (type: "email" | "phone" | "google", value: string) => {
    setTempAuthType(type);
    setTempAuthValue(value);
    
    if (type === "google") {
      const mockEmail = value || "google.user@gmail.com";
      const mockName = "سهراب قویدل";
      const mockPhone = "09121112233";
      
      const loggedUser: UserProfile = {
        name: mockName,
        email: mockEmail,
        phone: mockPhone,
        isLocked: true,
      };
      
      setUser(loggedUser);
      localStorage.setItem("user", JSON.stringify(loggedUser));
      
      let devices = [...activeDevices];
      if (!devices.some(d => d.id === "dev-google")) {
        // limit devices to 2
        if (devices.length >= 2) {
          // Keep active device, replace the second one
          devices = [devices[0], { id: "dev-google", name: "مرورگر کروم / تبلت شخصی شما", isActive: false, lastActive: "هم‌اکنون" }];
        } else {
          devices.push({ id: "dev-google", name: "مرورگر کروم / تبلت شخصی شما", isActive: false, lastActive: "هم‌اکنون" });
        }
        setActiveDevices(devices);
        localStorage.setItem("activeDevices", JSON.stringify(devices));
      }
      
      setIsAuthModalOpen(false);
    } else {
      setAuthModalStep("otp");
    }
  };

  const verifyOtp = (otp: string): boolean => {
    const isRegistered = tempAuthValue === "09120000000" || tempAuthValue === "test@test.com" || tempAuthValue === "saeed@gmail.com";
    
    if (isRegistered) {
      const loggedUser: UserProfile = {
        name: "علی محمدی",
        email: tempAuthType === "email" ? tempAuthValue : "ali@gmail.com",
        phone: tempAuthType === "phone" ? tempAuthValue : "09120000000",
        isLocked: true,
      };
      setUser(loggedUser);
      localStorage.setItem("user", JSON.stringify(loggedUser));
      
      // Load or initialize default course
      const savedPurchased = localStorage.getItem("purchasedCourses");
      if (!savedPurchased || JSON.parse(savedPurchased).length === 0) {
        const defaultPurchased = ["awakening"];
        setPurchasedCourses(defaultPurchased);
        localStorage.setItem("purchasedCourses", JSON.stringify(defaultPurchased));
      } else {
        setPurchasedCourses(JSON.parse(savedPurchased));
      }
      
      setIsAuthModalOpen(false);
      return false; // No registration needed
    } else {
      setAuthModalStep("register");
      return true; // Needs registration
    }
  };

  const registerUser = (name: string, email: string, phone: string) => {
    const loggedUser: UserProfile = {
      name,
      email: tempAuthType === "email" ? tempAuthValue : email,
      phone: tempAuthType === "phone" ? tempAuthValue : phone,
      isLocked: true, // Permanent identity lock as per PRD
    };
    
    setUser(loggedUser);
    localStorage.setItem("user", JSON.stringify(loggedUser));
    
    const defaultPurchased = ["awakening"];
    setPurchasedCourses(defaultPurchased);
    localStorage.setItem("purchasedCourses", JSON.stringify(defaultPurchased));
    
    setIsAuthModalOpen(false);
  };

  const logout = () => {
    setUser(null);
    setPurchasedCourses([]);
    localStorage.removeItem("user");
    localStorage.removeItem("purchasedCourses");
  };

  const removeDevice = (deviceId: string) => {
    const newDevices = activeDevices.filter((d) => d.id !== deviceId);
    setActiveDevices(newDevices);
    localStorage.setItem("activeDevices", JSON.stringify(newDevices));
  };

  const addPurchasedCourse = (courseId: string) => {
    if (purchasedCourses.includes(courseId)) return;
    const newPurchased = [...purchasedCourses, courseId];
    setPurchasedCourses(newPurchased);
    localStorage.setItem("purchasedCourses", JSON.stringify(newPurchased));
  };

  return (
    <AppContext.Provider
      value={{
        cart,
        user,
        activeDevices,
        purchasedCourses,
        isAuthModalOpen,
        authModalStep,
        tempAuthType,
        tempAuthValue,
        addToCart,
        removeFromCart,
        clearCart,
        openAuthModal,
        closeAuthModal,
        setAuthStep,
        startAuth,
        verifyOtp,
        registerUser,
        logout,
        removeDevice,
        addPurchasedCourse
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}

export { COURSES_DATA };
