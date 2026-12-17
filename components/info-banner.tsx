"use client";
import { useState, useEffect } from "react";
import { X, TrendingUp, DollarSign, Cpu, Palette, Globe, Clock, Banknote } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/types";

const factIcons = [Palette, Cpu, Globe];

export const InfoBanner = ({
  banner,
  locale,
}: {
  banner: Dictionary["banner"];
  locale: string;
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [uf, setUf] = useState<string | null>(null);
  const [dolar, setDolar] = useState<string | null>(null);
  const [euro, setEuro] = useState<string | null>(null);
  const [time, setTime] = useState("");

  // Actualizar la hora cada segundo
  useEffect(() => {
    const updateTime = () => {
      setTime(
        new Intl.DateTimeFormat(locale, {
          timeZone: "America/Santiago",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date())
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [locale]);

  // Obtener indicadores económicos reales desde mindicador.cl
  useEffect(() => {
    fetch("https://mindicador.cl/api")
      .then((res) => res.json())
      .then((data) => {
        if (data.uf) setUf(data.uf.valor.toLocaleString(locale));
        if (data.dolar) setDolar(data.dolar.valor.toLocaleString(locale));
        if (data.euro) setEuro(data.euro.valor.toLocaleString(locale));
      })
      .catch(() => {
        // Si la API falla, se muestran solo los datos estáticos
      });
  }, [locale]);

  const allFacts = [
    { icon: Clock, text: `${banner.timeLabel}: ${time}` },
    ...banner.facts.map((text, i) => ({ icon: factIcons[i] ?? Globe, text })),
    ...(uf ? [{ icon: TrendingUp, text: `${banner.ufLabel}: $${uf} (${banner.source})` }] : []),
    ...(dolar ? [{ icon: DollarSign, text: `${banner.dollarLabel}: $${dolar} (${banner.source})` }] : []),
    ...(euro ? [{ icon: Banknote, text: `${banner.euroLabel}: $${euro} (${banner.source})` }] : []),
  ];

  useEffect(() => {
    if (!isVisible) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % allFacts.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isVisible, allFacts.length]);

  if (!isVisible) return null;

  const currentFact = allFacts[currentIndex % allFacts.length];

  return (
    <div className="fixed top-16 left-0 right-0 z-40 bg-accent/10 border-b border-accent/20 backdrop-blur-md">
      <div className="mx-auto max-w-5xl px-6 py-2 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-hidden min-w-0">
          <currentFact.icon className="h-4 w-4 text-accent shrink-0" />
          <div className="relative h-5 overflow-hidden">
            <p
              key={currentIndex}
              className="animate-fade-in text-xs md:text-sm text-gray-300 truncate"
            >
              {currentFact.text}
            </p>
          </div>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="text-gray-500 hover:text-white transition-colors shrink-0"
          aria-label={banner.close}
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
