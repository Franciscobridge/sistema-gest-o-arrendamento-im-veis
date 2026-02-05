"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  ArrowRight,
  Filter,
  Map,
  LayoutGrid,
  List,
  BedDouble,
  Bath,
  Maximize2,
  Wifi,
  Wind,
  Car,
  ChevronDown,
  RotateCcw,
  Building2,
  X,
  Search,
} from "lucide-react";

/* ─── mock data ────────────────────────────────────────────── */
const IMOVEIS = [
  {
    id: "1",
    titulo: "T2 com varanda em Lisboa",
    localizacao: "Lisboa, Arroios",
    preco: 950,
    tipologia: "T2",
    quartos: 2,
    wc: 1,
    area: 75,
    ano: 1995,
    equipamentos: ["Wi-Fi", "Ar condicionado", "Varanda"],
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80",
    destaque: true,
  },
  {
    id: "2",
    titulo: "Apartamento T1 renovado",
    localizacao: "Porto, Cedofeita",
    preco: 720,
    tipologia: "T1",
    quartos: 1,
    wc: 1,
    area: 45,
    ano: 2010,
    equipamentos: ["Wi-Fi", "Aquecimento central"],
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80",
    destaque: false,
  },
  {
    id: "3",
    titulo: "Moradia T3 com jardim",
    localizacao: "Sintra, Massamá",
    preco: 1200,
    tipologia: "T3",
    quartos: 3,
    wc: 2,
    area: 120,
    ano: 2005,
    equipamentos: ["Garagem", "Jardim", "Arrecadação"],
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&q=80",
    destaque: true,
  },
  {
    id: "4",
    titulo: "T2 luminoso junto ao metro",
    localizacao: "Lisboa, Campo de Ourique",
    preco: 1100,
    tipologia: "T2",
    quartos: 2,
    wc: 1,
    area: 68,
    ano: 2018,
    equipamentos: ["Wi-Fi", "Varanda", "Cozinha equipada"],
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
    destaque: false,
  },
  {
    id: "5",
    titulo: "Estúdio mobilado no centro",
    localizacao: "Braga, Centro",
    preco: 550,
    tipologia: "T0",
    quartos: 0,
    wc: 1,
    area: 32,
    ano: 2020,
    equipamentos: ["Wi-Fi", "Mobilado", "Aquecimento"],
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&q=80",
    destaque: false,
  },
  {
    id: "6",
    titulo: "T3 com terraço e vistas",
    localizacao: "Cascais, Estoril",
    preco: 1650,
    tipologia: "T3",
    quartos: 3,
    wc: 2,
    area: 95,
    ano: 2015,
    equipamentos: ["Terraço", "Ar condicionado", "Garagem"],
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&q=80",
    destaque: true,
  },
];

const EQUIPAMENTOS_OPTIONS = ["Wi-Fi", "Ar condicionado", "Garagem", "Varanda", "Jardim", "Terraço"];

/* ─── helpers ──────────────────────────────────────────────── */
function EqIcon({ eq }: { eq: string }) {
  const map: Record<string, typeof Wifi> = {
    "Wi-Fi": Wifi,
    "Ar condicionado": Wind,
    Garagem: Car,
  };
  const Icon = map[eq] ?? null;
  return Icon ? <Icon size={13} className="text-neutral-400" /> : null;
}

