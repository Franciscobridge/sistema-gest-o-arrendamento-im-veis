"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronRight,
  ChevronLeft,
  ArrowLeft,
  Heart,
  Share2,
  MapPin,
  BedDouble,
  Bath,
  Maximize2,
  Calendar,
  Zap,
  CalendarCheck,
  Wifi,
  Wind,
  Car,
  Clock,
  BadgeCheck,
  Train,
  Star,
  ArrowRight,
  Building2,
} from "lucide-react";

/* ─── types ────────────────────────────────────────────────── */
type Imovel = {
  titulo: string;
  localizacao: string;
  preco: number;
  tipologia: string;
  descricao: string;
  area: number;
  quartos: number;
  wc: number;
  ano: number;
  certificadoEnergetico: string;
  equipamentos: string[];
  proprietario: string;
  membroDesde: string;
  tempoResposta: string;
  disponibilidade: string;
  zonaDescricao?: string;
  transportes?: string[];
  pontosInteresse?: string[];
  images: string[];
};

/* ─── mock data ────────────────────────────────────────────── */
const IMOVEIS: Record<string, Imovel> = {
  "1": {
    titulo: "T2 com varanda em Lisboa",
    localizacao: "Lisboa, Arroios",
    preco: 950,
    tipologia: "T2",
    area: 75,
    quartos: 2,
    wc: 1,
    ano: 1995,
    certificadoEnergetico: "C",
    descricao:
      "Apartamento luminoso com varanda virada a sul, ideal para quem procura luz natural e espaço para uma pequena horta ou zona de lazer. Cozinha equipada com electrodomésticos e casa de banho renovada. Sala de estar ampla com acesso à varanda. Próximo do metro (Arroios e Intendente) e de supermercados, cafés e comércio. Disponível a partir de março. Aceita animais de pequeno porte mediante acordo.",
    equipamentos: ["Wi-Fi incluído", "Ar condicionado", "Varanda", "Cozinha equipada", "Aquecimento"],
    proprietario: "Maria S.",
    membroDesde: "Jan 2023",
    tempoResposta: "Responde em menos de 24h",
    disponibilidade: "A partir de 1 março 2025",
    zonaDescricao: "Arroios é uma freguesia central de Lisboa, com boa oferta de transportes (metro, autocarros) e comércio local. Zona calma mas com vida de bairro.",
    transportes: ["Metro Arroios (Linha Verde)", "Metro Intendente (Linha Verde)", "Autocarros 708, 735, 760"],
    pontosInteresse: ["Mercado de Arroios", "Jardins próximos", "Universidades (15 min)"],
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=80",
      "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=900&q=80",
      "https://images.unsplash.com/photo-1556039469-f09523e17bc6?w=900&q=80",
      "https://images.unsplash.com/photo-1556084299-76767810026b?w=900&q=80",
      "https://images.unsplash.com/photo-1556084299-de678285c065?w=900&q=80",
    ],
  },
  "2": {
    titulo: "Apartamento T1 renovado",
    localizacao: "Porto, Cedofeita",
    preco: 720,
    tipologia: "T1",
    area: 45,
    quartos: 1,
    wc: 1,
    ano: 2010,
    certificadoEnergetico: "B",
    descricao:
      "T1 totalmente renovado em 2023, com aquecimento central e janelas de vidro duplo. Cozinha aberta para a sala, casa de banho moderna. Zona calma e bem servida de transportes (metro e autocarros). Ideal para profissional ou estudante. Sem fiadores; pede-se primeiro mês + caução.",
    equipamentos: ["Wi-Fi incluído", "Aquecimento central", "Janelas duplas", "Cozinha equipada"],
    proprietario: "João P.",
    membroDesde: "Mai 2022",
    tempoResposta: "Responde em menos de 12h",
    disponibilidade: "Imediato",
    zonaDescricao: "Cedofeita é uma das zonas mais procuradas do Porto, com comércio, restaurantes e boa ligação ao centro e à Avenida dos Aliados.",
    transportes: ["Metro Casa da Música", "Autocarros 201, 207", "STCP"],
    pontosInteresse: ["Rua de Cedofeita", "Parque da Cidade (15 min)", "Centro do Porto (10 min)"],
    images: [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900&q=80",
      "https://images.unsplash.com/photo-1556084299-de678285c065?w=900&q=80",
      "https://images.unsplash.com/photo-1556039469-f09523e17bc6?w=900&q=80",
      "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=900&q=80",
      "https://images.unsplash.com/photo-1556084299-76767810026b?w=900&q=80",
    ],
  },
  "3": {
    titulo: "Moradia T3 com jardim",
    localizacao: "Sintra, Massamá",
    preco: 1200,
    tipologia: "T3",
    area: 120,
    quartos: 3,
    wc: 2,
    ano: 2005,
    certificadoEnergetico: "C",
    descricao:
      "Moradia com jardim, garagem para um carro e arrecadação. Sala ampla, cozinha e wc de apoio no rés-do-chão. No primeiro andar: 3 quartos e casa de banho completa. Ideal para família. Inclui água e condomínio. Zona residencial tranquila, com escolas e supermercados próximos.",
    equipamentos: ["Garagem", "Jardim", "Arrecadação", "Aquecimento", "Cozinha equipada"],
    proprietario: "Ana R.",
    membroDesde: "Set 2021",
    tempoResposta: "Responde em menos de 24h",
    disponibilidade: "A partir de 15 fev 2025",
    zonaDescricao: "Massamá oferece boa ligação a Lisboa (comboio e A16), com escolas, centros de saúde e comércio local. Zona familiar.",
    transportes: ["Comboio Massamá (Linha de Sintra)", "Autocarros 166, 171"],
    pontosInteresse: ["Escolas e infantários", "Parques", "Lisboa 25 min de comboio"],
    images: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=900&q=80",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80",
      "https://images.unsplash.com/photo-1556084299-76767810026b?w=900&q=80",
      "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=900&q=80",
    ],
  },
  "4": {
    titulo: "T2 luminoso junto ao metro",
    localizacao: "Lisboa, Campo de Ourique",
    preco: 1100,
    tipologia: "T2",
    area: 68,
    quartos: 2,
    wc: 1,
    ano: 2018,
    certificadoEnergetico: "B",
    descricao:
      "Apartamento em prédio recente, a 5 min a pé do metro. Sala e cozinha em open space, dois quartos e casa de banho. Varanda com boa exposição solar. Campo de Ourique é uma zona muito procurada pela qualidade de vida e oferta comercial.",
    equipamentos: ["Wi-Fi", "Varanda", "Cozinha equipada", "Ar condicionado"],
    proprietario: "Pedro M.",
    membroDesde: "Mar 2024",
    tempoResposta: "Responde em menos de 24h",
    disponibilidade: "A partir de 1 abr 2025",
    zonaDescricao: "Campo de Ourique é um bairro histórico com mercado, jardins e boa oferta de transportes e comércio.",
    transportes: ["Metro Rato", "Elétrico 28", "Autocarros 758, 773"],
    pontosInteresse: ["Mercado de Campo de Ourique", "Jardim da Estrela", "Centro (15 min)"],
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=80",
      "https://images.unsplash.com/photo-1556039469-f09523e17bc6?w=900&q=80",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900&q=80",
    ],
  },
  "5": {
    titulo: "Estúdio mobilado no centro",
    localizacao: "Braga, Centro",
    preco: 550,
    tipologia: "T0",
    area: 32,
    quartos: 0,
    wc: 1,
    ano: 2020,
    certificadoEnergetico: "A",
    descricao:
      "Estúdio mobilado e equipado, pronto a habitar. Inclui cama, secretária, cozinha equipada e casa de banho. Wi-Fi e aquecimento incluídos. Ideal para estudante ou profissional. Centro de Braga, a pé da universidade e comércio.",
    equipamentos: ["Wi-Fi", "Mobilado", "Aquecimento", "Cozinha equipada"],
    proprietario: "Rita L.",
    membroDesde: "Nov 2023",
    tempoResposta: "Responde em menos de 12h",
    disponibilidade: "Imediato",
    zonaDescricao: "Centro histórico de Braga, com universidade, comércio e transportes à porta.",
    transportes: ["Autocarros TUB", "Estação de comboio (10 min)"],
    pontosInteresse: ["Universidade do Minho", "Centro histórico", "Comércio e restauração"],
    images: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&q=80",
      "https://images.unsplash.com/photo-1556084299-de678285c065?w=900&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=900&q=80",
      "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=900&q=80",
      "https://images.unsplash.com/photo-1556039469-f09523e17bc6?w=900&q=80",
    ],
  },
  "6": {
    titulo: "T3 com terraço e vistas",
    localizacao: "Cascais, Estoril",
    preco: 1650,
    tipologia: "T3",
    area: 95,
    quartos: 3,
    wc: 2,
    ano: 2015,
    certificadoEnergetico: "B",
    descricao:
      "Apartamento de luxo com terraço e vistas para o mar. Sala e cozinha de conceção aberta, 3 quartos (um suite) e 2 casas de banho. Garagem incluída. Zona premium, perto da praia e do casino. Condomínio com piscina e jardins.",
    equipamentos: ["Terraço", "Ar condicionado", "Garagem", "Piscina (condomínio)", "Vistas mar"],
    proprietario: "Carlos F.",
    membroDesde: "Jun 2020",
    tempoResposta: "Responde em menos de 24h",
    disponibilidade: "A partir de 1 jun 2025",
    zonaDescricao: "Estoril é uma das zonas mais valorizadas da linha de Cascais, com praias, casino e boa ligação a Lisboa.",
    transportes: ["Comboio Estoril (Linha de Cascais)", "Autocarros Mafra/Cascais"],
    pontosInteresse: ["Praia do Tamariz", "Casino Estoril", "Lisboa 30 min de comboio"],
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=900&q=80",
      "https://images.unsplash.com/photo-1556084299-76767810026b?w=900&q=80",
    ],
  },
};

