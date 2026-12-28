"use client";

import Image from "next/image";
import PhoneFrame from "@/components/PhoneFrame";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function Screens() {
  const { t, locale } = useLanguage();

  return (
    <section id="screens" className="py-24 bg-navy-dark">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-3">
            {t.screens.eyebrow}
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-white">
            {t.screens.heading1}{" "}
            <span className="gradient-text">{t.screens.heading2}</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14 mb-20">
          {t.screens.items.map((item) => (
            <div key={item.id} className="flex flex-col items-center text-center">
              <PhoneFrame
                src={`/screens/iphone-${item.id}-${locale}.webp`}
                alt={item.title}
                className="w-full max-w-[240px]"
              />
              <h3 className="text-white font-bold text-lg mt-6 mb-2">{item.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed max-w-[260px]">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-[2fr_1fr] gap-10 items-center">
          <div className="rounded-[28px] border-[10px] border-[#1a1a1a] ring-2 ring-white/10 overflow-hidden shadow-2xl">
            <Image
              src={`/screens/ipad-plan-${locale}.webp`}
              alt={t.screens.ipadTitle}
              width={1600}
              height={1271}
              sizes="(min-width: 1024px) 720px, 100vw"
              className="w-full h-auto"
            />
          </div>
          <div className="text-center lg:text-left">
            <h3 className="text-3xl font-black text-white mb-3">{t.screens.ipadTitle}</h3>
            <p className="text-white/60 leading-relaxed">{t.screens.ipadText}</p>
          </div>
        </div>

        <p className="text-white/30 text-xs text-center mt-12">{t.screens.note}</p>
      </div>
    </section>
  );
}
