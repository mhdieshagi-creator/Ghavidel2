"use client";

import React, { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { COURSES_DATA, useApp } from "../../../../context/AppContext";
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize, 
  ArrowLeft, 
  Radio, 
  PlayCircle
} from "lucide-react";
import Link from "next/link";

export default function LiveRoom() {
  const params = useParams();
  const router = useRouter();
  const { user, purchasedCourses, openAuthModal } = useApp();
  
  const [course, setCourse] = useState<typeof COURSES_DATA[0] | null>(null);
  const [selectedPlaylistItem, setSelectedPlaylistItem] = useState<number | "live">("live");
  const [playMode, setPlayMode] = useState<"video" | "audio">("video");
  
  // Custom video player states
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (params.id) {
      const found = COURSES_DATA.find((c) => c.id === params.id);
      if (found) {
        setCourse(found);
      }
    }
  }, [params.id]);

  // Auth & ownership check
  useEffect(() => {
    if (!user) {
      openAuthModal();
      return;
    }
    if (course && !purchasedCourses.includes(course.id)) {
      router.push(`/courses/${course.id}`);
    }
  }, [user, course, purchasedCourses]);

  if (!user || !course) {
    return (
      <div className="max-w-[1200px] mx-auto px-6 py-20 text-center flex flex-col items-center justify-center gap-4">
        <h1 className="text-xl font-bold text-primary-dark">در حال ورود به کلاس درس...</h1>
      </div>
    );
  }

  // Handle play/pause
  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch(() => {});
      }
    }
  };

  // Handle mute/unmute
  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  // Handle volume change
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (videoRef.current) {
      videoRef.current.volume = val;
      videoRef.current.muted = val === 0;
      setIsMuted(val === 0);
    }
  };

  // Handle timeline change
  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const handleTimelineChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setCurrentTime(val);
    if (videoRef.current) {
      videoRef.current.currentTime = val;
    }
  };

  // Trigger fullscreen
  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      }
    }
  };

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleItemSelect = (item: number | "live") => {
    if (selectedPlaylistItem === item) {
      if (item !== "live") {
        togglePlay();
      }
      return;
    }
    setSelectedPlaylistItem(item);
    setIsPlaying(false);
    setCurrentTime(0);
    if (videoRef.current) {
      videoRef.current.load();
      // Auto-play the session for smooth user experience
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.play().then(() => {
            setIsPlaying(true);
          }).catch(() => {
            // Autoplay blocked or failed, handle gracefully
          });
        }
      }, 150);
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-8 flex flex-col gap-6">
      
      {/* Title bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-4">
        <div className="text-right">
          <span className="text-accent-gold font-bold text-sm block mb-0.5">کلاس مجازی دوره</span>
          <h1 className="text-2xl font-black text-text-heading">{course.title}</h1>
        </div>
        <Link
          href="/dashboard"
          className="flex items-center gap-2 text-accent-gold font-bold hover:underline"
        >
          <ArrowLeft className="w-5 h-5 rotate-180" />
          <span>بازگشت به پنل کاربری</span>
        </Link>
      </div>

      {/* Two-Column Player Environment */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Player */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          {/* Capsule Segmented Control Switch (Task 5) */}
          {selectedPlaylistItem !== "live" && (
            <div className="bg-white/85 backdrop-blur-md rounded-full p-1 flex self-start gap-1 w-fit border border-gray-100/50">
              <button
                onClick={() => setPlayMode("video")}
                className={`py-1.5 px-4 text-sm font-bold rounded-full transition-all duration-200 cursor-pointer ${
                  playMode === "video"
                    ? "bg-primary-dark text-white font-black"
                    : "text-text-muted hover:text-text-heading"
                }`}
              >
                پخش تصویری
              </button>
              <button
                onClick={() => setPlayMode("audio")}
                className={`py-1.5 px-4 text-sm font-bold rounded-full transition-all duration-200 cursor-pointer ${
                  playMode === "audio"
                    ? "bg-primary-dark text-white font-black"
                    : "text-text-muted hover:text-text-heading"
                }`}
              >
                فقط پخش صدا
              </button>
            </div>
          )}

          <div className="w-full aspect-video bg-black rounded-[16px] overflow-hidden relative">
            
            {selectedPlaylistItem === "live" ? (
              /* LIVE MODE */
              <div className="w-full h-full bg-zinc-900 flex flex-col">
                <iframe
                  src="https://www.skyroom.online/ch/saeedghavidel/live-class-mock"
                  className="w-full h-full border-0 flex-1"
                  title="کلاس پخش زنده اسکای‌روم"
                  allow="microphone; camera; display-capture"
                />
                
                {/* Mock Live Interaction overlay panel if Skyroom fails */}
                <div className="absolute inset-0 bg-primary-dark/95 flex flex-col items-center justify-center p-8 gap-6 text-center text-white">
                  <div className="w-16 h-16 rounded-full bg-accent-orange flex items-center justify-center animate-pulse text-white -orange/30">
                    <Radio className="w-8 h-8" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h2 className="text-2xl font-bold text-white">اتصال به پخش زنده کلاس خودشناسی</h2>
                    <p className="text-base text-bg-surface/80 max-w-md font-medium leading-relaxed">
                      پلتفرم وبینار اسکای‌روم در قالب فریم بالا به صورت خودکار لود شد. در صورت عدم مشاهده کلاس، دکمه ورود مستقیم را کلیک کنید.
                    </p>
                  </div>
                  <a
                    href="https://www.skyroom.online"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-accent-gold hover:bg-accent-gold-hover text-primary-dark text-base font-bold rounded-xl border border-accent-gold/25"
                  >
                    ورود مستقیم به نرم‌افزار اسکای‌روم
                  </a>
                </div>
              </div>
            ) : (
              /* ARCHIVE MODE */
              <div className="w-full h-full flex flex-col justify-end group relative bg-zinc-950">
                <video
                  ref={videoRef}
                  src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
                  className={`w-full h-full object-contain transition-opacity duration-500 ${playMode === "audio" ? "opacity-0 pointer-events-none" : "opacity-100"}`}
                  onTimeUpdate={handleTimeUpdate}
                  onLoadedMetadata={handleLoadedMetadata}
                  onClick={togglePlay}
                />

                {playMode === "audio" && (
                  /* Podcast Mode Calm Cover Screen (Task 5) */
                  <div className="absolute inset-0 w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-primary-dark to-[#002233] text-white p-6 transition-opacity duration-500">
                    <div className="absolute inset-0 bg-persian-glow opacity-30"></div>
                    <div className="z-10 flex flex-col items-center gap-4 text-center">
                      <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-accent-gold/10 border border-accent-gold/25 flex items-center justify-center text-accent-gold shrink-0">
                        <svg viewBox="0 0 24 24" className={`w-8 h-8 fill-none stroke-current ${isPlaying ? "animate-pulse" : ""}`} strokeWidth="2" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 1 1 6 0v8.25a3 3 0 0 1-3 3Z" />
                        </svg>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-accent-gold text-xs font-bold">در حال پخش صوتی جلسه</span>
                        <h3 className="text-base md:text-lg font-black text-white">{course.syllabus[selectedPlaylistItem]}</h3>
                        <span className="text-xs text-white/60 font-medium">مدرس: {course.lecturer}</span>
                      </div>
                      
                      {/* Animated calming sound waves visualizer if playing */}
                      {isPlaying && (
                        <div className="flex items-end gap-1 h-6 mt-2">
                          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                            <div
                              key={i}
                              className="w-1 bg-accent-gold rounded-full animate-bounce"
                              style={{
                                height: `${[40, 90, 60, 100, 50, 80, 30][i]}%`,
                                animationDuration: `${[0.6, 0.9, 0.7, 1.1, 0.8, 1.0, 0.5][i]}s`,
                                animationDelay: `${i * 0.1}s`
                              }}
                            ></div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Custom Big Controls Bar */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 flex flex-col gap-3 transition-opacity duration-300">
                  {/* Progress Timeline Slider */}
                  <div className="flex items-center gap-3 dir-ltr">
                    <span className="text-xs font-bold text-white">{formatTime(currentTime)}</span>
                    <input
                      type="range"
                      min={0}
                      max={duration || 100}
                      value={currentTime}
                      onChange={handleTimelineChange}
                      className="flex-1 accent-accent-gold h-1.5 rounded-lg cursor-pointer bg-white/20"
                    />
                    <span className="text-xs font-bold text-white">{formatTime(duration)}</span>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <button
                        onClick={toggleFullscreen}
                        className="text-white/80 hover:text-white p-1"
                        aria-label="تمام صفحه"
                      >
                        <Maximize className="w-5 h-5" />
                      </button>
                      
                      <div className="flex items-center gap-2">
                        <button
                          onClick={toggleMute}
                          className="text-white/80 hover:text-white p-1"
                          aria-label="صدا"
                        >
                          {isMuted ? <VolumeX className="w-5 h-5 text-red-500" /> : <Volume2 className="w-5 h-5" />}
                        </button>
                        <input
                          type="range"
                          min={0}
                          max={1}
                          step={0.1}
                          value={volume}
                          onChange={handleVolumeChange}
                          className="w-16 accent-accent-gold h-1 cursor-pointer bg-white/20 hidden sm:block"
                        />
                      </div>
                    </div>

                    <button
                      onClick={togglePlay}
                      className="w-12 h-12 rounded-full bg-accent-gold hover:bg-accent-gold-hover text-primary-dark flex items-center justify-center hover:scale-105 transition-all duration-200"
                      aria-label={isPlaying ? "توقف" : "پخش"}
                    >
                      {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current mr-0.5" />}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Episode Info details */}
          <div className="bg-white rounded-[16px] p-6 text-right flex flex-col gap-3">
            <div className="flex justify-between items-center pb-3">
              {selectedPlaylistItem === "live" ? (
                <span className="text-sm font-black text-accent-orange bg-accent-orange/5 border border-accent-orange/15 px-3 py-1 rounded-full flex items-center gap-1.5 animate-pulse">
                  <span className="w-2.5 h-2.5 rounded-full bg-accent-orange block"></span>
                  <span>پخش زنده فعال</span>
                </span>
              ) : (
                <span className="text-sm font-bold text-accent-gold bg-accent-gold/10 px-3 py-1 rounded-full">
                  آرشیو دوره - جلسه {((selectedPlaylistItem as number) + 1).toLocaleString("fa-IR")}
                </span>
              )}
              <h2 className="text-xl font-black text-primary-dark">
                {selectedPlaylistItem === "live" ? "اتاق پخش زنده اسکای‌روم" : course.syllabus[selectedPlaylistItem]}
              </h2>
            </div>
            <p className="text-[18px] text-text-body leading-[1.8] font-medium">
              {selectedPlaylistItem === "live"
                ? "وبینار زنده خودشناسی با پاسخگویی به پرسش‌های ارسالی ره‌پویان. لطفاً در طول پخش زنده فضاگشایی و سکوت ذهنی را تمرین فرمایید."
                : `در این جلسه آرشیوی به تشریح کامل مباحث و تمرین‌های مربوط به ${course.syllabus[selectedPlaylistItem]} پرداخته می‌شود. می‌توانید فایل صوتی جلسه را نیز دریافت نمایید.`}
            </p>
          </div>
        </div>

        {/* Right Column: Playlist Menu */}
        <div className="lg:col-span-4 bg-white rounded-[16px] p-6 flex flex-col gap-5 text-right">
          <div className="pb-4 flex flex-col gap-1.5 text-right">
            <div className="flex justify-between items-center">
              <span className="text-[14px] font-bold text-accent-gold bg-primary-dark/5 px-2.5 py-1 rounded-full">
                {(course.syllabus.length + 1).toLocaleString("fa-IR")} قسمت
              </span>
              <h3 className="font-black text-xl text-primary-dark">لیست جلسات دوره</h3>
            </div>
            <p className="text-[14px] text-text-muted font-medium mt-1">
              برای شروع، روی پخش زنده یا آرشیو جلسات کلیک کنید.
            </p>
          </div>

          <div className="flex flex-col gap-3 max-h-[560px] overflow-y-auto overflow-x-hidden pl-3 pr-1">
            
            {/* Live stream item */}
            <button
              onClick={() => handleItemSelect("live")}
              className={`w-full min-w-0 p-4 rounded-xl flex items-center gap-4 transition-all duration-300 text-right cursor-pointer group ${ selectedPlaylistItem === "live" ? "bg-accent-orange/[0.04] font-black" : "bg-white hover:bg-accent-orange/[0.02]" }`}
            >
              {/* Pulsing indicator */}
              <span className="relative flex h-3.5 w-3.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-orange opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-accent-orange"></span>
              </span>
              
              {/* Text Info */}
              <div className="flex-1 min-w-0">
                <span className="font-black text-accent-orange text-[16px] block truncate">ورود به پخش زنده کلاس</span>
                <span className="text-[14px] text-text-muted block mt-0.5 font-bold">
                  {selectedPlaylistItem === "live" ? "در حال پخش زنده..." : "پلتفرم وبینار اسکای‌روم"}
                </span>
              </div>

              {/* Icon on the left */}
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-250 ${ selectedPlaylistItem === "live" ? "bg-accent-orange/15 text-accent-orange" : "bg-accent-orange/10 text-accent-orange group-hover:bg-accent-orange/20" }`}>
                <Radio className="w-6 h-6 animate-pulse" />
              </div>
            </button>

            {/* Archived items */}
            {course.syllabus.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleItemSelect(idx)}
                className={`w-full min-w-0 p-4 rounded-xl flex items-center gap-4 transition-all duration-300 text-right cursor-pointer group ${ selectedPlaylistItem === idx ? "bg-primary-dark/[0.02] " : "bg-white hover:bg-bg-surface" }`}
              >
                {/* Session index number */}
                <span className={`text-[18px] font-black shrink-0 w-6 text-center ${ selectedPlaylistItem === idx ? "text-accent-gold" : "text-text-muted" }`}>
                  {(idx + 1).toLocaleString("fa-IR")}
                </span>
                
                {/* Text Info */}
                <div className="flex-1 min-w-0">
                  <span className={`text-[16px] block line-clamp-2 whitespace-normal leading-relaxed ${ selectedPlaylistItem === idx ? "font-black text-primary-dark" : "font-bold text-text-heading" }`}>{item}</span>
                  <span className={`text-[14px] block mt-1 font-bold ${ selectedPlaylistItem === idx ? "text-accent-gold" : "text-text-muted" }`}>
                    {selectedPlaylistItem === idx ? "در حال پخش..." : "آماده پخش آرشیو"}
                  </span>
                </div>

                {/* Icon on the left */}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-250 ${ selectedPlaylistItem === idx ? "bg-accent-gold/20 text-accent-gold" : "bg-primary-dark/5 text-primary-dark group-hover:bg-primary-dark/10 group-hover:text-accent-gold" }`}>
                  {selectedPlaylistItem === idx && isPlaying ? (
                    <Pause className="w-5.5 h-5.5 animate-pulse fill-current" />
                  ) : (
                    <PlayCircle className="w-6 h-6" />
                  )}
                </div>
              </button>
            ))}

          </div>
        </div>

      </div>

    </div>
  );
}
