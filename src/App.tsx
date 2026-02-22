/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import React, { useEffect, useState } from "react";
import {
  Facebook,
  Instagram,
  Twitter,
  Send,
  MessageCircle,
  Phone,
  User,
  ExternalLink,
  Menu,
  X,
  Check,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Globe,
  Code,
  Layout,
  Smartphone,
  Copy,
  Star,
  Quote
} from "lucide-react";

// Types
interface LinkItem {
  name: string;
  icon: React.ReactNode;
  url: string;
  category: string;
}

interface Project {
  title: string;
  description: React.ReactNode;
  image: string;
  url: string;
}

const VerifiedBadge = () => (
  <div className="relative inline-flex items-center justify-center ml-1">
    {/* Glow Effect */}
    <div className="absolute inset-0 bg-[#1D9BF0] blur-[4px] opacity-60 rounded-full" />
    <svg
      className="relative z-10 text-[#1D9BF0]"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M22.5 12.5362L20.1037 15.6596L20.4496 19.5309L16.6321 20.7028L14.2828 23.6393L10.5 22.4645L6.71716 23.6393L4.36787 20.7028L0.550426 19.5309L0.896282 15.6596L-1.5 12.5362L0.896282 9.41284L0.550426 5.54157L4.36787 4.36968L6.71716 1.43315L10.5 2.60799L14.2828 1.43315L16.6321 4.36968L20.4496 5.54157L20.1037 9.41284L22.5 12.5362ZM15.4296 9.43265L10.0463 15.4056L6.50284 11.5168L5.02506 12.8647L10.1583 18.4975L17.0264 10.8659L15.4296 9.43265Z" />
      <path d="M10.1583 18.4975L5.02506 12.8647L6.50284 11.5168L10.0463 15.4056L15.4296 9.43265L17.0264 10.8659L10.1583 18.4975Z" fill="white" />
    </svg>
  </div>
);