/* ─── page ─────────────────────────────────────────────────── */
export default function ImoveisPage() {
  const [eqs, setEqs] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");

  const toggleEq = (eq: string) =>
    setEqs((prev) =>
      prev.includes(eq) ? prev.filter((e) => e !== eq) : [...prev, eq]
    );

  const clearEqs = () => setEqs([]);

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* ── page hero ─────────────────────────────────────── */}
      <div className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
          {/* breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-neutral-400 mb-4">
            <Link href="/" className="hover:text-emerald-600 transition-colors">Início</Link>
            <ChevronDown size={12} className="-rotate-90" />
            <span className="text-neutral-600 font-medium">Imóveis</span>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <div>
              {/* pill badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 mb-3">
                <Building2 size={13} className="text-emerald-600" />
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">Listagens</span>
              </div>
              <h1 className="text-2xl font-bold text-neutral-900 sm:text-3xl">Imóveis para arrendar</h1>
              <p className="mt-1.5 text-sm text-neutral-500">
                Pesquisa por localização, tipologia e preço. Encontra a casa ideal.
              </p>
            </div>

            {/* quick search */}
            <div className="relative w-full sm:w-72">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                placeholder="Pesquisa rápida…"
                className="w-full rounded-xl border border-neutral-200 bg-neutral-50 pl-9 pr-4 py-2.5 text-sm text-neutral-800 placeholder:text-neutral-400 focus:border-emerald-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100 transition-all"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── body ──────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="flex flex-col gap-8 lg:flex-row">

          {/* ── SIDEBAR ─────────────────────────────────── */}
          <aside className="w-full shrink-0 lg:w-64">
            <div className="sticky top-20 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
              {/* header */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50">
                    <Filter size={16} className="text-emerald-600" />
                  </div>
                  <h2 className="font-semibold text-neutral-900">Filtros</h2>
                </div>
                {eqs.length > 0 && (
                  <button onClick={clearEqs} className="flex items-center gap-1 text-xs text-neutral-400 hover:text-emerald-600 transition-colors">
                    <RotateCcw size={11} /> Limpar
                  </button>
                )}
              </div>

              <div className="space-y-5">
                {/* Localização */}
                <div>
                  <label className="flex items-center gap-1.5 mb-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                    <MapPin size={12} /> Localização
                  </label>
                  <input
                    type="text"
                    placeholder="Cidade ou freguesia"
                    className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm text-neutral-800 placeholder:text-neutral-400 focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-100 transition-all"
                  />
                </div>

                {/* Tipologia */}
                <div>
                  <label className="flex items-center gap-1.5 mb-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                    <Building2 size={12} /> Tipologia
                  </label>
                  <div className="relative">
                    <select className="w-full appearance-none rounded-xl border border-neutral-200 px-3.5 py-2.5 pr-8 text-sm text-neutral-700 focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-100 transition-all bg-white">
                      <option value="">Todas</option>
                      <option value="t0">Estúdio / T0</option>
                      <option value="t1">T1</option>
                      <option value="t2">T2</option>
                      <option value="t3">T3</option>
                      <option value="t4">T4+</option>
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" />
                  </div>
                </div>

                {/* Quartos */}
                <div>
                  <label className="flex items-center gap-1.5 mb-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                    <BedDouble size={12} /> Quartos
                  </label>
                  <div className="flex gap-2">
                    {["Todos", "1+", "2+", "3+"].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className="flex-1 rounded-lg border border-neutral-200 py-2 text-xs font-medium text-neutral-600 transition-all hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Preço */}
                <div>
                  <label className="flex items-center gap-1.5 mb-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                    <span className="text-[11px] font-bold">€</span> Preço
                  </label>
                  <div className="flex items-center gap-2">
                    <div className="relative flex-1">
                      <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-neutral-400">min</span>
                      <input
                        type="number"
                        placeholder="0"
                        className="w-full rounded-xl border border-neutral-200 pl-8 pr-3 py-2.5 text-sm text-neutral-800 placeholder:text-neutral-400 focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-100 transition-all"
                      />
                    </div>
                    <span className="text-neutral-300">—</span>
                    <div className="relative flex-1">
                      <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-neutral-400">máx</span>
                      <input
                        type="number"
                        placeholder="2000"
                        className="w-full rounded-xl border border-neutral-200 pl-8 pr-3 py-2.5 text-sm text-neutral-800 placeholder:text-neutral-400 focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-100 transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Equipamentos — pill toggles */}
                <div>
                  <label className="flex items-center gap-1.5 mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                    <span className="text-[11px]">✦</span> Equipamentos
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {EQUIPAMENTOS_OPTIONS.map((eq) => {
                      const active = eqs.includes(eq);
                      return (
                        <button
                          key={eq}
                          type="button"
                          onClick={() => toggleEq(eq)}
                          className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-200 ${active
                            ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                            : "border-neutral-200 bg-white text-neutral-600 hover:border-neutral-300 hover:text-neutral-800"
                            }`}
                        >
                          <EqIcon eq={eq} />
                          {eq}
                          {active && <X size={11} className="text-emerald-500" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* CTA */}
                <button
                  type="button"
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-700 hover:shadow-md"
                >
                  <Filter size={15} />
                  Aplicar filtros
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </aside>

          {/* ── MAIN CONTENT ─────────────────────────────── */}
          <div className="min-w-0 flex-1">

            {/* top bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              {/* count */}
              <p className="text-sm text-neutral-500">
                <span className="text-lg font-bold text-emerald-600">{IMOVEIS.length}</span>{" "}
                imóveis encontrados
              </p>

              {/* controls */}
              <div className="flex items-center gap-2.5">
                {/* sort */}
                <div className="relative">
                  <select className="appearance-none rounded-xl border border-neutral-200 bg-white pl-3.5 pr-8 py-2 text-sm text-neutral-700 focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-100 transition-all">
                    <option value="recentes">Mais recentes</option>
                    <option value="preco-asc">Preço: menor primeiro</option>
                    <option value="preco-desc">Preço: maior primeiro</option>
                    <option value="area">Área: maior primeiro</option>
                  </select>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" />
                </div>

                {/* map button */}
                <Link
                  href="/imoveis/mapa"
                  className="flex items-center gap-1.5 rounded-xl border border-neutral-200 bg-white px-3.5 py-2 text-sm font-medium text-neutral-700 transition-all hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
                >
                  <Map size={15} /> Mapa
                </Link>

                {/* view toggle */}
                <div className="flex items-center rounded-xl border border-neutral-200 bg-white overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setViewMode("list")}
                    className={`flex h-9 w-9 items-center justify-center transition-colors ${viewMode === "list"
                      ? "bg-emerald-600 text-white"
                      : "text-neutral-500 hover:bg-neutral-50 hover:text-neutral-700"
                      }`}
                  >
                    <List size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("grid")}
                    className={`flex h-9 w-9 items-center justify-center transition-colors ${viewMode === "grid"
                      ? "bg-emerald-600 text-white"
                      : "text-neutral-500 hover:bg-neutral-50 hover:text-neutral-700"
                      }`}
                  >
                    <LayoutGrid size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* ── cards ───────────────────────────────────── */}
            <div className={`grid gap-4 ${viewMode === "grid" ? "sm:grid-cols-2" : "grid-cols-1"}`}>
              {IMOVEIS.map((imovel, i) => (
                <Link
                  key={imovel.id}
                  href={`/imoveis/${imovel.id}`}
                  className={`group block overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg hover:border-emerald-200 opacity-0 animate-fade-in-up ${viewMode === "list" ? "flex flex-col sm:flex-row" : ""
                    }`}
                  style={{ animationDelay: `${i * 0.06}s`, animationFillMode: "forwards" }}
                >
                  {/* image */}
                  <div className={`relative overflow-hidden bg-neutral-200 shrink-0 ${viewMode === "list" ? "h-48 w-full sm:h-auto sm:w-56" : "aspect-4/3 w-full"
                    }`}>
                    <Image
                      src={imovel.image}
                      alt={imovel.titulo}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 300px"
                    />
                    {/* gradient */}
                    <div className="absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    {/* badges */}
                    <div className="absolute left-2.5 top-2.5 flex gap-1.5">
                      {imovel.destaque && (
                        <span className="rounded-lg bg-white/92 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 backdrop-blur shadow-sm">
                          ✦ Destaque
                        </span>
                      )}
                      {imovel.ano >= 2018 && (
                        <span className="rounded-lg bg-emerald-600 px-2 py-0.5 text-[11px] font-semibold text-white shadow-sm">
                          Novo
                        </span>
                      )}
                    </div>
                    {/* hover cta */}
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 flex justify-center translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-neutral-800 shadow-md backdrop-blur">
                        Ver detalhes <ArrowRight size={12} />
                      </span>
                    </div>
                  </div>

                  {/* info */}
                  <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                    <div>
                      {/* tipologia pill */}
                      <span className="inline-flex items-center rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-600">
                        {imovel.tipologia} · {imovel.area} m²
                      </span>
                      {/* title */}
                      <h3 className="mt-2 font-semibold text-neutral-900 group-hover:text-emerald-700 transition-colors">
                        {imovel.titulo}
                      </h3>
                      {/* location */}
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-neutral-500">
                        <MapPin size={13} className="text-neutral-400" />
                        {imovel.localizacao}
                      </p>
                    </div>

                    {/* specs + price row */}
                    <div className="flex items-center justify-between">
                      {/* specs */}
                      <div className="flex items-center gap-3.5">
                        <span className="flex items-center gap-1 text-xs text-neutral-500">
                          <BedDouble size={14} className="text-neutral-400" />
                          {imovel.quartos === 0 ? "Estúdio" : `${imovel.quartos} Q`}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-neutral-500">
                          <Bath size={14} className="text-neutral-400" />
                          {imovel.wc} WC
                        </span>
                        <span className="flex items-center gap-1 text-xs text-neutral-500">
                          <Maximize2 size={13} className="text-neutral-400" />
                          {imovel.area} m²
                        </span>
                      </div>

                      {/* price */}
                      <div className="text-right">
                        <p className="text-lg font-bold text-neutral-900">
                          {imovel.preco.toLocaleString()}
                          <span className="text-xs font-normal text-neutral-400"> €/mês</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}