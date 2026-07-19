"use client";

import React, { useState } from "react";
import Link from "next/link";

// Local image paths downloaded from Figma
const imgRectangle = "/assets/d68d57586039b6720970b914b2f5b1b6255a8a81.png";
const imgMockMain = "/assets/c7bceff3953de3aa404ed2af60587646e2c9f5d2.png";
const imgRectangle1 = "/assets/07db6400931fdee8f77891d762b5296f0d9f3de0.png";
const imgRectangle2 = "/assets/99c3b9604d16523251a3201a63bb923575a2187b.png";
const imgRectangle3 = "/assets/bc0cb5049125724bd629de70ee9d4a80208d41ae.png";
const imgRectangle4 = "/assets/c4d4e81bcbdf185e28f6df4ccc4fcdb7a82f718d.png";
const imgBlocks = "/assets/bbe1fae4c402774a80fa476955c01dedb86c112f.svg";
const imgPlayCircle = "/assets/2890cb6194b4bba0665fee745cb2e29d5317a05a.svg";
const imgBrowserDots = "/assets/7e0143602a17fca7b64041f25d84289bc37ba93b.svg";
const imgMoreVertical = "/assets/741a4eac3083540afd7fc4200b24b6176b3e8b60.svg";
const imgCircleX = "/assets/3bbd9ad084ed508a5ec93a1a0f4ad223aec0d3d0.svg";
const imgShoppingBag = "/assets/a2995cc2f4965d28101cd2dc31a9b1a4b157eb86.svg";
const imgDog = "/assets/2216c0ea7c1bbdeb12ca4275440012a34a5bbf5c.svg";
const imgCircleUser = "/assets/fd904ca989cdbb7f6d5ce75c267a4ab58772da4f.svg";
const imgCircle = "/assets/77edf113552ed9af17bc0bfa1f66aeb773114b40.svg";
const imgCalendar = "/assets/0dbcfd4bc057d334a2b1ef083e3577b5f3915534.svg";
const imgChartNetwork = "/assets/bc07d28819e82532567e539be7430312e094611a.svg";
const imgBarChart = "/assets/080fd8ccd1c94685666628a1d8bd65e162c702fa.svg";
const imgCheck = "/assets/a767062f442407bf975605ec9a12fba7ce6c3353.svg";
const imgStar = "/assets/d2693e2ba4199c47f5c3edbb90431d271fd01084.svg";
const imgCheckCircle = "/assets/018fe52a300419647adbd1378b55e4836c136d1f.svg";
const imgGitBranch = "/assets/f8331c3f8350b7781a40c34e8d7fc9fb29debc60.svg";
const imgSlack = "/assets/0d0157ea28586808714c89aa04fddb1facbb749e.svg";
const imgFigma = "/assets/eab2cf178c8e8827319a5ddd7710f48ce45c0cad.svg";
const imgTriangle = "/assets/d05db09540090d161e2423d0a6f0bfb7bc2a8c56.svg";
const imgVideo = "/assets/7e9179755f73dbb277e7148f9a297c3117288c91.svg";
const imgMinusSquare = "/assets/5686894f5dd437dff628548ce4c2930f201c3f69.svg";
const imgPlus = "/assets/ec168aa2b92f1d164892d9063b5f03c20369767b.svg";
const imgBlocks1 = "/assets/50b334702cbec8ecdfacc539618a1617b363e6d2.svg";
const imgFacebook = "/assets/afdc3598049c8c97831c0cb713257f7a71c6f704.svg";
const imgTwitter = "/assets/2b54f890101e16ed867873f25acb5932acff9cb0.svg";
const imgLinkedin = "/assets/e884fcc65ffaacb2f78bd7ee0a19752e94ff69c8.svg";
const imgGithub = "/assets/2b59e9ef1800bba1181b072e94221387c7f6013a.svg";

