import { useEffect, useRef, useState } from "react";

// import type { PointerEvent as ReactPointerEvent } from "react";

import { motion } from "motion/react";

import { gsap } from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";

import type { Swiper as SwiperInstance } from "swiper";

import { FreeMode } from "swiper/modules";

import { Swiper, SwiperSlide } from "swiper/react";

import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Menu,
  X,
} from "lucide-react";

import "swiper/css";

import "../styles/portfolio.css";

import Header from "./components/Header.tsx";
import WorkSection from "./components/Projects.tsx";
import ServicesSection from "./components/Services.tsx";
import AboutSection from "./components/About.tsx";
import ContactSection from "./components/Contact.tsx";
import MyToolkit from "./components/MyToolkit.tsx";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rootRef = useRef<HTMLElement>(null);

  // const testimonialSwiperRef = useRef<SwiperInstance | null>(null);

  // const testimonialProgressRef = useRef<HTMLSpanElement>(null);

  // const [contactStatus, setContactStatus] = useState("");

  // const sendContactEmail = (event: ReactFormEvent<HTMLFormElement>) => {
  //   event.preventDefault();

  //   const form = event.currentTarget;

  //   const data = new FormData(form);

  //   const name = String(data.get("name") ?? "").trim();

  //   const email = String(data.get("email") ?? "").trim();

  //   const subject = String(data.get("subject") ?? "").trim();

  //   const message = String(data.get("message") ?? "").trim();

  //   const body = [`Name: ${name}`, `Email: ${email}`, "", message].join("\n");

  //   const mailto = `mailto:jordannares21@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  //   setContactStatus(
  //     "Your email app is opening with the message ready to send.",
  //   );

  //   window.location.href = mailto;
  // };

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".site-header", {
        y: -35,

        opacity: 0,

        duration: 0.8,

        ease: "power3.out",
      });

      gsap.from(".portrait-wrap", {
        opacity: 0,

        scale: 0.96,

        duration: 1.2,

        delay: 0.15,

        ease: "power2.out",
      });

      gsap.from(".gs-reveal", {
        y: 28,

        opacity: 0,

        duration: 0.8,

        stagger: 0.1,

        delay: 0.35,

        ease: "power3.out",
      });

      gsap.from(".feature-card", {
        x: -45,

        opacity: 0,

        rotate: -2,

        duration: 0.9,

        delay: 1.5,

        ease: "back.out(1.5)",
      });

      gsap.from(".availability", {
        x: -45,

        opacity: 0,

        rotate: -2,

        duration: 1.5,

        delay: 1,

        ease: "back.out(1.5)",
      });

      gsap.from(".art-mark", {
        x: 50,

        opacity: 0,

        duration: 0.9,

        delay: 0.85,

        ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>(".section-reveal").forEach((section) => {
        gsap.from(section, {
          y: 48,

          opacity: 0,

          duration: 0.9,

          ease: "power3.out",

          scrollTrigger: {
            trigger: section,

            start: "top 82%",

            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <main id="top" className="portfolio" ref={rootRef}>
      <Header />

      <div className="portfolio-layout">
        <MyToolkit />

        <div className="portfolio-content">
          <WorkSection />

          <ServicesSection />

          <AboutSection />

          <ContactSection />
        </div>
      </div>
    </main>
  );
}