const SkeletonLoader = () => (
  <div className="card-website p-5 flex flex-col gap-4 items-center text-center relative animate-pulse">
    <div className="w-10 h-10 bg-white/5 rounded-full" />
    <div className="w-24 h-4 bg-white/5 rounded" />
    <div className="flex gap-3 mt-2">
      <div className="w-16 h-3 bg-white/5 rounded" />
      <div className="w-6 h-3 bg-white/5 rounded" />
    </div>
  </div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCopy = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(null), 2000);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  const officialLinks: LinkItem[] = [
    { name: "فيسبوك", icon: <Facebook size={18} className="text-[#1877F2]" />, url: "https://www.facebook.com/share/1DhkSo7D3R/", category: "التواصل الاجتماعي" },
    { name: "إنستجرام", icon: <Instagram size={18} className="text-[#E4405F]" />, url: "https://www.instagram.com/0_allord?igsh=bnAzc2NyNXpleGN0", category: "التواصل الاجتماعي" },
    { name: "تيليجرام", icon: <Send size={18} className="text-[#0088cc]" />, url: "https://t.me/allord00o", category: "التواصل الاجتماعي" },
    { name: "واتساب أعمال", icon: <MessageCircle size={18} className="text-[#25D366]" />, url: "https://wa.me/+201063006506", category: "واتساب" },
    { name: "واتساب شخصي", icon: <Phone size={18} className="text-[#25D366]" />, url: "https://wa.me/+201063006506", category: "واتساب" },
    { name: "قناة واتساب", icon: <Globe size={18} className="text-[#25D366]" />, url: "https://whatsapp.com/channel/0029VbCG5Pa6RGJHa1kHmD1V", category: "واتساب" },
    { name: "جروبات واتساب", icon: <Layout size={18} className="text-[#25D366]" />, url: "https://chat.whatsapp.com/IBlz34s0ePiHuQcKLyyP5y?mode=gi_t", category: "واتساب" },
    { name: "مساعد 1", icon: <User size={18} className="text-brand" />, url: "https://wa.me/+201063006506", category: "الدعم الفني" },
    { name: "مساعد 2", icon: <User size={18} className="text-brand" />, url: "https://wa.me/+201063006506", category: "الدعم الفني" },
  ];

  const projects: Project[] = [
    {
      title: "متجر ألعاب إلكتروني",
      description: "نظام متكامل لشحن أرصدة الألعاب والمنتجات الرقمية.",
      image: "https://i.pinimg.com/736x/c8/c1/e0/c8c1e011a2c9a80e1921ad246a162df0.jpg",
      url: "https://asset-manager--allord7.replit.app"
    },
    {
      title: "إنشاء مواقع ومتاجر ألعاب",
      description: "خدمة تصميم وبرمجة مواقع ومتاجر إلكترونية احترافية.",
      image: "https://i.pinimg.com/736x/b4/28/eb/b428eb8bb9c8b5a6b4c55c703daab365.jpg",
      url: "https://34353ygydktburhf-source.github.io/allord.store/"
    },
    {
      title: "حضانة أطفال (مشروع مخصص)",
      description: (
        <>
          موقع حضانة بتصميم مميز وبسيط مخصص لطفل.{" "}
          <span className="text-yellow-400 font-bold">
            (تنبيه: يجب فتح الموقع من جهاز كمبيوتر أو لابتوب لأن الموقع غير مخصص للهواتف)
          </span>
        </>
      ),
      image: "https://i.pinimg.com/736x/8f/3b/25/8f3b25c78f9f235e4c7287f76e8acd78.jpg",
      url: "https://34353ygydktburhf-source.github.io/-78/"
    },
    {
      title: "متجر ألعاب مميز ومتجاوب",
      description: "تصميم متجر ألعاب بتجربة مستخدم ممتازة وتصميم متجاوب مع جميع الشاشات.",
      image: "https://i.pinimg.com/736x/ce/44/fa/ce44fa88c64df49d6c66cbdf291e1f09.jpg",
      url: "https://34353ygydktburhf-source.github.io/ALLORD-TEST/"
    }
  ];

  const supportedGames = [
    "Free Fire",
    "PUBG",
    "Call of Duty Mobile",
    "FIFA",
    "PES",
    "Valorant",
    "Mobile Legends"
  ];

  const testimonials = [
    {
      name: "محمد ربيع ابو خميس",
      role: "عميل",
      content: "احسن ناس اتعملت معهم وفعلا ناس ضمان الضمان",
      rating: 5
    },
    {
      name: "سيد اسامه",
      role: "عميل",
      content: "وربي احسن تعامل وناس محترمه ومضمون 100000% احسن واحد فل مجال اتعامل ونتا مغمض عنيك",
      rating: 5
    },
    {
      name: "ميدو محمد سيف",
      role: "عميل",
      content: "اخويا اللورد يعنى ابو الضمان كله عن تجربه اضمن وسيط.اللورد",
      rating: 5
    },
    {
      name: "احمد زيكا",
      role: "عميل",
      content: "شكرا يالورد علي الشحن ثقه ثقه والله",
      rating: 5
    },
    {
      name: "عمر غندور",
      role: "عميل",
      content: "والله احلي واحد اتعاملت معاه وشخص بيراعي الضمير",
      rating: 5
    },
    {
      name: "ادهم يوسف",
      role: "عميل",
      content: "انا من ضم الناس اللي جربت الستور بامانه اضمن ستور اول معامله ما بينا بس مش اخر معامله لان ستور كويس وسعره حلو",
      rating: 5
    }
  ];

  const nextTestimonial = () => {
    setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-bg">
        <motion.div
          animate={{
            x: [0, 100, -50, 0],
            y: [0, 50, 100, 0],
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-brand/15 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            x: [0, -100, 50, 0],
            y: [0, 150, -50, 0],
            scale: [1, 0.8, 1.1, 1],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-[5%] right-[-5%] w-[45%] h-[45%] bg-brand/10 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(0,102,255,0.05)_0%,transparent_70%)]"
        />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-bg/90 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-1 font-bold text-xl tracking-tight">
            متجر اللورد <VerifiedBadge />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('home')} className="nav-link">الرئيسية</button>
            <button onClick={() => scrollToSection('links')} className="nav-link">الروابط</button>
            <button onClick={() => scrollToSection('about')} className="nav-link">عني</button>
            <button onClick={() => scrollToSection('portfolio')} className="nav-link">أعمالي</button>
            <button onClick={() => scrollToSection('testimonials')} className="nav-link">آراء العملاء</button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div className="md:hidden bg-bg border-b border-white/5 px-6 py-8 flex flex-col gap-6 animate-in fade-in slide-in-from-top duration-300">
            <button onClick={() => scrollToSection('home')} className="nav-link text-lg text-right">الرئيسية</button>
            <button onClick={() => scrollToSection('links')} className="nav-link text-lg text-right">الروابط</button>
            <button onClick={() => scrollToSection('about')} className="nav-link text-lg text-right">عني</button>
            <button onClick={() => scrollToSection('portfolio')} className="nav-link text-lg text-right">أعمالي</button>
            <button onClick={() => scrollToSection('testimonials')} className="nav-link text-lg text-right">آراء العملاء</button>
          </div>
        )}
      </nav>

      <main className="flex-grow">
        {/* 1. About The Store Section (Hero) */}
        <section id="home" className="section-container pt-32 md:pt-48 flex flex-col items-center text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="max-w-4xl flex flex-col gap-8 mt-16 md:mt-24"
          >
            <motion.h1
              variants={fadeUpVariants}
              className="text-4xl md:text-7xl font-extrabold leading-tight tracking-tight"
            >
              عالم <span className="text-brand bg-gradient-to-r from-brand to-[#00d4ff] bg-clip-text text-transparent">اللورد</span> لشحن الألعاب والخدمات الرقمية
            </motion.h1>
            <motion.p
              variants={fadeUpVariants}
              className="text-white/80 text-lg md:text-2xl font-medium leading-relaxed"
            >
              هنا هتلاقي كل ما يخص اللورد <span className="text-brand font-bold underline decoration-brand/30 underline-offset-8">"عبدالله مصطفى"</span>
            </motion.p>

            {/* Game Names Section - Isolated for easy updates */}
            <motion.div
              variants={fadeUpVariants}
              className="flex flex-wrap justify-center gap-3 mt-4"
            >
              {supportedGames.map((game, index) => (
                <motion.span
                  key={index}
                  whileHover={{ y: -2, scale: 1.05 }}
                  className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/50 text-xs md:text-sm font-medium hover:bg-brand/10 hover:border-brand/30 hover:text-brand transition-all cursor-default"
                >
                  {game}
                </motion.span>
              ))}
            </motion.div>

            <motion.div
              variants={fadeUpVariants}
              className="mt-4"
            >
              <button onClick={() => scrollToSection('links')} className="btn-brand">تواصل معنا الآن</button>
            </motion.div>
          </motion.div>
        </section>

        {/* 2. Official Links Section */}
        <section id="links" className="relative">
          <div className="section-container flex flex-col gap-12">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              className="flex flex-col gap-2"
            >
              <h2 className="text-3xl font-bold">الروابط الرسمية</h2>
              <div className="w-12 h-1 bg-brand" />
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="flex flex-col gap-12"
            >
              {Object.entries(
                officialLinks.reduce((acc, link) => {
                  if (!acc[link.category]) acc[link.category] = [];
                  acc[link.category].push(link);
                  return acc;
                }, {} as Record<string, LinkItem[]>)
              ).map(([category, links], catIdx) => (
                <motion.div variants={fadeUpVariants} key={category} className="flex flex-col gap-8">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col gap-3 px-2"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-brand shadow-[0_0_10px_rgba(0,102,255,1)]" />
                      <h3 className="text-xl font-bold text-white tracking-wide">
                        {category}
                      </h3>
                    </div>
                    <div className="h-[2px] w-20 bg-brand rounded-full" />
                  </motion.div>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {links.map((link, idx) => (
                      <motion.div
                        key={`${catIdx}-${idx}`}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={{
                          hidden: { opacity: 0, y: 20 },
                          visible: { opacity: 1, y: 0, transition: { delay: idx * 0.05 } },
                          hover: { y: -5, transition: { duration: 0.2 } }
                        }}
                        whileHover="hover"
                        className="card-website p-5 flex flex-col gap-4 items-center text-center relative group/link cursor-pointer"
                        onClick={() => window.open(link.url, '_blank', 'noopener,noreferrer')}
                      >
                        <motion.div
                          className="text-brand"
                          variants={{
                            hover: { scale: 1.2, rotate: 12, filter: "drop-shadow(0 0 8px rgba(0,102,255,0.4))" }
                          }}
                          transition={{ type: "spring", stiffness: 300, damping: 15 }}
                        >
                          {link.icon}
                        </motion.div>
                        <div className="flex items-center gap-1 font-bold text-sm">
                          {link.name} <VerifiedBadge />
                        </div>
                        <div className="flex items-center gap-3 relative z-10">
                          <span className="text-[10px] font-bold text-brand uppercase tracking-widest group-hover/link:text-brand-hover transition-colors">
                            دخول الآن
                          </span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleCopy(link.url);
                            }}
                            className="text-white/40 hover:text-brand transition-colors p-1"
                            title="نسخ الرابط"
                          >
                            {copiedUrl === link.url ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                          </button>
                        </div>

                        {/* Copied Confirmation */}
                        {copiedUrl === link.url && (
                          <div className="absolute top-2 right-2 bg-green-500 text-[8px] text-white px-2 py-0.5 rounded animate-bounce z-20">
                            تم النسخ!
                          </div>
                        )}

                        {/* Tooltip */}
                        <motion.div
                          initial="initial"
                          variants={{
                            hover: { opacity: 1, scale: 1, y: 0, display: "block" },
                            initial: { opacity: 0, scale: 0.95, y: 10, display: "none" },
                            visible: { opacity: 0, scale: 0.95, y: 10, display: "none" }
                          }}
                          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 px-4 py-2.5 bg-[#0a0a0a] border border-brand/30 text-white rounded-sm pointer-events-none whitespace-nowrap z-30 shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
                        >
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-2 border-b border-white/10 pb-1 mb-1">
                              <ExternalLink size={10} className="text-brand" />
                              <span className="text-[9px] text-brand uppercase font-black tracking-widest">الرابط الكامل</span>
                            </div>
                            <span className="font-mono text-[10px] text-white/90 selection:bg-brand">{link.url}</span>
                          </div>
                          {/* Arrow */}
                          <div className="absolute top-full left-1/2 -translate-x-1/2 border-[6px] border-transparent border-t-[#0a0a0a]" />
                          <div className="absolute top-full left-1/2 -translate-x-1/2 border-[7px] border-transparent border-t-brand/30 -z-10 translate-y-[1px]" />
                        </motion.div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* 3. Developer Section (Minimalist Redesign) */}
        <section id="about" className="section-container flex flex-col items-center py-24 gap-12">
          {/* Section Header */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="flex flex-col items-center gap-2 mb-4"
          >
            <h2 className="text-3xl font-bold">عن المطور</h2>
            <div className="w-12 h-1 bg-brand" />
          </motion.div>

          {/* Profile Identity (Centered) */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="flex flex-col items-center justify-center text-center"
          >
            {/* Profile Picture with Animated Gradient Border */}
            <motion.div
              variants={fadeUpVariants}
              className="relative p-[3px] rounded-full overflow-hidden mb-[12px] group"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 bg-[conic-gradient(from_0deg,#0066ff,#00d4ff,#0066ff)] opacity-70"
              />
              <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden bg-bg p-1">
                <img
                  src="https://i.pinimg.com/736x/e6/5a/66/e65a669a75d9911df9a10f59d2a3aafb.jpg"
                  alt="Abdullah Mustafa"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <div className="absolute inset-0 bg-brand/10 blur shadow-[0_0_20px_rgba(0,102,255,0.2)] rounded-full -z-10" />
            </motion.div>

            {/* Developer Name */}
            <motion.h3
              variants={fadeUpVariants}
              className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-brand to-[#00d4ff] bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(0,102,255,0.2)] mb-[6px]"
            >
              Abdullah Mustafa
            </motion.h3>

            {/* Verified Status & Rating */}
            <motion.div
              variants={fadeUpVariants}
              className="flex flex-col items-center gap-2"
            >
              <div className="flex items-center gap-1.5 group cursor-default">
                <span className="text-sm font-semibold text-white/70">Verified Developer</span>
                {/* Rotating Blue Verified Badge */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  className="relative flex items-center justify-center"
                >
                  <div className="absolute inset-0 bg-[#1D9BF0]/30 blur-[3px] rounded-full" />
                  <svg
                    className="relative z-10 text-[#1D9BF0]"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M22.5 12.5362L20.1037 15.6596L20.4496 19.5309L16.6321 20.7028L14.2828 23.6393L10.5 22.4645L6.71716 23.6393L4.36787 20.7028L0.550426 19.5309L0.896282 15.6596L-1.5 12.5362L0.896282 9.41284L0.550426 5.54157L4.36787 4.36968L6.71716 1.43315L10.5 2.60799L14.2828 1.43315L16.6321 4.36968L20.4496 5.54157L20.1037 9.41284L22.5 12.5362ZM15.4296 9.43265L10.0463 15.4056L6.50284 11.5168L5.02506 12.8647L10.1583 18.4975L17.0264 10.8659L15.4296 9.43265Z" />
                    <path d="M10.1583 18.4975L5.02506 12.8647L6.50284 11.5168L10.0463 15.4056L15.4296 9.43265L17.0264 10.8659L10.1583 18.4975Z" fill="white" />
                  </svg>
                </motion.div>
              </div>

              {/* Pulsing Stars with Light Glow */}
              <motion.div
                animate={{
                  opacity: [0.7, 1, 0.7],
                  scale: [0.98, 1, 0.98]
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="flex gap-0.5 filter drop-shadow-[0_0_5px_rgba(234,179,8,0.4)]"
              >
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} className="text-yellow-500 fill-yellow-500" />
                ))}
              </motion.div>
            </motion.div>

            <motion.p
              variants={fadeUpVariants}
              className="text-white/40 text-sm leading-relaxed max-w-xl mt-6 italic"
            >
              مطور واجهات Front-End بخبرة واسعة في بناء المواقع الاحترافية وتطوير المتاجر الإلكترونية باستخدام أحدث التقنيات مثل HTML, CSS, و JavaScript.
            </motion.p>
          </motion.div>

          {/* Independent Icon Grid (Service Icons) */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="w-full max-w-4xl grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mt-[40px]"
          >
            {[
              { icon: <Code size={24} />, title: "تطوير واجهات" },
              { icon: <Layout size={24} />, title: "تصميم مواقع" },
              { icon: <Smartphone size={24} />, title: "مواقع متجاوبة" },
              { icon: <Globe size={24} />, title: "متاجر إلكترونية" }
            ].map((skill, idx) => (
              <motion.div
                key={idx}
                variants={fadeUpVariants}
                whileHover={{ y: -5 }}
                className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-brand/30 hover:bg-brand/5 transition-all duration-300 group"
              >
                <div className="text-brand group-hover:scale-110 transition-transform duration-300">
                  {skill.icon}
                </div>
                <span className="text-sm font-medium text-white/70 group-hover:text-white transition-colors">
                  {skill.title}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* 4. Portfolio Section */}
        <section id="portfolio" className="relative">
          <div className="section-container flex flex-col gap-12">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              className="flex flex-col gap-2"
            >
              <h2 className="text-3xl font-bold">معرض الأعمال</h2>
              <div className="w-12 h-1 bg-brand" />
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {projects.map((project, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeUpVariants}
                  onClick={() => window.open(project.url, '_blank', 'noopener,noreferrer')}
                  className="card-website group hover:border-brand/30 transition-colors cursor-pointer"
                >
                  <div className="aspect-video overflow-hidden relative rounded-t-[inherit]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-brand/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white text-brand px-6 py-2 rounded-full font-bold text-sm transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-2 hover:bg-brand hover:text-white"
                      >
                        عرض المشروع <ExternalLink size={16} />
                      </a>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col gap-4">
                    <div className="flex flex-col gap-1">
                      <h3 className="text-xl font-bold group-hover:text-brand transition-colors">{project.title}</h3>
                      <p className="text-white/50 text-sm leading-relaxed">{project.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
        {/* 5. Testimonials Section */}
        <section id="testimonials" className="relative overflow-hidden">
          <div className="section-container flex flex-col gap-12">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              className="flex flex-col gap-2 items-center text-center"
            >
              <h2 className="text-3xl font-bold">آراء العملاء</h2>
              <div className="w-12 h-1 bg-brand" />
              <p className="text-white/50 mt-4 max-w-lg">نفخر بثقة آلاف اللاعبين الذين اختاروا خدماتنا لشحن ألعابهم المفضلة.</p>
            </motion.div>

            <div className="relative max-w-4xl mx-auto w-full group/slider">
              <div
                className="overflow-hidden px-4 py-8 touch-pan-y"
                onTouchStart={(e) => {
                  const touch = e.touches[0];
                  (window as any).touchStartX = touch.clientX;
                }}
                onTouchEnd={(e) => {
                  const touch = e.changedTouches[0];
                  const touchEndX = touch.clientX;
                  const touchStartX = (window as any).touchStartX;

                  if (touchStartX && touchEndX) {
                    const diff = touchStartX - touchEndX;
                    if (Math.abs(diff) > 50) { // minimum swipe distance
                      if (diff > 0) {
                        nextTestimonial();
                      } else {
                        prevTestimonial();
                      }
                    }
                  }
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={testimonialIndex}
                    initial={{ opacity: 0, scale: 0.98, filter: "blur(2px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, scale: 0.98, filter: "blur(2px)" }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="card-website p-8 md:p-12 flex flex-col gap-8 relative border-brand/10 hover:border-brand/30 transition-colors"
                  >
                    <div className="absolute top-8 right-12 text-brand/10 group-hover/slider:text-brand/20 transition-colors group-hover/slider:scale-110 duration-500">
                      <Quote size={80} />
                    </div>

                    <div className="flex gap-1 relative z-10">
                      {[...Array(5)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.1 }}
                        >
                          <Star
                            size={20}
                            className={i < testimonials[testimonialIndex].rating ? "text-yellow-500 fill-yellow-500 drop-shadow-[0_0_8px_rgba(234,179,8,0.5)]" : "text-white/10"}
                          />
                        </motion.div>
                      ))}
                    </div>

                    <p className="text-white/90 text-xl md:text-2xl italic leading-relaxed relative z-10 font-medium font-serif">
                      "{testimonials[testimonialIndex].content}"
                    </p>

                    <div className="flex items-center gap-6 mt-4 relative z-10">
                      <div className="w-16 h-16 rounded-full bg-brand/10 flex items-center justify-center text-brand text-2xl font-bold border-2 border-brand/20 shadow-[0_0_20px_rgba(0,102,255,0.1)] overflow-hidden">
                        <motion.div
                          whileHover={{ scale: 1.2, rotate: 10 }}
                          className="w-full h-full flex items-center justify-center bg-gradient-to-br from-brand/20 to-transparent"
                        >
                          {testimonials[testimonialIndex].name[0].toUpperCase()}
                        </motion.div>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="font-bold text-lg text-white">{testimonials[testimonialIndex].name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-brand text-sm font-medium">{testimonials[testimonialIndex].role}</span>
                          <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                          <span className="text-white/30 text-xs flex items-center gap-1">
                            <Check size={12} className="text-green-500" />
                            مشتري مؤكد
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Navigation Buttons */}
              <div className="flex justify-center items-center gap-6 mt-6">
                <button
                  onClick={prevTestimonial}
                  className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-brand hover:border-brand hover:shadow-[0_0_20px_rgba(0,102,255,0.4)] transition-all bg-white/5 backdrop-blur-sm group/btn"
                  aria-label="Previous testimonial"
                >
                  <ChevronRight size={24} className="group-hover/btn:-translate-x-0.5 transition-transform" />
                </button>

                {/* Indicators */}
                <div className="flex gap-2.5">
                  {testimonials.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setTestimonialIndex(idx)}
                      className={`h-2 rounded-full transition-all duration-300 relative overflow-hidden ${idx === testimonialIndex
                        ? "w-10 bg-brand/20"
                        : "w-2.5 bg-white/10 hover:bg-white/20"
                        }`}
                      aria-label={`Go to testimonial ${idx + 1}`}
                    >
                      {idx === testimonialIndex && (
                        <motion.div
                          layoutId="activeIndicator"
                          className="absolute inset-0 bg-brand rounded-full"
                          initial={false}
                          transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                      )}
                    </button>
                  ))}
                </div>

                <button
                  onClick={nextTestimonial}
                  className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-brand hover:border-brand hover:shadow-[0_0_20px_rgba(0,102,255,0.4)] transition-all bg-white/5 backdrop-blur-sm group/btn"
                  aria-label="Next testimonial"
                >
                  <ChevronLeft size={24} className="group-hover/btn:translate-x-0.5 transition-transform" />
                </button>
              </div>

              {/* Add Comment Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex justify-center mt-12"
              >
                <a
                  href="https://www.facebook.com/share/p/1MYoVWyHZX/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#1877F2]/10 hover:bg-[#1877F2]/20 text-[#1877F2] hover:text-white border border-[#1877F2]/30 hover:border-[#1877F2] rounded-full font-bold transition-all duration-300 hover:shadow-[0_0_20px_rgba(24,119,242,0.4)] hover:-translate-y-1"
                >
                  <Facebook size={20} />
                  <span>أضف تقييمك على فيسبوك</span>
                </a>
              </motion.div>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-bg border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-1 font-bold text-xl">
            متجر اللورد <VerifiedBadge />
          </div>
          <p className="text-white/40 text-sm">© 2026 — الموقع الرسمي</p>
          <div className="flex gap-6">
            <a href="https://www.facebook.com/share/1DhkSo7D3R/" target="_blank" rel="noopener noreferrer">
              <Facebook size={18} className="text-white/40 hover:text-brand cursor-pointer transition-colors" />
            </a>
            <a href="https://www.instagram.com/0_allord?igsh=bnAzc2NyNXpleGN0" target="_blank" rel="noopener noreferrer">
              <Instagram size={18} className="text-white/40 hover:text-brand cursor-pointer transition-colors" />
            </a>
            <a href="https://t.me/allord00o" target="_blank" rel="noopener noreferrer">
              <Send size={18} className="text-white/40 hover:text-brand cursor-pointer transition-colors" />
            </a>
          </div>
        </div>
      </footer>

      {/* Scroll to Top */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-8 left-8 w-12 h-12 bg-brand text-white rounded-full flex items-center justify-center shadow-lg z-50 hover:bg-brand-hover transition-colors"
        >
          <ChevronUp size={24} />
        </button>
      )}
    </div>
  );
}