export default function FlowdeskLandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="bg-white min-h-screen w-full flex flex-col items-center relative overflow-x-hidden font-sans" data-node-id="3:4" data-name="flowdesk-landing-page">
      
      {/* 1. Navigation Header */}
      <header className="bg-white border-[#ebecf0] border-b border-solid flex h-[80px] items-center justify-between px-6 lg:px-[120px] relative w-full z-50" data-node-id="3:5" data-name="navigation-header">
        <div className="flex gap-[8px] items-center relative shrink-0" data-node-id="3:6" data-name="logo">
          <div className="bg-[#0052cc] flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]" data-node-id="3:7" data-name="logo-icon">
            <div className="relative shrink-0 size-[18px]" data-node-id="3:413" data-name="blocks">
              <img alt="Logo Blocks" className="absolute block inset-0 max-w-none size-full" src={imgBlocks} />
            </div>
          </div>
          <p className="font-sans font-extrabold leading-[normal] not-italic relative shrink-0 text-[#091e42] text-[20px] whitespace-nowrap" data-node-id="3:9">
            FlowDesk
          </p>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex font-sans font-medium gap-[32px] items-center leading-[normal] not-italic relative shrink-0 text-[#42526e] text-[14px] whitespace-nowrap" data-node-id="3:10" data-name="nav-links">
          <Link href="#features" className="hover:text-[#0052cc] transition-colors">Features</Link>
          <Link href="#solutions" className="hover:text-[#0052cc] transition-colors">Solutions</Link>
          <Link href="#integrations" className="hover:text-[#0052cc] transition-colors">Integrations</Link>
          <Link href="#pricing" className="hover:text-[#0052cc] transition-colors">Pricing</Link>
          <Link href="#faq" className="hover:text-[#0052cc] transition-colors">Resources</Link>
        </nav>

        {/* Desktop Navigation Actions */}
        <div className="hidden md:flex gap-[16px] items-center relative shrink-0" data-node-id="3:16" data-name="nav-actions">
          <button className="font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[#42526e] text-[14px] whitespace-nowrap hover:text-[#0052cc] transition-colors" data-node-id="3:17">
            Sign in
          </button>
          <div className="bg-[#0052cc] flex items-center justify-center px-[20px] py-[12px] relative rounded-[4px] shrink-0 hover:bg-[#0747a6] cursor-pointer transition-colors" data-node-id="3:18" data-name="btn-primary">
            <p className="font-sans font-semibold leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="3:19">
              Try for free
            </p>
          </div>
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden flex flex-col justify-center items-center gap-1.5 w-8 h-8 rounded border border-gray-200 bg-white"
          aria-label="Toggle navigation menu"
        >
          <span className={`w-5 h-0.5 bg-gray-600 transition-all duration-300 ${mobileMenuOpen ? "transform rotate-45 translate-y-2" : ""}`}></span>
          <span className={`w-5 h-0.5 bg-gray-600 transition-all duration-300 ${mobileMenuOpen ? "opacity-0" : ""}`}></span>
          <span className={`w-5 h-0.5 bg-gray-600 transition-all duration-300 ${mobileMenuOpen ? "transform -rotate-45 -translate-y-2" : ""}`}></span>
        </button>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="absolute top-[80px] left-0 w-full bg-white border-b border-gray-200 shadow-xl flex flex-col p-6 gap-6 md:hidden z-50 transition-all">
            <Link href="#features" onClick={() => setMobileMenuOpen(false)} className="font-sans font-medium text-[#42526e] text-lg hover:text-[#0052cc]">Features</Link>
            <Link href="#solutions" onClick={() => setMobileMenuOpen(false)} className="font-sans font-medium text-[#42526e] text-lg hover:text-[#0052cc]">Solutions</Link>
            <Link href="#integrations" onClick={() => setMobileMenuOpen(false)} className="font-sans font-medium text-[#42526e] text-lg hover:text-[#0052cc]">Integrations</Link>
            <Link href="#pricing" onClick={() => setMobileMenuOpen(false)} className="font-sans font-medium text-[#42526e] text-lg hover:text-[#0052cc]">Pricing</Link>
            <Link href="#faq" onClick={() => setMobileMenuOpen(false)} className="font-sans font-medium text-[#42526e] text-lg hover:text-[#0052cc]">Resources</Link>
            <hr className="border-gray-100" />
            <div className="flex flex-col gap-4">
              <button className="font-sans font-semibold text-[#42526e] text-center text-lg hover:text-[#0052cc] py-2">
                Sign in
              </button>
              <div className="bg-[#0052cc] flex items-center justify-center py-3 rounded-[4px] hover:bg-[#0747a6] cursor-pointer transition-colors w-full">
                <p className="font-sans font-semibold text-sm text-white">
                  Try for free
                </p>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* 2. Hero Section */}
      <section className="bg-white flex flex-col gap-[40px] md:gap-[56px] items-center pb-[50px] md:pb-[96px] pt-12 md:pt-[80px] px-6 lg:px-[120px] relative w-full max-w-[1440px]" data-node-id="3:20" data-name="section-hero">
        <div className="flex flex-col gap-[20px] md:gap-[24px] items-center relative w-full max-w-4xl" data-node-id="3:21" data-name="hero-text-block">
          
          {/* Announcement Pill */}
          <div className="bg-[#e6fcf5] border border-[#36b37e] border-solid flex gap-[8px] items-center px-[12px] py-[6px] relative rounded-[20px] max-w-full" data-node-id="3:22" data-name="announcement-pill">
            <div className="bg-[#36b37e] flex items-start px-[6px] py-[2px] relative rounded-[10px] shrink-0" data-node-id="3:23" data-name="Frame">
              <p className="font-sans font-bold leading-[normal] not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap" data-node-id="3:24">
                NEW
              </p>
            </div>
            <p className="font-sans font-semibold leading-[normal] not-italic relative text-[#091e42] text-[11px] sm:text-[12px] truncate" data-node-id="3:25">
              Introducing FlowDesk Canvas — Infinite board mapping
            </p>
          </div>

          <h1 className="font-sans font-extrabold leading-[40px] sm:leading-[52px] md:leading-[62px] not-italic text-[#091e42] text-3xl sm:text-4xl md:text-[52px] text-center w-full max-w-3xl" data-node-id="3:26">
            Bring your teams, tasks, and tools together in FlowDesk
          </h1>
          <p className="font-sans font-normal leading-[24px] sm:leading-[28px] not-italic text-[#42526e] text-base sm:text-[18px] text-center w-full max-w-2xl" data-node-id="3:27">
            Coordinate complex projects, automate tedious workflows, and align distributed engineering and product teams on one central platform. Engineered to scale from startups to enterprises.
          </p>

          <div className="flex flex-col sm:flex-row gap-[16px] items-center relative w-full sm:w-auto mt-4" data-node-id="3:28" data-name="hero-actions">
            <div className="bg-[#0052cc] flex items-center justify-center px-[20px] py-[12px] relative rounded-[4px] w-full sm:w-auto hover:bg-[#0747a6] cursor-pointer transition-colors" data-node-id="3:29" data-name="btn-primary">
              <p className="font-sans font-semibold leading-[20px] not-italic text-[14px] text-white whitespace-nowrap" data-node-id="3:30">
                Get started for free
              </p>
            </div>
            <div className="bg-transparent border border-[#dfe1e6] border-solid flex gap-[8px] items-center justify-center px-[20px] py-[12px] relative rounded-[4px] w-full sm:w-auto hover:bg-gray-50 cursor-pointer transition-colors" data-node-id="3:31" data-name="btn-ghost">
              <div className="relative shrink-0 size-[16px]" data-node-id="3:407" data-name="play-circle">
                <img alt="Play Circle" className="absolute block inset-0 max-w-none size-full" src={imgPlayCircle} />
              </div>
              <p className="font-sans font-semibold leading-[20px] not-italic text-[#091e42] text-[14px] whitespace-nowrap" data-node-id="3:33">
                Watch dynamic demo
              </p>
            </div>
          </div>
        </div>

        {/* Hero Screenshot Frame */}
        <div className="bg-[#f4f5f7] border border-[#dfe1e6] border-solid p-2 sm:p-[16px] relative rounded-[8px] w-full max-w-5xl shadow-[0px_16px_16px_rgba(0,0,0,0.06)] aspect-[1200/560] overflow-hidden" data-node-id="3:34" data-name="hero-screenshot-wrapper">
          <div className="bg-white flex flex-col h-full items-start overflow-hidden relative rounded-[6px] w-full" data-node-id="3:35" data-name="mockup-browser-frame">
            
            {/* Browser header */}
            <div className="bg-[#fafbfc] border-b border-[#ebecf0] flex h-[36px] sm:h-[48px] items-center justify-between px-3 sm:px-[16px] relative w-full shrink-0" data-node-id="3:36" data-name="browser-header">
              <div className="h-[6px] sm:h-[10px] relative w-[28px] sm:w-[42px]" data-node-id="3:37" data-name="browser-dots">
                <img alt="Dots" className="absolute block inset-0 max-w-none size-full" src={imgBrowserDots} />
              </div>
              <div className="bg-[#f4f5f7] flex h-[20px] sm:h-[28px] items-center px-[8px] sm:px-[12px] relative rounded-[4px] w-[50%] max-w-[400px] shrink-0" data-node-id="3:41" data-name="browser-url">
                <p className="font-sans font-normal leading-[normal] not-italic text-[#7a869a] text-[8px] sm:text-[11px] truncate w-full" data-node-id="3:42">
                  workspace.flowdesk.com/projects/atlassian-integration
                </p>
              </div>
              <div className="relative size-[14px] sm:size-[20px]" data-node-id="3:410" data-name="more-vertical">
                <img alt="More" className="absolute block inset-0 max-w-none size-full" src={imgMoreVertical} />
              </div>
            </div>

            {/* Browser content */}
            <div className="flex h-full w-full items-start relative overflow-hidden" data-node-id="3:44" data-name="browser-content">
              {/* Mock Sidebar */}
              <div className="bg-[#fafbfc] border-r border-[#ebecf0] hidden sm:flex flex-col gap-4 h-full items-start p-3 lg:p-[16px] w-[160px] lg:w-[220px] shrink-0" data-node-id="3:45" data-name="mock-sidebar">
                <div className="flex gap-[8px] items-center relative shrink-0" data-node-id="3:46" data-name="mock-user">
                  <div className="relative rounded-[16px] shrink-0 size-[28px] lg:size-[32px] overflow-hidden" data-node-id="3:47" data-name="Rectangle">
                    <img alt="User avatar" className="absolute inset-0 max-w-none object-cover size-full" src={imgRectangle} />
                  </div>
                  <div className="flex flex-col items-start leading-[normal] not-italic relative shrink-0 whitespace-nowrap" data-node-id="3:48" data-name="Frame">
                    <p className="font-sans font-semibold text-[#091e42] text-[10px] lg:text-[12px]" data-node-id="3:49">
                      FlowDesk Design
                    </p>
                    <p className="font-sans font-normal text-[#7a869a] text-[8px] lg:text-[10px]" data-node-id="3:50">
                      Global Team
                    </p>
                  </div>
                </div>
                
                {/* Mock Menu */}
                <div className="flex flex-col gap-[12px] items-start relative w-full" data-node-id="3:51" data-name="mock-menu">
                  <div className="flex gap-[8px] items-center relative w-full" data-node-id="3:52">
                    <div className="bg-[#dfe1e6] rounded-[3px] size-[12px] lg:size-[14px] shrink-0" data-node-id="3:53" />
                    <p className="font-sans font-normal text-[#42526e] text-[10px] lg:text-[12px]" data-node-id="3:54">Timeline</p>
                  </div>
                  <div className="flex gap-[8px] items-center relative w-full" data-node-id="3:55">
                    <div className="bg-[#dfe1e6] rounded-[3px] size-[12px] lg:size-[14px] shrink-0" data-node-id="3:56" />
                    <p className="font-sans font-normal text-[#42526e] text-[10px] lg:text-[12px]" data-node-id="3:57">Backlog</p>
                  </div>
                  <div className="flex gap-[8px] items-center relative w-full" data-node-id="3:58">
                    <div className="bg-[#0052cc] rounded-[3px] size-[12px] lg:size-[14px] shrink-0" data-node-id="3:59" />
                    <p className="font-sans font-semibold text-[#0052cc] text-[10px] lg:text-[12px]" data-node-id="3:60">Kanban Board</p>
                  </div>
                  <div className="flex gap-[8px] items-center relative w-full" data-node-id="3:61">
                    <div className="bg-[#dfe1e6] rounded-[3px] size-[12px] lg:size-[14px] shrink-0" data-node-id="3:62" />
                    <p className="font-sans font-normal text-[#42526e] text-[10px] lg:text-[12px]" data-node-id="3:63">Documents</p>
                  </div>
                  <div className="flex gap-[8px] items-center relative w-full" data-node-id="3:64">
                    <div className="bg-[#dfe1e6] rounded-[3px] size-[12px] lg:size-[14px] shrink-0" data-node-id="3:65" />
                    <p className="font-sans font-normal text-[#42526e] text-[10px] lg:text-[12px]" data-node-id="3:66">Automation</p>
                  </div>
                </div>
              </div>

              {/* Main Content Mock Image */}
              <div className="flex-1 h-full relative" data-node-id="3:67" data-name="mock-main">
                <img alt="Browser App Preview" className="absolute inset-0 max-w-none object-cover size-full" src={imgMockMain} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Trusted By Section */}
      <section className="bg-[#f4f5f7] border-y border-[#dfe1e6] flex flex-col gap-[24px] items-center px-6 lg:px-[120px] py-[48px] w-full" data-node-id="3:68" data-name="section-trusted-by">
        <p className="font-sans font-bold leading-[normal] text-[#7a869a] text-[12px] uppercase text-center" data-node-id="3:69">
          Trusted by over 150,000 scaling product teams worldwide
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:flex md:flex-row items-center justify-center md:justify-between gap-6 md:gap-12 w-full max-w-[1200px]" data-node-id="3:70" data-name="logo-row">
          
          <div className="flex gap-[8px] items-center opacity-60 justify-center shrink-0" data-node-id="3:71" data-name="logo-Canva">
            <div className="relative shrink-0 size-[24px]" data-node-id="3:581" data-name="circle-x">
              <img alt="Canva Icon" className="absolute block inset-0 max-w-none size-full" src={imgCircleX} />
            </div>
            <p className="font-sans font-bold text-[#091e42] text-[18px] whitespace-nowrap" data-node-id="3:73">Canva</p>
          </div>
          
          <div className="flex gap-[8px] items-center opacity-60 justify-center shrink-0" data-node-id="3:74" data-name="logo-Shopify">
            <div className="relative shrink-0 size-[24px]" data-node-id="3:503" data-name="shopping-bag">
              <img alt="Shopify Icon" className="absolute block inset-0 max-w-none size-full" src={imgShoppingBag} />
            </div>
            <p className="font-sans font-bold text-[#091e42] text-[18px] whitespace-nowrap" data-node-id="3:76">Shopify</p>
          </div>
          
          <div className="flex gap-[8px] items-center opacity-60 justify-center shrink-0" data-node-id="3:77" data-name="logo-Snyk">
            <div className="relative shrink-0 size-[24px]" data-node-id="3:449" data-name="dog">
              <img alt="Snyk Icon" className="absolute block inset-0 max-w-none size-full" src={imgDog} />
            </div>
            <p className="font-sans font-bold text-[#091e42] text-[18px] whitespace-nowrap" data-node-id="3:79">Snyk</p>
          </div>
          
          <div className="flex gap-[8px] items-center opacity-60 justify-center shrink-0" data-node-id="3:80" data-name="logo-Reddit">
            <div className="relative shrink-0 size-[24px]" data-node-id="3:446" data-name="circle-user">
              <img alt="Reddit Icon" className="absolute block inset-0 max-w-none size-full" src={imgCircleUser} />
            </div>
            <p className="font-sans font-bold text-[#091e42] text-[18px] whitespace-nowrap" data-node-id="3:82">Reddit</p>
          </div>
          
          <div className="flex gap-[8px] items-center opacity-60 justify-center col-span-2 sm:col-span-1 shrink-0" data-node-id="3:83" data-name="logo-Intercom">
            <div className="relative shrink-0 size-[24px]" data-node-id="3:416" data-name="circle">
              <img alt="Intercom Icon" className="absolute block inset-0 max-w-none size-full" src={imgCircle} />
            </div>
            <p className="font-sans font-bold text-[#091e42] text-[18px] whitespace-nowrap" data-node-id="3:85">Intercom</p>
          </div>
        </div>
      </section>

      {/* 4. Features Section */}
      <section id="features" className="bg-white flex flex-col gap-[48px] md:gap-[56px] items-center px-6 lg:px-[120px] py-[70px] md:py-[96px] w-full max-w-[1440px]" data-node-id="3:86" data-name="section-features">
        <div className="flex flex-col gap-[12px] items-center w-full max-w-[1200px]" data-node-id="3:87" data-name="section-header">
          <p className="font-sans font-bold text-[#0052cc] text-[12px] uppercase text-center" data-node-id="3:88">
            Robust Capabilities
          </p>
          <h2 className="font-sans font-bold leading-[36px] sm:leading-[44px] text-[#091e42] text-2xl sm:text-[36px] text-center" data-node-id="3:89">
            Features engineered for modern execution
          </h2>
          <p className="font-sans font-normal leading-[24px] sm:leading-[26px] text-[#42526e] text-sm sm:text-[16px] text-center max-w-[720px]" data-node-id="3:90">
            Everything you need to deliver high-quality products on schedule without the coordination overhead.
          </p>
        </div>

        {/* Feature Cards Row */}
        <div className="flex flex-col md:flex-row gap-[24px] lg:gap-[32px] items-stretch justify-center w-full max-w-[1200px]" data-node-id="3:91" data-name="features-row">
          
          {/* Feature 0 */}
          <div className="bg-white border border-[#ebecf0] border-solid flex-1 flex flex-col gap-[24px] items-start p-6 lg:p-[32px] rounded-[8px] shadow-[0px_4px_6px_rgba(9,30,66,0.03)] hover:shadow-md transition-shadow" data-node-id="3:92" data-name="feature-card-0">
            <div className="bg-[#e6fcf5] flex flex-col items-center justify-center relative rounded-[24px] size-[48px] shrink-0" data-node-id="3:93" data-name="icon-circle">
              <div className="relative size-[24px]" data-node-id="3:557" data-name="calendar">
                <img alt="Calendar Icon" className="absolute block inset-0 max-w-none size-full" src={imgCalendar} />
              </div>
            </div>
            <div className="flex flex-col gap-[12px] items-start w-full" data-node-id="3:95" data-name="feature-card-text">
              <h3 className="font-sans font-bold text-[#091e42] text-[18px] lg:text-[20px] w-full" data-node-id="3:96">
                Interactive Timelines
              </h3>
              <p className="font-sans font-normal leading-[22px] text-[#42526e] text-[14px] w-full" data-node-id="3:97">
                Visualize overlapping project schedules, dependencies, and launch sequences in a clean Gantt-style timeline synced with your backlogs.
              </p>
            </div>
          </div>

          {/* Feature 1 */}
          <div className="bg-white border border-[#ebecf0] border-solid flex-1 flex flex-col gap-[24px] items-start p-6 lg:p-[32px] rounded-[8px] shadow-[0px_4px_6px_rgba(9,30,66,0.03)] hover:shadow-md transition-shadow" data-node-id="3:98" data-name="feature-card-1">
            <div className="bg-[#e6fcf5] flex flex-col items-center justify-center relative rounded-[24px] size-[48px] shrink-0" data-node-id="3:99" data-name="icon-circle">
              <div className="relative size-[24px]" data-node-id="3:506" data-name="chart-network">
                <img alt="Automations Icon" className="absolute block inset-0 max-w-none size-full" src={imgChartNetwork} />
              </div>
            </div>
            <div className="flex flex-col gap-[12px] items-start w-full" data-node-id="3:101" data-name="feature-card-text">
              <h3 className="font-sans font-bold text-[#091e42] text-[18px] lg:text-[20px] w-full" data-node-id="3:102">
                Powerful Automations
              </h3>
              <p className="font-sans font-normal leading-[22px] text-[#42526e] text-[14px] w-full" data-node-id="3:103">
                Save hours of repetitive work. Build custom rule-based triggers to assign tasks, send Slack alerts, and advance work-stages automatically.
              </p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="bg-white border border-[#ebecf0] border-solid flex-1 flex flex-col gap-[24px] items-start p-6 lg:p-[32px] rounded-[8px] shadow-[0px_4px_6px_rgba(9,30,66,0.03)] hover:shadow-md transition-shadow" data-node-id="3:104" data-name="feature-card-2">
            <div className="bg-[#e6fcf5] flex flex-col items-center justify-center relative rounded-[24px] size-[48px] shrink-0" data-node-id="3:105" data-name="icon-circle">
              <div className="relative size-[24px]" data-node-id="3:443" data-name="bar-chart">
                <img alt="Reporting Icon" className="absolute block inset-0 max-w-none size-full" src={imgBarChart} />
              </div>
            </div>
            <div className="flex flex-col gap-[12px] items-start w-full" data-node-id="3:107" data-name="feature-card-text">
              <h3 className="font-sans font-bold text-[#091e42] text-[18px] lg:text-[20px] w-full" data-node-id="3:108">
                Velocity Reporting
              </h3>
              <p className="font-sans font-normal leading-[22px] text-[#42526e] text-[14px] w-full" data-node-id="3:109">
                Track real-time sprint burn-down, scope creep, and resource allocation. Build custom SQL or visual reporting dashboards natively.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Spotlight Section */}
      <section id="solutions" className="bg-[#f4f5f7] flex flex-col lg:flex-row gap-[48px] lg:gap-[64px] items-center px-6 lg:px-[120px] py-[70px] md:py-[96px] w-full max-w-[1440px]" data-node-id="3:110" data-name="section-spotlight">
        <div className="flex-1 flex flex-col gap-[32px] items-start w-full" data-node-id="3:111" data-name="spotlight-text-block">
          <div className="flex flex-col gap-[12px] items-start w-full" data-node-id="3:112" data-name="section-header">
            <p className="font-sans font-bold text-[#0052cc] text-[12px] uppercase w-full" data-node-id="3:113">
              Advanced Collaboration
            </p>
            <h2 className="font-sans font-bold leading-[36px] sm:leading-[44px] text-[#091e42] text-2xl sm:text-[36px] w-full" data-node-id="3:114">
              Consolidate async communications with interactive Docs
            </h2>
            <p className="font-sans font-normal leading-[24px] sm:leading-[26px] text-[#42526e] text-sm sm:text-[16px] w-full" data-node-id="3:115">
              Stop losing decisions in fragmented chat channels. FlowDesk Docs integrates real-time team editing, inline task creation, and dynamic database embedding directly inside your workspace.
            </p>
          </div>

          {/* Checklist */}
          <div className="flex flex-col gap-[16px] items-start w-full" data-node-id="3:116" data-name="checklist">
            <div className="flex gap-[12px] items-center w-full" data-node-id="3:117">
              <div className="bg-[#e3fcef] flex items-center justify-center relative rounded-[10px] shrink-0 size-[20px]" data-node-id="3:118">
                <div className="relative size-[12px]" data-node-id="3:425" data-name="check">
                  <img alt="Check" className="absolute block inset-0 max-w-none size-full" src={imgCheck} />
                </div>
              </div>
              <p className="font-sans font-medium text-[#091e42] text-[14px]" data-node-id="3:120">
                Real-time co-authoring with nested workspace folders
              </p>
            </div>
            <div className="flex gap-[12px] items-center w-full" data-node-id="3:121">
              <div className="bg-[#e3fcef] flex items-center justify-center relative rounded-[10px] shrink-0 size-[20px]" data-node-id="3:122">
                <div className="relative size-[12px]" data-node-id="3:428" data-name="check">
                  <img alt="Check" className="absolute block inset-0 max-w-none size-full" src={imgCheck} />
                </div>
              </div>
              <p className="font-sans font-medium text-[#091e42] text-[14px]" data-node-id="3:124">
                Embed dynamic task boards and live velocity charts into docs
              </p>
            </div>
            <div className="flex gap-[12px] items-center w-full" data-node-id="3:125">
              <div className="bg-[#e3fcef] flex items-center justify-center relative rounded-[10px] shrink-0 size-[20px]" data-node-id="3:126">
                <div className="relative size-[12px]" data-node-id="3:431" data-name="check">
                  <img alt="Check" className="absolute block inset-0 max-w-none size-full" src={imgCheck} />
                </div>
              </div>
              <p className="font-sans font-medium text-[#091e42] text-[14px]" data-node-id="3:128">
                Instantly convert inline comment text to trackable backlog tasks
              </p>
            </div>
          </div>

          <div className="bg-[#0052cc] flex items-center justify-center px-[20px] py-[12px] rounded-[4px] hover:bg-[#0747a6] cursor-pointer transition-colors" data-node-id="3:129" data-name="btn-primary">
            <p className="font-sans font-semibold text-[14px] text-white whitespace-nowrap" data-node-id="3:130">
              Explore FlowDesk Docs
            </p>
          </div>
        </div>

        {/* Visual wrapper */}
        <div className="flex-1 w-full bg-white border border-[#dfe1e6] flex flex-col h-[280px] sm:h-[480px] overflow-hidden rounded-[8px] shadow-[0px_8px_24px_0px_rgba(9,30,66,0.06)]" data-node-id="3:131" data-name="spotlight-visual-wrapper">
          <div className="h-full relative w-full" data-node-id="3:132" data-name="Rectangle">
            <img alt="Collaboration Visual Mock" className="absolute inset-0 max-w-none object-cover size-full" src={imgRectangle1} />
          </div>
        </div>
      </section>

      {/* 6. Metrics Section */}
      <section className="bg-white border-y border-[#ebecf0] flex items-center justify-center px-6 lg:px-[120px] py-[72px] w-full max-w-[1440px]" data-node-id="3:133" data-name="section-metrics">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 items-center justify-between w-full max-w-[1200px]" data-node-id="3:134" data-name="metrics-container">
          
          <div className="flex flex-col gap-[12px] items-center relative" data-node-id="3:135" data-name="stat-column-0">
            <p className="font-sans font-extrabold leading-[56px] text-[#0052cc] text-3xl sm:text-[48px]" data-node-id="3:136">
              40%
            </p>
            <p className="font-sans font-semibold leading-[normal] text-[#42526e] text-xs sm:text-[14px] text-center" data-node-id="3:137">
              Decrease in cycle time
            </p>
          </div>
          
          <div className="flex flex-col gap-[12px] items-center relative" data-node-id="3:138" data-name="stat-column-1">
            <p className="font-sans font-extrabold leading-[56px] text-[#0052cc] text-3xl sm:text-[48px]" data-node-id="3:139">
              10M+
            </p>
            <p className="font-sans font-semibold leading-[normal] text-[#42526e] text-xs sm:text-[14px] text-center" data-node-id="3:140">
              Productive tasks completed
            </p>
          </div>
          
          <div className="flex flex-col gap-[12px] items-center relative" data-node-id="3:141" data-name="stat-column-2">
            <p className="font-sans font-extrabold leading-[56px] text-[#0052cc] text-3xl sm:text-[48px]" data-node-id="3:142">
              99.99%
            </p>
            <p className="font-sans font-semibold leading-[normal] text-[#42526e] text-xs sm:text-[14px] text-center" data-node-id="3:143">
              Enterprise SLA uptime
            </p>
          </div>
          
          <div className="flex flex-col gap-[12px] items-center relative" data-node-id="3:144" data-name="stat-column-3">
            <p className="font-sans font-extrabold leading-[56px] text-[#0052cc] text-3xl sm:text-[48px]" data-node-id="3:145">
              150K+
            </p>
            <p className="font-sans font-semibold leading-[normal] text-[#42526e] text-xs sm:text-[14px] text-center" data-node-id="3:146">
              Active global collaborators
            </p>
          </div>

        </div>
      </section>

      {/* 7. Testimonials Section */}
      <section className="bg-[#f4f5f7] flex flex-col gap-[48px] md:gap-[56px] items-center px-6 lg:px-[120px] py-[70px] md:py-[96px] w-full max-w-[1440px]" data-node-id="3:147" data-name="section-testimonials">
        <div className="flex flex-col gap-[12px] items-center w-full max-w-[1200px]" data-node-id="3:148" data-name="section-header">
          <p className="font-sans font-bold text-[#0052cc] text-[12px] uppercase text-center" data-node-id="3:149">
            Success Stories
          </p>
          <h2 className="font-sans font-bold leading-[36px] sm:leading-[44px] text-[#091e42] text-2xl sm:text-[36px] text-center" data-node-id="3:150">
            Loved by teams delivering outstanding software
          </h2>
          <p className="font-sans font-normal leading-[24px] sm:leading-[26px] text-[#42526e] text-sm sm:text-[16px] text-center max-w-[720px]" data-node-id="3:151">
            Here is why project managers, engineering leaders, and founders choose FlowDesk to run their daily operations.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="flex flex-col lg:flex-row gap-[24px] items-stretch justify-center w-full max-w-[1200px]" data-node-id="3:152" data-name="testimonials-row">
          
          {/* Card 0 */}
          <div className="bg-white border border-[#ebecf0] border-solid flex-1 flex flex-col gap-[24px] justify-between p-6 lg:p-[32px] rounded-[8px] shadow-[0px_4px_8px_rgba(9,30,66,0.02)]" data-node-id="3:153" data-name="testimonial-card-0">
            <div className="flex flex-col gap-6">
              <div className="flex gap-[4px] items-start relative shrink-0" data-node-id="3:154" data-name="stars">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="relative size-[14px]" data-node-id="3:455" data-name="star">
                    <img alt="Star" className="absolute block inset-0 max-w-none size-full" src={imgStar} />
                  </div>
                ))}
              </div>
              <p className="font-sans font-normal leading-[24px] text-[#091e42] text-[15px]">
                &quot;FlowDesk revolutionized our engineering handoffs. We consolidated Jira, Notion, and Slack planning threads into one robust repository. Cycle time dropped on week one.&quot;
              </p>
            </div>
            
            <div className="flex gap-[12px] items-center mt-6" data-node-id="3:161" data-name="author-block">
              <div className="relative rounded-[20px] shrink-0 size-[40px] overflow-hidden" data-node-id="3:162" data-name="Rectangle">
                <img alt="Sarah Jenkins" className="absolute inset-0 max-w-none object-cover size-full" src={imgRectangle2} />
              </div>
              <div className="flex flex-col gap-[2px] items-start leading-[normal] not-italic relative shrink-0 whitespace-nowrap" data-node-id="3:163" data-name="Frame">
                <p className="font-sans font-bold text-[#091e42] text-[14px]" data-node-id="3:164">Sarah Jenkins</p>
                <p className="font-sans font-normal text-[#42526e] text-[12px]" data-node-id="3:165">VP of Product, FinTech Scaleup</p>
              </div>
            </div>
          </div>

          {/* Card 1 */}
          <div className="bg-white border border-[#ebecf0] border-solid flex-1 flex flex-col gap-[24px] justify-between p-6 lg:p-[32px] rounded-[8px] shadow-[0px_4px_8px_rgba(9,30,66,0.02)]" data-node-id="3:166" data-name="testimonial-card-1">
            <div className="flex flex-col gap-6">
              <div className="flex gap-[4px] items-start relative shrink-0" data-node-id="3:167" data-name="stars">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="relative size-[14px]" data-node-id="3:470" data-name="star">
                    <img alt="Star" className="absolute block inset-0 max-w-none size-full" src={imgStar} />
                  </div>
                ))}
              </div>
              <p className="font-sans font-normal leading-[24px] text-[#091e42] text-[15px]">
                &quot;The timeline engine and customizable backlog states are exceptionally flexible. Our globally distributed design team is finally in lockstep with the core platform engineers.&quot;
              </p>
            </div>
            
            <div className="flex gap-[12px] items-center mt-6" data-node-id="3:174" data-name="author-block">
              <div className="relative rounded-[20px] shrink-0 size-[40px] overflow-hidden" data-node-id="3:175" data-name="Rectangle">
                <img alt="Marcus Vance" className="absolute inset-0 max-w-none object-cover size-full" src={imgRectangle3} />
              </div>
              <div className="flex flex-col gap-[2px] items-start leading-[normal] not-italic relative shrink-0 whitespace-nowrap" data-node-id="3:176" data-name="Frame">
                <p className="font-sans font-bold text-[#091e42] text-[14px]" data-node-id="3:177">Marcus Vance</p>
                <p className="font-sans font-normal text-[#42526e] text-[12px]" data-node-id="3:178">Lead Systems Designer, Design Studio</p>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white border border-[#ebecf0] border-solid flex-1 flex flex-col gap-[24px] justify-between p-6 lg:p-[32px] rounded-[8px] shadow-[0px_4px_8px_rgba(9,30,66,0.02)]" data-node-id="3:179" data-name="testimonial-card-2">
            <div className="flex flex-col gap-6">
              <div className="flex gap-[4px] items-start relative shrink-0" data-node-id="3:180" data-name="stars">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="relative size-[14px]" data-node-id="3:485" data-name="star">
                    <img alt="Star" className="absolute block inset-0 max-w-none size-full" src={imgStar} />
                  </div>
                ))}
              </div>
              <p className="font-sans font-normal leading-[24px] text-[#091e42] text-[15px]">
                &quot;Automations are dead-simple to configure. We save about 12 engineering coordination hours every week simply by letting FlowDesk handle task transition routing.&quot;
              </p>
            </div>
            
            <div className="flex gap-[12px] items-center mt-6" data-node-id="3:187" data-name="author-block">
              <div className="relative rounded-[20px] shrink-0 size-[40px] overflow-hidden" data-node-id="3:188" data-name="Rectangle">
                <img alt="Elena Rostov" className="absolute inset-0 max-w-none object-cover size-full" src={imgRectangle4} />
              </div>
              <div className="flex flex-col gap-[2px] items-start leading-[normal] not-italic relative shrink-0 whitespace-nowrap" data-node-id="3:189" data-name="Frame">
                <p className="font-sans font-bold text-[#091e42] text-[14px]" data-node-id="3:190">Elena Rostov</p>
                <p className="font-sans font-normal text-[#42526e] text-[12px]" data-node-id="3:191">Chief Technology Officer, LogiCorp</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 8. Pricing Section */}
      <section id="pricing" className="bg-white flex flex-col gap-[48px] md:gap-[56px] items-center px-6 lg:px-[120px] py-[70px] md:py-[96px] w-full max-w-[1440px]" data-node-id="3:192" data-name="section-pricing">
        <div className="flex flex-col gap-[12px] items-center w-full max-w-[1200px]" data-node-id="3:193" data-name="section-header">
          <p className="font-sans font-bold text-[#0052cc] text-[12px] uppercase text-center" data-node-id="3:194">
            Predictable Plans
          </p>
          <h2 className="font-sans font-bold leading-[36px] sm:leading-[44px] text-[#091e42] text-2xl sm:text-[36px] text-center" data-node-id="3:195">
            Scalable pricing built for every stage of growth
          </h2>
          <p className="font-sans font-normal leading-[24px] sm:leading-[26px] text-[#42526e] text-sm sm:text-[16px] text-center max-w-[720px]" data-node-id="3:196">
            Choose the tier that fits your workflow. Start free, scale as your team expands. No credit card required to start.
          </p>
        </div>

        {/* Pricing Cards row */}
        <div className="flex flex-col lg:flex-row gap-[24px] items-stretch justify-center w-full max-w-[1200px]" data-node-id="3:197" data-name="pricing-row">
          
          {/* Free Card */}
          <div className="bg-white border border-[#dfe1e6] border-solid flex-1 flex flex-col gap-[32px] justify-between p-8 rounded-[8px]" data-node-id="3:198" data-name="pricing-card-free">
            <div className="flex flex-col gap-[32px]">
              <div className="flex flex-col gap-[16px] items-start w-full" data-node-id="3:199" data-name="tier-header">
                <p className="font-sans font-bold text-[#091e42] text-[20px]" data-node-id="3:201">
                  Free
                </p>
                <p className="font-sans font-normal leading-[20px] text-[#42526e] text-[14px]">
                  Perfect for personal planning and small startup teams getting started.
                </p>
              </div>
              <div className="flex gap-[4px] items-baseline leading-[normal] not-italic w-full" data-node-id="3:203" data-name="price-block">
                <p className="font-sans font-extrabold text-[#091e42] text-[40px]" data-node-id="3:204">$0</p>
                <p className="font-sans font-semibold text-[#42526e] text-[14px]" data-node-id="3:205">/ user / month</p>
              </div>
              <div className="flex flex-col gap-[12px] items-start w-full" data-node-id="3:206" data-name="features-list">
                <div className="flex gap-[10px] items-center w-full" data-node-id="3:207">
                  <div className="relative size-[14px] shrink-0" data-node-id="3:509" data-name="check-circle">
                    <img alt="Check Circle" className="absolute block inset-0 max-w-none size-full" src={imgCheckCircle} />
                  </div>
                  <p className="font-sans font-medium text-[#091e42] text-[13px]" data-node-id="3:209">Up to 10 project boards</p>
                </div>
                <div className="flex gap-[10px] items-center w-full" data-node-id="3:210">
                  <div className="relative size-[14px] shrink-0" data-node-id="3:512" data-name="check-circle">
                    <img alt="Check Circle" className="absolute block inset-0 max-w-none size-full" src={imgCheckCircle} />
                  </div>
                  <p className="font-sans font-medium text-[#091e42] text-[13px]" data-node-id="3:212">Standard Kanban &amp; Timelines</p>
                </div>
                <div className="flex gap-[10px] items-center w-full" data-node-id="3:213">
                  <div className="relative size-[14px] shrink-0" data-node-id="3:515" data-name="check-circle">
                    <img alt="Check Circle" className="absolute block inset-0 max-w-none size-full" src={imgCheckCircle} />
                  </div>
                  <p className="font-sans font-medium text-[#091e42] text-[13px]" data-node-id="3:215">FlowDesk Docs (Lite)</p>
                </div>
                <div className="flex gap-[10px] items-center w-full" data-node-id="3:216">
                  <div className="relative size-[14px] shrink-0" data-node-id="3:518" data-name="check-circle">
                    <img alt="Check Circle" className="absolute block inset-0 max-w-none size-full" src={imgCheckCircle} />
                  </div>
                  <p className="font-sans font-medium text-[#091e42] text-[13px]" data-node-id="3:218">Basic email support</p>
                </div>
              </div>
            </div>
            
            <button className="bg-[#f4f5f7] border border-[#dfe1e6] border-solid flex items-center justify-center py-[12px] rounded-[4px] w-full hover:bg-gray-100 transition-colors font-sans font-semibold text-[#091e42] text-[14px]" data-node-id="3:219" data-name="tier-cta">
              Get started
            </button>
          </div>

          {/* Standard Card */}
          <div className="bg-white border-2 border-[#0052cc] border-solid flex-1 flex flex-col gap-[32px] justify-between p-8 rounded-[8px] shadow-[0px_8px_12px_rgba(0,82,204,0.1)] relative" data-node-id="3:221" data-name="pricing-card-standard">
            <div className="flex flex-col gap-[32px]">
              <div className="flex flex-col gap-[16px] items-start w-full" data-node-id="3:222" data-name="tier-header">
                <div className="flex items-center justify-between w-full" data-node-id="3:223">
                  <p className="font-sans font-bold text-[#091e42] text-[20px]" data-node-id="3:224">Standard</p>
                  <div className="bg-[#e6f0ff] flex items-center px-[10px] py-[4px] rounded-[12px]" data-node-id="3:225" data-name="Frame">
                    <p className="font-sans font-bold text-[#0052cc] text-[11px] uppercase" data-node-id="3:226">POPULAR</p>
                  </div>
                </div>
                <p className="font-sans font-normal leading-[20px] text-[#42526e] text-[14px]">
                  Engineered for scaling engineering and product teams coordinating multi-epic initiatives.
                </p>
              </div>
              <div className="flex gap-[4px] items-baseline leading-[normal] not-italic w-full" data-node-id="3:228" data-name="price-block">
                <p className="font-sans font-extrabold text-[#091e42] text-[40px]" data-node-id="3:229">$7.50</p>
                <p className="font-sans font-semibold text-[#42526e] text-[14px]" data-node-id="3:230">/ user / month</p>
              </div>
              <div className="flex flex-col gap-[12px] items-start w-full" data-node-id="3:231" data-name="features-list">
                <div className="flex gap-[10px] items-center w-full" data-node-id="3:232">
                  <div className="relative size-[14px] shrink-0" data-node-id="3:521" data-name="check-circle">
                    <img alt="Check" className="absolute block inset-0 max-w-none size-full" src={imgCheckCircle} />
                  </div>
                  <p className="font-sans font-medium text-[#091e42] text-[13px]" data-node-id="3:234">Unlimited project boards</p>
                </div>
                <div className="flex gap-[10px] items-center w-full" data-node-id="3:235">
                  <div className="relative size-[14px] shrink-0" data-node-id="3:524" data-name="check-circle">
                    <img alt="Check" className="absolute block inset-0 max-w-none size-full" src={imgCheckCircle} />
                  </div>
                  <p className="font-sans font-medium text-[#091e42] text-[13px]" data-node-id="3:237">Advanced Timelines &amp; Gantt</p>
                </div>
                <div className="flex gap-[10px] items-center w-full" data-node-id="3:238">
                  <div className="relative size-[14px] shrink-0" data-node-id="3:527" data-name="check-circle">
                    <img alt="Check" className="absolute block inset-0 max-w-none size-full" src={imgCheckCircle} />
                  </div>
                  <p className="font-sans font-medium text-[#091e42] text-[13px]" data-node-id="3:240">Full FlowDesk Docs &amp; Integrations</p>
                </div>
                <div className="flex gap-[10px] items-center w-full" data-node-id="3:241">
                  <div className="relative size-[14px] shrink-0" data-node-id="3:530" data-name="check-circle">
                    <img alt="Check" className="absolute block inset-0 max-w-none size-full" src={imgCheckCircle} />
                  </div>
                  <p className="font-sans font-medium text-[#091e42] text-[13px]" data-node-id="3:243">Custom automation rules</p>
                </div>
                <div className="flex gap-[10px] items-center w-full" data-node-id="3:244">
                  <div className="relative size-[14px] shrink-0" data-node-id="3:533" data-name="check-circle">
                    <img alt="Check" className="absolute block inset-0 max-w-none size-full" src={imgCheckCircle} />
                  </div>
                  <p className="font-sans font-medium text-[#091e42] text-[13px]" data-node-id="3:246">Priority business-hours support</p>
                </div>
              </div>
            </div>
            
            <button className="bg-[#0052cc] flex items-center justify-center py-[12px] rounded-[4px] w-full hover:bg-[#0747a6] transition-colors font-sans font-semibold text-white text-[14px]" data-node-id="3:247" data-name="tier-cta">
              Try Standard free
            </button>
          </div>

          {/* Premium Card */}
          <div className="bg-white border border-[#dfe1e6] border-solid flex-1 flex flex-col gap-[32px] justify-between p-8 rounded-[8px]" data-node-id="3:249" data-name="pricing-card-premium">
            <div className="flex flex-col gap-[32px]">
              <div className="flex flex-col gap-[16px] items-start w-full" data-node-id="3:250" data-name="tier-header">
                <p className="font-sans font-bold text-[#091e42] text-[20px]" data-node-id="3:252">Premium</p>
                <p className="font-sans font-normal leading-[20px] text-[#42526e] text-[14px]">
                  For complex, multi-portfolio companies demanding robust security and granular insights.
                </p>
              </div>
              <div className="flex gap-[4px] items-baseline leading-[normal] not-italic w-full" data-node-id="3:254" data-name="price-block">
                <p className="font-sans font-extrabold text-[#091e42] text-[40px]" data-node-id="3:255">$15.00</p>
                <p className="font-sans font-semibold text-[#42526e] text-[14px]" data-node-id="3:256">/ user / month</p>
              </div>
              <div className="flex flex-col gap-[12px] items-start w-full" data-node-id="3:257" data-name="features-list">
                <div className="flex gap-[10px] items-center w-full" data-node-id="3:258">
                  <div className="relative size-[14px] shrink-0" data-node-id="3:536" data-name="check-circle">
                    <img alt="Check" className="absolute block inset-0 max-w-none size-full" src={imgCheckCircle} />
                  </div>
                  <p className="font-sans font-medium text-[#091e42] text-[13px]" data-node-id="3:260">Everything in Standard</p>
                </div>
                <div className="flex gap-[10px] items-center w-full" data-node-id="3:261">
                  <div className="relative size-[14px] shrink-0" data-node-id="3:539" data-name="check-circle">
                    <img alt="Check" className="absolute block inset-0 max-w-none size-full" src={imgCheckCircle} />
                  </div>
                  <p className="font-sans font-medium text-[#091e42] text-[13px]" data-node-id="3:263">Velocity Analytics &amp; reports</p>
                </div>
                <div className="flex gap-[10px] items-center w-full" data-node-id="3:264">
                  <div className="relative size-[14px] shrink-0" data-node-id="3:542" data-name="check-circle">
                    <img alt="Check" className="absolute block inset-0 max-w-none size-full" src={imgCheckCircle} />
                  </div>
                  <p className="font-sans font-medium text-[#091e42] text-[13px]" data-node-id="3:266">Granular advanced permissions</p>
                </div>
                <div className="flex gap-[10px] items-center w-full" data-node-id="3:267">
                  <div className="relative size-[14px] shrink-0" data-node-id="3:545" data-name="check-circle">
                    <img alt="Check" className="absolute block inset-0 max-w-none size-full" src={imgCheckCircle} />
                  </div>
                  <p className="font-sans font-medium text-[#091e42] text-[13px]" data-node-id="3:269">SSO &amp; SAML authentication</p>
                </div>
                <div className="flex gap-[10px] items-center w-full" data-node-id="3:270">
                  <div className="relative size-[14px] shrink-0" data-node-id="3:548" data-name="check-circle">
                    <img alt="Check" className="absolute block inset-0 max-w-none size-full" src={imgCheckCircle} />
                  </div>
                  <p className="font-sans font-medium text-[#091e42] text-[13px]" data-node-id="3:272">Dedicated Account Manager</p>
                </div>
                <div className="flex gap-[10px] items-center w-full" data-node-id="3:273">
                  <div className="relative size-[14px] shrink-0" data-node-id="3:551" data-name="check-circle">
                    <img alt="Check" className="absolute block inset-0 max-w-none size-full" src={imgCheckCircle} />
                  </div>
                  <p className="font-sans font-medium text-[#091e42] text-[13px]" data-node-id="3:275">24/7 Enterprise SLA support</p>
                </div>
              </div>
            </div>
            
            <button className="bg-[#f4f5f7] border border-[#dfe1e6] border-solid flex items-center justify-center py-[12px] rounded-[4px] w-full hover:bg-gray-100 transition-colors font-sans font-semibold text-[#091e42] text-[14px]" data-node-id="3:276" data-name="tier-cta">
              Try Premium free
            </button>
          </div>

        </div>
      </section>

      {/* 9. Ecosystem Section */}
      <section id="integrations" className="bg-[#f4f5f7] flex flex-col gap-[48px] md:gap-[56px] items-center px-6 lg:px-[120px] py-[70px] md:py-[96px] w-full max-w-[1440px]" data-node-id="3:278" data-name="section-integrations">
        <div className="flex flex-col gap-[12px] items-center w-full max-w-[1200px]" data-node-id="3:279" data-name="section-header">
          <p className="font-sans font-bold text-[#0052cc] text-[12px] uppercase text-center" data-node-id="3:280">
            Ecosystem
          </p>
          <h2 className="font-sans font-bold leading-[36px] sm:leading-[44px] text-[#091e42] text-2xl sm:text-[36px] text-center" data-node-id="3:281">
            Seamlessly connect with your operational stack
          </h2>
          <p className="font-sans font-normal leading-[24px] sm:leading-[26px] text-[#42526e] text-sm sm:text-[16px] text-center max-w-[720px]" data-node-id="3:282">
            Sync FlowDesk status updates, timelines, and action points automatically with the industry-standard developer and workspace tools your teams rely on.
          </p>
        </div>

        {/* Integrations grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[20px] w-full max-w-[1200px]" data-node-id="3:283" data-name="integrations-grid">
          
          {/* GitHub */}
          <div className="bg-white border border-[#ebecf0] border-solid flex gap-[16px] items-center p-[24px] rounded-[8px] hover:shadow-sm transition-shadow" data-node-id="3:284" data-name="integration-github">
            <div className="bg-[#f4f5f7] flex items-center justify-center relative rounded-[6px] size-[48px] shrink-0" data-node-id="3:285">
              <div className="relative size-[24px]" data-node-id="3:419" data-name="git-branch">
                <img alt="Github" className="absolute block inset-0 max-w-none size-full" src={imgGitBranch} />
              </div>
            </div>
            <div className="flex flex-col gap-[4px] items-start leading-[normal] not-italic relative w-full" data-node-id="3:287">
              <p className="font-sans font-bold text-[#091e42] text-[16px] w-full" data-node-id="3:288">GitHub</p>
              <p className="font-sans font-normal text-[#42526e] text-[12px] w-full" data-node-id="3:289">Version Control</p>
            </div>
          </div>

          {/* Slack */}
          <div className="bg-white border border-[#ebecf0] border-solid flex gap-[16px] items-center p-[24px] rounded-[8px] hover:shadow-sm transition-shadow" data-node-id="3:290" data-name="integration-slack">
            <div className="bg-[#f4f5f7] flex items-center justify-center relative rounded-[6px] size-[48px] shrink-0" data-node-id="3:291">
              <div className="relative size-[24px]" data-node-id="3:554" data-name="slack">
                <img alt="Slack" className="absolute block inset-0 max-w-none size-full" src={imgSlack} />
              </div>
            </div>
            <div className="flex flex-col gap-[4px] items-start leading-[normal] not-italic relative w-full" data-node-id="3:293">
              <p className="font-sans font-bold text-[#091e42] text-[16px] w-full" data-node-id="3:294">Slack</p>
              <p className="font-sans font-normal text-[#42526e] text-[12px] w-full" data-node-id="3:295">Instant Messaging</p>
            </div>
          </div>

          {/* Figma */}
          <div className="bg-white border border-[#ebecf0] border-solid flex gap-[16px] items-center p-[24px] rounded-[8px] hover:shadow-sm transition-shadow" data-node-id="3:296" data-name="integration-figma">
            <div className="bg-[#f4f5f7] flex items-center justify-center relative rounded-[6px] size-[48px] shrink-0" data-node-id="3:297">
              <div className="relative size-[24px]" data-node-id="3:500" data-name="figma">
                <img alt="Figma" className="absolute block inset-0 max-w-none size-full" src={imgFigma} />
              </div>
            </div>
            <div className="flex flex-col gap-[4px] items-start leading-[normal] not-italic relative w-full" data-node-id="3:299">
              <p className="font-sans font-bold text-[#091e42] text-[16px] w-full" data-node-id="3:300">Figma</p>
              <p className="font-sans font-normal text-[#42526e] text-[12px] w-full" data-node-id="3:301">Collaborative Design</p>
            </div>
          </div>

          {/* Jira */}
          <div className="bg-white border border-[#ebecf0] border-solid flex gap-[16px] items-center p-[24px] rounded-[8px] hover:shadow-sm transition-shadow" data-node-id="3:302" data-name="integration-jira software">
            <div className="bg-[#f4f5f7] flex items-center justify-center relative rounded-[6px] size-[48px] shrink-0" data-node-id="3:303">
              <div className="relative size-[24px]" data-node-id="3:560" data-name="git-branch">
                <img alt="Jira" className="absolute block inset-0 max-w-none size-full" src={imgGitBranch} />
              </div>
            </div>
            <div className="flex flex-col gap-[4px] items-start leading-[normal] not-italic relative w-full" data-node-id="3:305">
              <p className="font-sans font-bold text-[#091e42] text-[16px] w-full" data-node-id="3:306">Jira Software</p>
              <p className="font-sans font-normal text-[#42526e] text-[12px] w-full" data-node-id="3:307">Development Issues</p>
            </div>
          </div>

          {/* Google Drive */}
          <div className="bg-white border border-[#ebecf0] border-solid flex gap-[16px] items-center p-[24px] rounded-[8px] hover:shadow-sm transition-shadow" data-node-id="3:308" data-name="integration-google drive">
            <div className="bg-[#f4f5f7] flex items-center justify-center relative rounded-[6px] size-[48px] shrink-0" data-node-id="3:309">
              <div className="relative size-[24px]" data-node-id="3:575" data-name="triangle">
                <img alt="Google Drive" className="absolute block inset-0 max-w-none size-full" src={imgTriangle} />
              </div>
            </div>
            <div className="flex flex-col gap-[4px] items-start leading-[normal] not-italic relative w-full" data-node-id="3:311">
              <p className="font-sans font-bold text-[#091e42] text-[16px] w-full" data-node-id="3:312">Google Drive</p>
              <p className="font-sans font-normal text-[#42526e] text-[12px] w-full" data-node-id="3:313">Cloud Storage</p>
            </div>
          </div>

          {/* Zoom */}
          <div className="bg-white border border-[#ebecf0] border-solid flex gap-[16px] items-center p-[24px] rounded-[8px] hover:shadow-sm transition-shadow" data-node-id="3:314" data-name="integration-zoom meetings">
            <div className="bg-[#f4f5f7] flex items-center justify-center relative rounded-[6px] size-[48px] shrink-0" data-node-id="3:315">
              <div className="relative size-[24px]" data-node-id="3:572" data-name="video">
                <img alt="Zoom" className="absolute block inset-0 max-w-none size-full" src={imgVideo} />
              </div>
            </div>
            <div className="flex flex-col gap-[4px] items-start leading-[normal] not-italic relative w-full" data-node-id="3:317">
              <p className="font-sans font-bold text-[#091e42] text-[16px] w-full" data-node-id="3:318">Zoom Meetings</p>
              <p className="font-sans font-normal text-[#42526e] text-[12px] w-full" data-node-id="3:319">Video Conferencing</p>
            </div>
          </div>

        </div>
      </section>

      {/* 10. FAQ Section */}
      <section id="faq" className="bg-white flex flex-col gap-[48px] md:gap-[56px] items-center px-6 lg:px-[120px] py-[70px] md:py-[96px] w-full max-w-[1440px]" data-node-id="3:320" data-name="section-faq">
        <div className="flex flex-col gap-[12px] items-center w-full max-w-[1200px]" data-node-id="3:321" data-name="section-header">
          <p className="font-sans font-bold text-[#0052cc] text-[12px] uppercase text-center" data-node-id="3:322">
            Knowledge Base
          </p>
          <h2 className="font-sans font-bold leading-[36px] sm:leading-[44px] text-[#091e42] text-2xl sm:text-[36px] text-center" data-node-id="3:323">
            Frequently Asked Questions
          </h2>
          <p className="font-sans font-normal leading-[24px] sm:leading-[26px] text-[#42526e] text-sm sm:text-[16px] text-center max-w-[720px]" data-node-id="3:324">
            Got questions about FlowDesk migration, capabilities, or enterprise deployment? We have got you covered.
          </p>
        </div>

        {/* Accordion FAQ list */}
        <div className="flex flex-col gap-[16px] items-start w-full max-w-[800px]" data-node-id="3:325" data-name="faq-list">
          
          {/* FAQ Item 0 */}
          <div className="bg-white border border-[#dfe1e6] border-solid flex flex-col gap-[16px] items-start p-[24px] rounded-[8px] w-full" data-node-id="3:326" data-name="faq-item-0">
            <button 
              onClick={() => toggleFaq(0)} 
              className="flex items-center justify-between w-full text-left" 
              data-node-id="3:327"
            >
              <p className="font-sans font-bold text-[#091e42] text-[16px] pr-4">
                Can I import existing data from Jira or Trello?
              </p>
              <div className="relative shrink-0 size-[18px]" data-node-id="3:452">
                <img alt="Collapse" className="absolute block inset-0 max-w-none size-full transition-transform duration-200" src={openFaq === 0 ? imgMinusSquare : imgPlus} />
              </div>
            </button>
            <div className={`overflow-hidden transition-all duration-300 w-full ${openFaq === 0 ? "max-h-[200px] mt-2 opacity-100" : "max-h-0 opacity-0"}`}>
              <p className="font-sans font-normal leading-[22px] text-[#42526e] text-[14px] w-full" data-node-id="3:330">
                Yes! FlowDesk features a robust 1-click importer. Seamlessly transfer your backlogs, comments, attachments, custom fields, and assignees from Jira, Trello, Asana, or CSV files within minutes.
              </p>
            </div>
          </div>

          {/* FAQ Item 1 */}
          <div className="bg-white border border-[#dfe1e6] border-solid flex flex-col gap-[16px] items-start p-[24px] rounded-[8px] w-full" data-node-id="3:331" data-name="faq-item-1">
            <button 
              onClick={() => toggleFaq(1)} 
              className="flex items-center justify-between w-full text-left" 
              data-node-id="3:332"
            >
              <p className="font-sans font-bold text-[#091e42] text-[16px] pr-4">
                Does FlowDesk support single-sign-on (SSO)?
              </p>
              <div className="relative shrink-0 size-[18px]" data-node-id="3:434">
                <img alt="Expand" className="absolute block inset-0 max-w-none size-full transition-transform duration-200" src={openFaq === 1 ? imgMinusSquare : imgPlus} />
              </div>
            </button>
            <div className={`overflow-hidden transition-all duration-300 w-full ${openFaq === 1 ? "max-h-[200px] mt-2 opacity-100" : "max-h-0 opacity-0"}`}>
              <p className="font-sans font-normal leading-[22px] text-[#42526e] text-[14px] w-full">
                FlowDesk supports SAML 2.0, OIDC, and SSO integrations with Okta, Microsoft Entra ID (Azure AD), Google Workspace, OneLogin, and custom Identity Providers (IdP) for all customers on our Premium plan.
              </p>
            </div>
          </div>

          {/* FAQ Item 2 */}
          <div className="bg-white border border-[#dfe1e6] border-solid flex flex-col gap-[16px] items-start p-[24px] rounded-[8px] w-full" data-node-id="3:335" data-name="faq-item-2">
            <button 
              onClick={() => toggleFaq(2)} 
              className="flex items-center justify-between w-full text-left" 
              data-node-id="3:336"
            >
              <p className="font-sans font-bold text-[#091e42] text-[16px] pr-4">
                How secure is my team&apos;s project database?
              </p>
              <div className="relative shrink-0 size-[18px]" data-node-id="3:437">
                <img alt="Expand" className="absolute block inset-0 max-w-none size-full transition-transform duration-200" src={openFaq === 2 ? imgMinusSquare : imgPlus} />
              </div>
            </button>
            <div className={`overflow-hidden transition-all duration-300 w-full ${openFaq === 2 ? "max-h-[200px] mt-2 opacity-100" : "max-h-0 opacity-0"}`}>
              <p className="font-sans font-normal leading-[22px] text-[#42526e] text-[14px] w-full">
                Security is our core priority. All databases are encrypted at rest using AES-256 and in transit using TLS 1.3. We perform quarterly external penetration audits, maintain SOC2 Type II compliance, and feature automated daily backups.
              </p>
            </div>
          </div>

          {/* FAQ Item 3 */}
          <div className="bg-white border border-[#dfe1e6] border-solid flex flex-col gap-[16px] items-start p-[24px] rounded-[8px] w-full" data-node-id="3:339" data-name="faq-item-3">
            <button 
              onClick={() => toggleFaq(3)} 
              className="flex items-center justify-between w-full text-left" 
              data-node-id="3:340"
            >
              <p className="font-sans font-bold text-[#091e42] text-[16px] pr-4">
                Can I manage multiple client workgroups separately?
              </p>
              <div className="relative shrink-0 size-[18px]" data-node-id="3:440">
                <img alt="Expand" className="absolute block inset-0 max-w-none size-full transition-transform duration-200" src={openFaq === 3 ? imgMinusSquare : imgPlus} />
              </div>
            </button>
            <div className={`overflow-hidden transition-all duration-300 w-full ${openFaq === 3 ? "max-h-[200px] mt-2 opacity-100" : "max-h-0 opacity-0"}`}>
              <p className="font-sans font-normal leading-[22px] text-[#42526e] text-[14px] w-full">
                Absolutely. With our advanced workspace permissioning, you can split client databases into isolated organizations or private project rooms, preventing cross-tenant visibility while managing permissions globally.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 11. Footer Section Wrapper */}
      <footer className="bg-[#091e42] flex flex-col items-center relative w-full pt-[150px] md:pt-[180px] pb-12 mt-[100px]" data-node-id="3:343" data-name="section-footer-wrapper">
        
        {/* Footer CTA Card */}
        <div className="absolute bg-gradient-to-r flex flex-col from-[#0052cc] to-[#0747a6] gap-[24px] md:gap-[40px] items-center px-6 sm:px-[80px] py-[40px] md:py-[64px] rounded-[8px] w-[calc(100%-48px)] max-w-[1200px] top-[-100px]" data-node-id="3:344" data-name="footer-cta-card">
          <div className="flex flex-col gap-[16px] items-center not-italic relative shrink-0 text-center text-white w-full" data-node-id="3:345" data-name="Frame">
            <h2 className="font-sans font-extrabold leading-[34px] md:leading-[44px] text-[24px] md:text-[36px] w-full" data-node-id="3:346">
              Start streamlining your execution today
            </h2>
            <p className="font-sans font-normal leading-[22px] md:leading-[26px] opacity-90 text-[14px] md:text-[16px] w-full max-w-[680px]" data-node-id="3:347">
              Join thousands of teams building robust futures on FlowDesk. Subscribe to our product updates or spin up a free workspace immediately.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-[12px] items-center relative w-full sm:w-auto" data-node-id="3:348" data-name="cta-action-row">
            <div className="bg-white flex h-[44px] items-center px-[16px] relative rounded-[4px] w-full sm:w-[320px]" data-node-id="3:349" data-name="email-input">
              <input 
                type="email"
                placeholder="Enter your team email..."
                className="font-sans font-normal text-[#091e42] placeholder-[#7a869a] text-[14px] w-full outline-none border-none"
              />
            </div>
            <button className="bg-[#f4f5f7] flex items-center justify-center px-[20px] py-[12px] relative rounded-[4px] w-full sm:w-auto hover:bg-gray-100 transition-colors font-sans font-semibold text-[#091e42] text-[14px] whitespace-nowrap" data-node-id="3:351" data-name="btn-secondary">
              Get started for free
            </button>
          </div>
        </div>

        {/* Footer grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-start px-6 lg:px-[120px] pb-[48px] w-full max-w-[1200px] text-white" data-node-id="3:354" data-name="footer-links-grid">
          
          {/* Brand Col */}
          <div className="col-span-2 flex flex-col gap-[20px] items-start w-full pr-0 md:pr-6" data-node-id="3:355" data-name="footer-brand-col">
            <div className="flex gap-[8px] items-center shrink-0" data-node-id="3:356" data-name="logo">
              <div className="bg-white flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]" data-node-id="3:357" data-name="logo-icon">
                <div className="relative shrink-0 size-[18px]" data-node-id="3:422" data-name="blocks">
                  <img alt="Blocks" className="absolute block inset-0 max-w-none size-full" src={imgBlocks1} />
                </div>
              </div>
              <p className="font-sans font-extrabold leading-[normal] text-[20px] text-white whitespace-nowrap" data-node-id="3:359">
                FlowDesk
              </p>
            </div>
            <p className="font-sans font-normal leading-[22px] opacity-70 text-[14px] text-white" data-node-id="3:360">
              FlowDesk is the unified team execution platform designed to automate project routing and align cross-functional engineering, product, and operations.
            </p>
            
            {/* Social Icons */}
            <div className="flex gap-[16px] items-start" data-node-id="3:361" data-name="socials">
              <a href="#" className="bg-[rgba(255,255,255,0.08)] flex items-center justify-center rounded-[16px] size-[32px] hover:bg-white/20 transition-colors" data-node-id="3:362" data-name="Frame">
                <div className="relative size-[16px]" data-node-id="3:563" data-name="facebook">
                  <img alt="Facebook" className="absolute block inset-0 max-w-none size-full" src={imgFacebook} />
                </div>
              </a>
              <a href="#" className="bg-[rgba(255,255,255,0.08)] flex items-center justify-center rounded-[16px] size-[32px] hover:bg-white/20 transition-colors" data-node-id="3:364" data-name="Frame">
                <div className="relative size-[16px]" data-node-id="3:566" data-name="twitter">
                  <img alt="Twitter" className="absolute block inset-0 max-w-none size-full" src={imgTwitter} />
                </div>
              </a>
              <a href="#" className="bg-[rgba(255,255,255,0.08)] flex items-center justify-center rounded-[16px] size-[32px] hover:bg-white/20 transition-colors" data-node-id="3:366" data-name="Frame">
                <div className="relative size-[16px]" data-node-id="3:569" data-name="linkedin">
                  <img alt="LinkedIn" className="absolute block inset-0 max-w-none size-full" src={imgLinkedin} />
                </div>
              </a>
              <a href="#" className="bg-[rgba(255,255,255,0.08)] flex items-center justify-center rounded-[16px] size-[32px] hover:bg-white/20 transition-colors" data-node-id="3:368" data-name="Frame">
                <div className="relative size-[16px]" data-node-id="3:578" data-name="github">
                  <img alt="Github" className="absolute block inset-0 max-w-none size-full" src={imgGithub} />
                </div>
              </a>
            </div>
          </div>

          {/* Product Col */}
          <div className="flex flex-col gap-[16px] items-start text-[13px]" data-node-id="3:370" data-name="footer-col-0">
            <p className="font-sans font-bold uppercase tracking-wider text-white" data-node-id="3:371">Product</p>
            <div className="flex flex-col font-sans font-normal gap-[10px] items-start opacity-70 w-full" data-node-id="3:372" data-name="column-links">
              <Link href="#" className="hover:text-[#0052cc]">Features</Link>
              <Link href="#" className="hover:text-[#0052cc]">Roadmap</Link>
              <Link href="#" className="hover:text-[#0052cc]">Pricing</Link>
              <Link href="#" className="hover:text-[#0052cc]">Enterprise</Link>
              <Link href="#" className="hover:text-[#0052cc]">Security</Link>
            </div>
          </div>

          {/* Solutions Col */}
          <div className="flex flex-col gap-[16px] items-start text-[13px]" data-node-id="3:378" data-name="footer-col-1">
            <p className="font-sans font-bold uppercase tracking-wider text-white" data-node-id="3:379">Solutions</p>
            <div className="flex flex-col font-sans font-normal gap-[10px] items-start opacity-70 w-full" data-node-id="3:380" data-name="column-links">
              <Link href="#" className="hover:text-[#0052cc]">Engineering Teams</Link>
              <Link href="#" className="hover:text-[#0052cc]">Product Operations</Link>
              <Link href="#" className="hover:text-[#0052cc]">Design Hand-offs</Link>
              <Link href="#" className="hover:text-[#0052cc]">Agile Velocity</Link>
            </div>
          </div>

          {/* Resources Col */}
          <div className="flex flex-col gap-[16px] items-start text-[13px]" data-node-id="3:385" data-name="footer-col-2">
            <p className="font-sans font-bold uppercase tracking-wider text-white" data-node-id="3:386">Resources</p>
            <div className="flex flex-col font-sans font-normal gap-[10px] items-start opacity-70 w-full" data-node-id="3:387" data-name="column-links">
              <Link href="#" className="hover:text-[#0052cc]">Help Center</Link>
              <Link href="#" className="hover:text-[#0052cc]">Community Forum</Link>
              <Link href="#" className="hover:text-[#0052cc]">Developer API</Link>
              <Link href="#" className="hover:text-[#0052cc]">System Status</Link>
            </div>
          </div>

        </div>

        {/* Legal Bar */}
        <div className="border-t border-[rgba(255,255,255,0.08)] flex flex-col md:flex-row items-center justify-between py-[32px] px-6 lg:px-0 w-full max-w-[1200px] text-[12px] gap-4 text-white opacity-70" data-node-id="3:399" data-name="footer-legal-bar">
          <p className="text-center md:text-left" data-node-id="3:400">
            © 2026 FlowDesk Technologies Inc. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-[16px] sm:gap-[24px] justify-center" data-node-id="3:401" data-name="legal-links">
            <Link href="#" className="hover:underline">Privacy Policy</Link>
            <Link href="#" className="hover:underline">Terms of Service</Link>
            <Link href="#" className="hover:underline">Trust &amp; Security</Link>
            <Link href="#" className="hover:underline">Cookies</Link>
          </div>
        </div>

      </footer>
    </div>
  );
}
