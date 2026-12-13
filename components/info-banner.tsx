"use client";
import { useState, useEffect } from "react";
import { X, TrendingUp, DollarSign, Cpu, Palette, Globe, Clock, Banknote } from "lucide-react";

const staticFacts = [
  {
    icon: Palette,
    text: "Sabías que el color de este sitio es el Color del Año 2027: Aqua Splash (Pantone 14-4812).",
  },
  {
    icon: Cpu,
    text: "Este sitio está construido con Next.js 16, React 19 y Tailwind CSS 4, con asistencia de un agente de IA.",
  },
  {
    icon: Globe,
    text: "Dato Comercio: La integración de e-commerce permite a las empresas sincronizar inventarios en tiempo real.",
  },
];

export const InfoBanner = () => {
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
        new Intl.DateTimeFormat("es-CL", {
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
  }, []);

  // Obtener indicadores económicos reales desde mindicador.cl
  useEffect(() => {
    fetch("https://mindicador.cl/api")
      .then((res) => res.json())
      .then((data) => {
        if (data.uf) setUf(data.uf.valor.toLocaleString("es-CL"));
        if (data.dolar) setDolar(data.dolar.valor.toLocaleString("es-CL"));
        if (data.euro) setEuro(data.euro.valor.toLocaleString("es-CL"));
      })
      .catch(() => {
        // Si la API falla, se muestran solo los datos estáticos
      });
  }, []);

  const allFacts = [
    { icon: Clock, text: `Hora actual en Chile: ${time}` },
    ...staticFacts,
    ...(uf ? [{ icon: TrendingUp, text: `UF hoy: $${uf} (Fuente: mindicador.cl)` }] : []),
    ...(dolar ? [{ icon: DollarSign, text: `Dólar hoy: $${dolar} (Fuente: mindicador.cl)` }] : []),
    ...(euro ? [{ icon: Banknote, text: `Euro hoy: $${euro} (Fuente: mindicador.cl)` }] : []),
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
          aria-label="Cerrar banner"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