/* ─── helpers ──────────────────────────────────────────────── */
function getSemelhantes(id: string) {
  const current = IMOVEIS[id];
  if (!current) return [];
  return Object.entries(IMOVEIS)
    .filter(([k]) => k !== id)
    .slice(0, 3)
    .map(([k, v]) => ({ id: k, ...v }));
}

function EqIcon({ eq }: { eq: string }) {
  const lower = eq.toLowerCase();
  if (lower.includes("wi-fi")) return <Wifi size={14} className="text-emerald-500" />;
  if (lower.includes("ar condicionado")) return <Wind size={14} className="text-emerald-500" />;
  if (lower.includes("garagem")) return <Car size={14} className="text-emerald-500" />;
  return <span className="text-emerald-500">✦</span>;
}

/* ─── carousel ─────────────────────────────────────────────── */
function Carousel({ images }: { images: string[] }) {
  const [idx, setIdx] = useState(0);

  const prev = useCallback(() => setIdx((i) => (i === 0 ? images.length - 1 : i - 1)), [images.length]);
  const next = useCallback(() => setIdx((i) => (i === images.length - 1 ? 0 : i + 1)), [images.length]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [prev, next]);

  return (
    <div className="w-full">
      {/* Main image */}
      <div className="relative w-full overflow-hidden rounded-2xl bg-neutral-200" style={{ aspectRatio: "16/9" }}>
        {images.map((src, i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-500 ease-in-out"
            style={{ opacity: i === idx ? 1 : 0, zIndex: i === idx ? 1 : 0 }}
          >
            <Image src={src} alt={`Foto ${i + 1}`} fill className="object-cover" sizes="(max-width: 768px) 100vw, 800px" priority={i === 0} />
          </div>
        ))}

        {/* Gradient overlay at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-linear-to-t from-black/40 to-transparent z-[2]" />

        {/* Counter badge */}
        <div className="absolute top-3 right-3 z-[3] flex items-center rounded-full bg-black/50 px-2.5 py-1 backdrop-blur">
          <span className="text-xs font-semibold text-white">{idx + 1} / {images.length}</span>
        </div>

        {/* Prev / Next arrows */}
        <button
          onClick={prev}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-[3] flex h-9 w-9 items-center justify-center rounded-full bg-white/80 shadow-sm backdrop-blur transition-colors hover:bg-white"
          aria-label="Imagem anterior"
        >
          <ChevronLeft size={20} className="text-neutral-800" />
        </button>
        <button
          onClick={next}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-[3] flex h-9 w-9 items-center justify-center rounded-full bg-white/80 shadow-sm backdrop-blur transition-colors hover:bg-white"
          aria-label="Próxima imagem"
        >
          <ChevronRight size={20} className="text-neutral-800" />
        </button>

        {/* Dot indicators */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-[3] flex gap-1.5">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className={`h-2 rounded-full transition-all duration-300 ${i === idx ? "w-5 bg-white" : "w-2 bg-white/50 hover:bg-white/80"}`}
              aria-label={`Ir para foto ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Thumbnails strip */}
      <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
        {images.map((src, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition-all duration-200 ${i === idx ? "border-emerald-500 shadow-sm" : "border-transparent hover:border-neutral-300"
              }`}
          >
            <Image src={src} alt={`Miniatura ${i + 1}`} fill className="object-cover" sizes="96px" />
            {i !== idx && <div className="absolute inset-0 bg-black/10" />}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─── page ─────────────────────────────────────────────────── */
export default function ImovelDetalhePage({ id }: { id: string }) {
  const imovel = IMOVEIS[id];
  if (!imovel) return null;
  const semelhantes = getSemelhantes(id);

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* ── top bar ───────────────────────────────────────── */}
      <div className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
          {/* breadcrumb */}
          <nav className="flex items-center gap-1.5 text-xs text-neutral-400" aria-label="Navegação">
            <Link href="/" className="hover:text-emerald-600 transition-colors">Início</Link>
            <ChevronRight size={12} className="text-neutral-300" />
            <Link href="/imoveis" className="hover:text-emerald-600 transition-colors">Imóveis</Link>
            <ChevronRight size={12} className="text-neutral-300" />
            <span className="text-neutral-600 font-medium truncate max-w-[180px]">{imovel.titulo}</span>
          </nav>

          {/* back button (mobile) */}
          <Link href="/imoveis" className="mt-3 inline-flex items-center gap-1.5 text-sm text-neutral-500 hover:text-emerald-600 transition-colors sm:hidden">
            <ArrowLeft size={15} /> Voltar
          </Link>
        </div>
      </div>

      {/* ── body ──────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="flex flex-col gap-8 lg:flex-row">

          {/* ─── LEFT COLUMN ────────────────────────────── */}
          <div className="min-w-0 flex-1">

            {/* Carousel */}
            <Carousel images={imovel.images} />

            {/* Header info */}
            <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 mb-2">
                  <Building2 size={13} className="text-emerald-600" />
                  <span className="text-xs font-semibold text-emerald-700">{imovel.tipologia} · {imovel.area} m²</span>
                </div>
                <h1 className="text-2xl font-bold text-neutral-900 sm:text-3xl">{imovel.titulo}</h1>
                <p className="mt-1.5 flex items-center gap-1.5 text-sm text-neutral-500">
                  <MapPin size={14} className="text-neutral-400" />
                  {imovel.localizacao}
                </p>
              </div>
              {/* action buttons (desktop only — mobile sees sticky card) */}
              <div className="hidden sm:flex items-center gap-2">
                <button type="button" className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-600 transition-colors hover:border-red-300 hover:text-red-500" title="Guardar">
                  <Heart size={18} />
                </button>
                <button type="button" className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-600 transition-colors hover:border-emerald-300 hover:text-emerald-600" title="Partilhar">
                  <Share2 size={18} />
                </button>
              </div>
            </div>

            {/* Specs bar */}
            <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-6">
              {[
                { icon: BedDouble, label: imovel.quartos === 0 ? "Estúdio" : `${imovel.quartos} Quartos` },
                { icon: Bath, label: `${imovel.wc} WC` },
                { icon: Maximize2, label: `${imovel.area} m²` },
                { icon: Calendar, label: `Ano ${imovel.ano}` },
                { icon: Zap, label: `Cert. ${imovel.certificadoEnergetico}` },
                { icon: CalendarCheck, label: imovel.disponibilidade.includes("Imediato") ? "Imediato" : "Agendado" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-1.5 rounded-xl border border-neutral-100 bg-white p-3 text-center shadow-sm">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50">
                    <Icon size={18} className="text-emerald-600" strokeWidth={1.8} />
                  </div>
                  <span className="text-xs font-medium text-neutral-600">{label}</span>
                </div>
              ))}
            </div>

            {/* Descrição */}
            <section className="mt-8">
              <div className="flex items-center gap-2 mb-3">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-0.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">Descrição</span>
                </div>
              </div>
              <p className="whitespace-pre-line text-sm text-neutral-600 leading-relaxed">{imovel.descricao}</p>
            </section>

            {/* Equipamentos */}
            <section className="mt-8">
              <div className="flex items-center gap-2 mb-3">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-0.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">Equipamentos</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {imovel.equipamentos.map((eq) => (
                  <span key={eq} className="flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-3.5 py-1.5 text-sm font-medium text-emerald-700">
                    <EqIcon eq={eq} />
                    {eq}
                  </span>
                ))}
              </div>
            </section>

            {/* Localização */}
            <section className="mt-8 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50">
                  <MapPin size={16} className="text-emerald-600" />
                </div>
                <h2 className="font-semibold text-neutral-900">Localização</h2>
              </div>

              {imovel.zonaDescricao && (
                <p className="text-sm text-neutral-600 leading-relaxed">{imovel.zonaDescricao}</p>
              )}

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {/* Transportes */}
                {imovel.transportes && imovel.transportes.length > 0 && (
                  <div>
                    <div className="flex items-center gap-1.5 mb-2">
                      <Train size={14} className="text-emerald-600" />
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Transportes</h3>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      {imovel.transportes.map((t) => (
                        <div key={t} className="flex items-start gap-2 text-sm text-neutral-600">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                          {t}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Pontos de interesse */}
                {imovel.pontosInteresse && imovel.pontosInteresse.length > 0 && (
                  <div>
                    <div className="flex items-center gap-1.5 mb-2">
                      <Star size={14} className="text-emerald-600" />
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Pontos de interesse</h3>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      {imovel.pontosInteresse.map((p) => (
                        <div key={p} className="flex items-start gap-2 text-sm text-neutral-600">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                          {p}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Map placeholder */}
              <div className="mt-5 h-48 rounded-xl bg-neutral-100 flex items-center justify-center border border-dashed border-neutral-200">
                <div className="flex flex-col items-center gap-1.5 text-neutral-400">
                  <MapPin size={22} className="text-neutral-300" />
                  <span className="text-xs">Mapa interativo (em breve)</span>
                </div>
              </div>
            </section>

            {/* Proprietário */}
            <section className="mt-6 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50">
                  <BadgeCheck size={16} className="text-emerald-600" />
                </div>
                <h2 className="font-semibold text-neutral-900">Proprietário</h2>
              </div>

              <div className="flex items-center gap-4">
                {/* Avatar */}
                <div className="relative">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 ring-2 ring-emerald-200">
                    <span className="text-lg font-bold text-emerald-700">{imovel.proprietario.charAt(0)}</span>
                  </div>
                  <div className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 ring-2 ring-white">
                    <BadgeCheck size={12} className="text-white" />
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="font-semibold text-neutral-900">{imovel.proprietario}</p>
                  </div>
                  <p className="text-xs text-neutral-400">Membro desde {imovel.membroDesde}</p>
                  <div className="mt-1 flex items-center gap-1.5 text-xs text-neutral-500">
                    <Clock size={12} className="text-emerald-500" />
                    {imovel.tempoResposta}
                  </div>
                </div>
              </div>

              {/* CTAs */}
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href={`/imoveis/${id}/contactar`}
                  className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-700 hover:shadow-md"
                >
                  Contactar proprietário <ArrowRight size={15} />
                </Link>
                <Link
                  href={`/arrendamento/${id}`}
                  className="flex-1 flex items-center justify-center rounded-xl border border-neutral-200 bg-white px-5 py-3 text-sm font-semibold text-neutral-700 transition-all hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
                >
                  Iniciar arrendamento
                </Link>
              </div>
            </section>
          </div>

          {/* ─── RIGHT COLUMN — Sticky price card ──────── */}
          <aside className="w-full shrink-0 lg:w-80">
            <div className="sticky top-20 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
              {/* Price */}
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-3xl font-bold text-neutral-900">
                    {imovel.preco.toLocaleString()}
                    <span className="text-base font-normal text-neutral-400"> €</span>
                  </p>
                  <p className="text-xs text-neutral-400">por mês</p>
                </div>
                {/* Heart + Share */}
                <div className="flex items-center gap-2">
                  <button type="button" className="flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 text-neutral-500 transition-colors hover:border-red-300 hover:text-red-500" title="Guardar">
                    <Heart size={17} />
                  </button>
                  <button type="button" className="flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 text-neutral-500 transition-colors hover:border-emerald-300 hover:text-emerald-600" title="Partilhar">
                    <Share2 size={17} />
                  </button>
                </div>
              </div>

              {/* Divider */}
              <div className="my-4 border-t border-neutral-100" />

              {/* Quick specs */}
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1.5 text-neutral-500"><Building2 size={14} /> Tipologia</span>
                  <span className="font-semibold text-neutral-800">{imovel.tipologia}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1.5 text-neutral-500"><BedDouble size={14} /> Quartos</span>
                  <span className="font-semibold text-neutral-800">{imovel.quartos === 0 ? "Estúdio" : imovel.quartos}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1.5 text-neutral-500"><Bath size={14} /> WC</span>
                  <span className="font-semibold text-neutral-800">{imovel.wc}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1.5 text-neutral-500"><Maximize2 size={14} /> Área</span>
                  <span className="font-semibold text-neutral-800">{imovel.area} m²</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1.5 text-neutral-500"><MapPin size={14} /> Localização</span>
                  <span className="font-semibold text-neutral-800 text-right max-w-[140px] truncate">{imovel.localizacao}</span>
                </div>
              </div>

              {/* Availability badge */}
              <div className={`mt-4 flex items-center gap-2 rounded-lg px-3 py-2 ${imovel.disponibilidade === "Imediato" ? "bg-emerald-50 border border-emerald-200" : "bg-amber-50 border border-amber-200"}`}>
                <CalendarCheck size={15} className={imovel.disponibilidade === "Imediato" ? "text-emerald-600" : "text-amber-600"} />
                <span className={`text-xs font-semibold ${imovel.disponibilidade === "Imediato" ? "text-emerald-700" : "text-amber-700"}`}>
                  {imovel.disponibilidade}
                </span>
              </div>

              {/* Divider */}
              <div className="my-4 border-t border-neutral-100" />

              {/* CTAs */}
              <Link
                href={`/imoveis/${id}/contactar`}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-700 hover:shadow-md"
              >
                Contactar proprietário <ArrowRight size={15} />
              </Link>
              <Link
                href={`/arrendamento/${id}`}
                className="mt-2.5 flex w-full items-center justify-center rounded-xl border border-neutral-200 bg-white px-5 py-3 text-sm font-semibold text-neutral-700 transition-all hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
              >
                Iniciar arrendamento
              </Link>

              {/* Trust line */}
              <p className="mt-4 text-center text-[11px] text-neutral-400">
                Transações seguras · Contrato digital · Suporte 24/7
              </p>
            </div>
          </aside>
        </div>

        {/* ── Imóveis semelhantes ───────────────────────────── */}
        {semelhantes.length > 0 && (
          <section className="mt-14">
            <div className="flex items-end justify-between gap-3 mb-6">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 mb-2">
                  <Building2 size={13} className="text-emerald-600" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">Semelhantes</span>
                </div>
                <h2 className="text-xl font-bold text-neutral-900">Imóveis semelhantes</h2>
              </div>
              <Link href="/imoveis" className="hidden items-center gap-1.5 text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors sm:flex">
                Ver todos <ArrowRight size={15} />
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {semelhantes.map((s, i) => (
                <Link
                  key={s.id}
                  href={`/imoveis/${s.id}`}
                  className="group block overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg hover:border-emerald-200"
                >
                  {/* Image */}
                  <div className="relative aspect-4/3 overflow-hidden bg-neutral-200">
                    <Image
                      src={s.images[0]}
                      alt={s.titulo}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 350px"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    {/* Hover CTA */}
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 flex justify-center translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-neutral-800 shadow-md backdrop-blur">
                        Ver detalhes <ArrowRight size={12} />
                      </span>
                    </div>
                  </div>
                  {/* Info */}
                  <div className="p-4">
                    <span className="inline-flex items-center rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-600">
                      {s.tipologia} · {s.area} m²
                    </span>
                    <h3 className="mt-2 font-semibold text-neutral-900 group-hover:text-emerald-700 transition-colors">{s.titulo}</h3>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-neutral-500">
                      <MapPin size={13} className="text-neutral-400" />
                      {s.localizacao}
                    </p>
                    <p className="mt-2 text-base font-bold text-neutral-900">
                      {s.preco.toLocaleString()} <span className="text-xs font-normal text-neutral-400">€/mês</span>
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}