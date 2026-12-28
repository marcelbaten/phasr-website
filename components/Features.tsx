"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

const iconPaths = [
  "M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5",
  "M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99",
  "M3 3v1.5M3 21v-6m0 0l2.77-.693a9 9 0 016.208.682l.108.054a9 9 0 006.086.71l3.114-.732a48.524 48.524 0 01-.005-10.499l-3.11.732a9 9 0 01-6.085-.711l-.108-.054a9 9 0 00-6.208-.682L3 4.5M3 15V4.5",
  "M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z",
  "M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z",
  "M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3",
];

const colors = [
  "from-blue-500/20 to-blue-600/5",
  "from-green-500/20 to-green-600/5",
  "from-purple-500/20 to-purple-600/5",
  "from-amber-500/20 to-amber-600/5",
  "from-rose-500/20 to-rose-600/5",
  "from-cyan-500/20 to-cyan-600/5",
];
const accents = ["text-blue-400", "text-green-400", "text-purple-400", "text-amber-400", "text-rose-400", "text-cyan-400"];

export default function Features() {
  const { t } = useLanguage();

  return (
    <section id="features" className="py-24 bg-navy-deeper">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-3">
            {t.features.eyebrow}
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            {t.features.heading1}
            <br />
            <span className="gradient-text">{t.features.heading2}</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            {t.features.subline}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.features.items.map((item, i) => (
            <div
              key={item.title}
              className={`glass rounded-3xl p-8 bg-gradient-to-br ${colors[i]} hover:border-white/15 transition-all hover:-translate-y-1`}
            >
              <div className={`${accents[i]} mb-5`}>
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={iconPaths[i]} />
                </svg>
              </div>
              <h3 className="text-white text-xl font-bold mb-1">{item.title}</h3>
              <p className={`${accents[i]} text-xs font-medium mb-3`}>
                {item.subtitle}
              </p>
              <p className="text-white/60 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
