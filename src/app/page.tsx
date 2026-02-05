"use client";

import {
  Lock,
  FileText,
  Headphones,
  Shield,
  Star,
  CheckCircle2,
  Users,
  Search,
  MapPin,
  ArrowDown,
  ChevronDown,
  ArrowRight,
  Home,
  Building2,
  Coffee,
  TreePine,
  Waves,
  Sun,
  BookOpen,
  Fish,
  Mountain,
  BadgeCheck,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { AnimateOnScroll } from "@/components/AnimateOnScroll";
import { FEATURED, TESTIMONIALS } from "@/constants/mock-data";
import { useState } from "react";
import { Stats } from "@/constants/mock-stats";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Faq } from "@/constants/app";

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div>
      <Header />
      <section className="relative min-h-[90vh] overflow-hidden px-4 py-24 sm:px-6 sm:py-32">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=85"
            alt=""
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-linear-to-b from-neutral-900/80 via-neutral-900/55 to-neutral-900/80" aria-hidden />
          <div className="absolute inset-0 bg-radial-[circle_at_50%_35%] from-emerald-900/25 via-transparent to-transparent" aria-hidden />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <div
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 backdrop-blur animate-fade-in"
            style={{ animationDelay: "0.05s" }}
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.6)]" />
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
              Nova plataforma de arrendamento
            </span>
          </div>

          <h1
            className="mt-6 text-4xl font-bold tracking-tight text-white drop-shadow-lg animate-fade-in-up sm:text-5xl md:text-6xl"
            style={{ animationDelay: "0.1s" }}
          >
            Encontra e arrenda a tua {" "}
            <span className="text-emerald-400">casa ideal</span>
          </h1>
          <p
            className="mt-6 text-lg text-neutral-200 drop-shadow animate-fade-in sm:text-xl"
            style={{ animationDelay: "0.3s" }}
          >
            Conectamos proprietários e inquilinos em Portugal. Pesquisa por
            localização, tipologia e preço. Contrato e pagamento na plataforma.
          </p>

          <div
            className="mt-10 opacity-0 animate-scale-in rounded-2xl border border-white/20 bg-white/95 p-2 shadow-2xl backdrop-blur sm:flex sm:gap-2 sm:p-3"
            style={{ animationDelay: "0.45s" }}
          >
            <div className="relative flex-1">
              <MapPin size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                placeholder="Cidade, freguesia ou código postal"
                className="w-full rounded-lg border-0 bg-transparent pl-9 pr-4 py-3 text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 sm:border-r sm:border-neutral-200"
                aria-label="Localização"
              />
            </div>
            <select
              className="w-full rounded-lg border-0 bg-transparent px-4 py-3 text-neutral-500 sm:w-36 focus:outline-none"
              aria-label="Tipologia"
            >
              <option value="">Tipologia</option>
              <option value="t1">T1</option>
              <option value="t2">T2</option>
              <option value="t3">T3+</option>
            </select>
            <div className="relative sm:w-40">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-neutral-400">€</span>
              <input
                type="number"
                placeholder="Máx. preço"
                className="w-full rounded-lg border-0 bg-transparent pl-7 pr-4 py-3 text-neutral-900 placeholder:text-neutral-400 focus:outline-none"
                aria-label="Preço máximo"
              />
            </div>
            <Link
              href="/imoveis"
              className="btn-interactive mt-3 flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white shadow-md transition-colors hover:bg-emerald-700 sm:mt-0"
            >
              <Search size={17} />
              Pesquisar
            </Link>
          </div>

          <div
            className="mt-5 flex flex-wrap items-center justify-center gap-2.5 opacity-0 animate-fade-in"
            style={{ animationDelay: "0.6s" }}
          >
            <span className="text-xs text-neutral-500">Pesquisas populares:</span>
            {["Lisboa", "Porto", "Braga", "T2 até 900€"].map((q) => (
              <Link
                key={q}
                href="/imoveis"
                className="rounded-full border border-white/15 bg-white/8 px-3.5 py-1 text-xs font-medium text-emerald-300 backdrop-blur transition-colors hover:border-emerald-400/40 hover:bg-white/15"
              >
                {q}
              </Link>
            ))}
          </div>
        </div>

        <div
          className="absolute left-6 top-[38%] z-10 hidden lg:block opacity-0 animate-fade-in"
          style={{ animationDelay: "0.9s" }}
        >
        </div>
        <div
          className="absolute right-6 top-[44%] z-10 hidden lg:block opacity-0 animate-fade-in"
          style={{ animationDelay: "1.05s" }}
        >
        </div>

        <div
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 opacity-0 animate-fade-in"
          style={{ animationDelay: "1.2s" }}
          aria-hidden
        >
          <div className="flex flex-col items-center gap-1.5">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400">Explorar</span>
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur animate-bounce">
              <ArrowDown size={17} className="text-white/70" />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-neutral-200 bg-white py-8">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <AnimateOnScroll animation="fade-up">
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {Stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="group flex flex-col items-center gap-2.5 rounded-2xl py-5 px-3 transition-colors duration-300 hover:bg-emerald-50"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 transition-colors duration-300 group-hover:bg-emerald-100">
                      <Icon size={21} className="text-emerald-600" strokeWidth={1.8} />
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-emerald-600 sm:text-3xl">{stat.value}</p>
                      <p className="mt-0.5 text-xs font-medium text-neutral-500">{stat.label}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 bg-white">
        <AnimateOnScroll animation="fade-up">
          <div className="flex flex-col items-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 mb-4">
              <BookOpen size={14} className="text-emerald-600" />
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">Processo</span>
            </div>
            <h2 className="text-center text-2xl font-bold text-neutral-900 sm:text-3xl">Como funciona</h2>
            <p className="mt-3 max-w-xl text-center text-sm text-neutral-500">
              Do anúncio ao contrato, tudo numa única plataforma. Três passos simples para começar.
            </p>
          </div>
        </AnimateOnScroll>

        <div className="mt-14 relative">
          <div className="absolute top-5.5 left-1/2 -translate-x-1/2 hidden sm:flex w-full max-w-4xl px-28 lg:px-36 pointer-events-none">
            <div className="flex-1 h-0.5 rounded-full bg-linear-to-r from-emerald-200 via-emerald-300 to-emerald-200" />
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            {[
              { step: "01", title: "Pesquisa imóveis", icon: Search, text: "Filtra por localização, tipologia e preço. Vê fotos, descrição e localização no mapa. Guarda favoritos para comparar." },
              { step: "02", title: "Contacta o proprietário", icon: Users, text: "Envia uma mensagem ou pedido de visita. O proprietário responde pela plataforma. Tudo fica registado e transparente." },
              { step: "03", title: "Arrenda na plataforma", icon: CheckCircle2, text: "Formaliza o contrato digital e paga pela plataforma. Recebes contrato e recibos automaticamente na tua conta." },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="group hover-lift rounded-2xl border border-neutral-100 bg-white p-6 shadow-sm opacity-0 animate-fade-in-up transition-all duration-300 hover:shadow-md hover:border-emerald-200"
                  style={{ animationDelay: `${0.2 + i * 0.15}s` }}
                >
                  <div className="flex items-center gap-3">
                    <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 shadow-[0_0_0_3px_rgba(16,185,129,0.08)] transition-colors duration-300 group-hover:bg-emerald-100">
                      <Icon size={21} className="text-emerald-600" strokeWidth={1.8} />
                      <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-[10px] font-bold text-white shadow-sm">
                        {i + 1}
                      </span>
                    </div>
                    <span className="text-[10px] font-bold tracking-widest text-neutral-300">PASSO {item.step}</span>
                  </div>

                  <h3 className="mt-4 font-semibold text-neutral-900">{item.title}</h3>
                  <p className="mt-2 text-sm text-neutral-500 leading-relaxed">{item.text}</p>

                  {i < 2 && (
                    <div className="mt-4 hidden sm:flex justify-end">
                      <ArrowRight size={17} className="text-emerald-300 transition-colors group-hover:text-emerald-500" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative border-t border-neutral-200 bg-neutral-50 py-20 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-100 rounded-full opacity-20 blur-3xl -translate-y-1/2" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-emerald-200 rounded-full opacity-10 blur-3xl translate-y-1/2" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <AnimateOnScroll animation="fade-in">
            <div className="flex flex-col items-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 mb-4">
                <Shield size={14} className="text-emerald-600" />
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">Confiança & Segurança</span>
              </div>
              <h2 className="text-center text-2xl sm:text-3xl font-bold text-neutral-900 max-w-xl">
                Porquê confiar no <span className="text-emerald-600 italic">Arrenda Já</span>
              </h2>
              <p className="mt-3 text-center text-sm text-neutral-500 max-w-lg">
                Construímos uma plataforma onde proprietários e inquilinos podem transagar com total segurança e transparência.
              </p>
            </div>
          </AnimateOnScroll>

          {/* Trust cards */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-5 lg:gap-6">
            {[
              { icon: Lock, title: "Pagamento seguro", desc: "Dados protegidos e transações encriptadas com tecnologia bancária de última geração.", detail: "SSL 256-bit" },
              { icon: FileText, title: "Contrato digital", desc: "Contrato e recibos gerados automaticamente e disponíveis na tua área de conta.", detail: "Valor legal" },
              { icon: Headphones, title: "Suporte dedicado", desc: "Equipa de especialistas disponível para resolver dúvidas e litígios rapidamente.", detail: "24 / 7" },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <AnimateOnScroll key={item.title} animation="scale" delay={i * 100}>
                  <div className="hover-lift group relative flex w-72 flex-col gap-3 rounded-2xl bg-white px-6 py-6 shadow-sm border border-neutral-100 transition-shadow duration-300 hover:shadow-md">
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 transition-colors duration-300 group-hover:bg-emerald-100">
                        <Icon size={22} className="text-emerald-600" strokeWidth={1.8} />
                      </div>
                      <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-semibold text-neutral-600">{item.detail}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-neutral-900">{item.title}</p>
                      <p className="mt-0.5 text-sm text-neutral-500 leading-relaxed">{item.desc}</p>
                    </div>
                    {/* Accent line */}
                    <div className="absolute bottom-0 left-6 right-6 h-0.5 scale-x-0 rounded-full bg-emerald-500 transition-transform duration-300 group-hover:scale-x-100 origin-left" />
                  </div>
                </AnimateOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 bg-white py-20 sm:px-6 sm:py-28">
        <AnimateOnScroll animation="fade-up">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 mb-3">
                <Building2 size={14} className="text-emerald-600" />
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">Destaque</span>
              </div>
              <h2 className="text-2xl font-bold text-neutral-900 sm:text-3xl">Imóveis em destaque</h2>
              <p className="mt-2 text-sm text-neutral-500">Alguns dos imóveis mais vistos esta semana</p>
            </div>
            <Link
              href="/imoveis"
              className="hidden shrink-0 items-center gap-1.5 font-medium text-emerald-600 transition-colors hover:text-emerald-700 sm:flex"
            >
              Ver todos <ArrowRight size={16} />
            </Link>
          </div>
        </AnimateOnScroll>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED.map((imovel, i) => (
            <AnimateOnScroll key={imovel.id} animation="fade-up" delay={i * 100}>
              <Link
                href={`/imoveis/${imovel.id}`}
                className="group block overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg hover:border-emerald-200"
              >
                <div className="relative aspect-4/3 overflow-hidden bg-neutral-200">
                  <Image
                    src={imovel.image}
                    alt={imovel.titulo}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute left-3 top-3 flex gap-2">
                    <span className="rounded-lg bg-white/92 px-2.5 py-1 text-xs font-semibold text-emerald-700 backdrop-blur shadow-sm">
                      ✦ Destaque
                    </span>
                    {i === 0 && (
                      <span className="rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
                        Novo
                      </span>
                    )}
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 flex justify-center translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/95 px-4 py-2 text-xs font-semibold text-neutral-800 shadow-md backdrop-blur">
                      Ver detalhes <ArrowRight size={13} />
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <span className="inline-flex items-center rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-600">
                    {imovel.tipologia} · {imovel.area} m²
                  </span>
                  <h3 className="mt-3 font-semibold text-neutral-900 transition-colors group-hover:text-emerald-700">
                    {imovel.titulo}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-neutral-500">
                    <MapPin size={13} className="text-neutral-400" />
                    {imovel.localizacao}
                  </p>
                  <p className="mt-3 text-lg font-bold text-neutral-900">
                    {imovel.preco}{" "}
                    <span className="text-sm font-normal text-neutral-400">€/mês</span>
                  </p>
                </div>
              </Link>
            </AnimateOnScroll>
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link href="/imoveis" className="inline-flex items-center gap-1.5 font-medium text-emerald-600 hover:text-emerald-700">
            Ver todos os imóveis <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="relative border-t border-neutral-200 bg-neutral-50 px-4 py-20 sm:px-6 sm:py-28 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.35] pointer-events-none"
          style={{ backgroundImage: "radial-gradient(circle, #d1fae5 1px, transparent 1px)", backgroundSize: "30px 30px" }}
          aria-hidden
        />
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-100 rounded-full opacity-20 blur-3xl -translate-y-1/2" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-emerald-200 rounded-full opacity-10 blur-3xl translate-y-1/2" />
        </div>
        <div className="relative">
          <AnimateOnScroll animation="fade-up">
            <div className="flex flex-col items-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 mb-4">
                <MapPin size={14} className="text-emerald-600" />
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">Regiões</span>
              </div>
              <h2 className="text-center text-2xl font-bold text-neutral-900 sm:text-3xl">Pesquisar por região</h2>
              <p className="mt-3 max-w-xl text-center text-sm text-neutral-500">
                Lisboa, Porto, área metropolitana e mais. Encontra o sítio perfeito para viver.
              </p>
            </div>
          </AnimateOnScroll>

          <div className="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-3">
            {[
              { name: "Lisboa", icon: Building2 },
              { name: "Porto", icon: Coffee },
              { name: "Braga", icon: TreePine },
              { name: "Sintra", icon: Mountain },
              { name: "Cascais", icon: Waves },
              { name: "Almada", icon: Home },
              { name: "Coimbra", icon: BookOpen },
              { name: "Faro", icon: Sun },
              { name: "Setúbal", icon: Fish },
            ].map((cidade) => {
              const Icon = cidade.icon;
              return (
                <Link
                  key={cidade.name}
                  href="/imoveis"
                  className="group flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-5 py-2.5 text-sm font-medium text-neutral-700 shadow-sm transition-all duration-300 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 hover:shadow-md"
                >
                  <Icon size={15} className="text-neutral-400 transition-colors duration-300 group-hover:text-emerald-500" />
                  {cidade.name}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 bg-white sm:px-6 sm:py-28">
        <AnimateOnScroll animation="fade-up">
          <div className="flex flex-col items-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 mb-4">
              <Star size={14} className="text-emerald-600" />
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">Testemunhos</span>
            </div>
            <h2 className="text-center text-2xl font-bold text-neutral-900 sm:text-3xl">O que dizem sobre nós</h2>
            <p className="mt-3 max-w-xl text-center text-sm text-neutral-500">
              Proprietários e inquilinos que já usam a Arrenda Já
            </p>
          </div>
        </AnimateOnScroll>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <AnimateOnScroll key={t.name} animation="fade-up" delay={i * 120}>
              <blockquote className="group hover-lift relative rounded-2xl border border-neutral-100 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md hover:border-emerald-200">
                <span className="absolute top-3 right-5 select-none text-7xl font-bold leading-none text-neutral-100 group-hover:text-emerald-50 transition-colors pointer-events-none">
                  "
                </span>

                <div className="flex gap-0.5 mb-3">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="relative text-sm text-neutral-600 leading-relaxed">{t.quote}</p>

                <footer className="mt-5 flex items-center gap-3.5 border-t border-neutral-100 pt-4">
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full ring-2 ring-emerald-100">
                    <Image src={t.avatar} alt="" fill className="object-cover" sizes="44px" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="text-sm font-semibold text-neutral-900">{t.name}</p>
                      <BadgeCheck size={14} className="text-emerald-500 shrink-0" />
                    </div>
                    <p className="text-xs text-neutral-400">{t.role}</p>
                  </div>
                </footer>
              </blockquote>
            </AnimateOnScroll>
          ))}
        </div>
      </section>

      <section className="relative border-t border-neutral-200 bg-neutral-50 px-4 py-20 sm:px-6 sm:py-28">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-100 rounded-full opacity-20 blur-3xl -translate-y-1/2" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-emerald-200 rounded-full opacity-10 blur-3xl translate-y-1/2" />
        </div>
        <div className="mx-auto max-w-3xl">
          <AnimateOnScroll animation="fade-up">
            <div className="flex flex-col items-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 mb-4">
                <BookOpen size={14} className="text-emerald-600" />
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">FAQ</span>
              </div>
              <h2 className="text-center text-2xl font-bold text-neutral-900 sm:text-3xl">Perguntas frequentes</h2>
              <p className="mt-3 max-w-xl text-center text-sm text-neutral-500">
                Tudo o que precisas de saber sobre a plataforma.
              </p>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll animation="fade-up" delay={80}>
            <dl className="mt-12 space-y-3">
              {Faq.map((faq, i) => (
                <div
                  key={faq.q}
                  className={`overflow-hidden rounded-xl border bg-white transition-all duration-300 ${openFaq === i ? "border-emerald-300 shadow-sm" : "border-neutral-200 hover:border-neutral-300"
                    }`}
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <dt className={`font-medium transition-colors duration-200 ${openFaq === i ? "text-emerald-700" : "text-neutral-900"}`}>
                      {faq.q}
                    </dt>
                    <div className={`shrink-0 flex h-7 w-7 items-center justify-center rounded-full transition-all duration-300 ${openFaq === i ? "rotate-180 bg-emerald-100" : "bg-neutral-100"}`}>
                      <ChevronDown size={16} className={`transition-colors duration-200 ${openFaq === i ? "text-emerald-600" : "text-neutral-500"}`} />
                    </div>
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaq === i ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}`}>
                    <dd className="px-5 pb-4 text-sm text-neutral-500 leading-relaxed">{faq.a}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </AnimateOnScroll>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-neutral-200 px-4 py-24 sm:px-6 sm:py-32">
        <div className="absolute inset-0 bg-linear-to-br from-emerald-600 via-emerald-700 to-teal-800" />
        <div
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.07) 1px, transparent 1px)", backgroundSize: "28px 28px" }}
          aria-hidden
        />
        <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-emerald-500/25 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-teal-500/20 blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-white/[0.04] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] rounded-full border border-white/[0.05] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180px] h-[180px] rounded-full border border-white/[0.06] pointer-events-none" />

        <AnimateOnScroll animation="fade-up" className="relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 mb-6 backdrop-blur">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-300 shadow-[0_0_6px_rgba(134,239,172,0.5)]" />
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-200">Começa hoje</span>
            </div>

            <h2 className="text-3xl font-bold text-white sm:text-4xl">Pronto para começar?</h2>
            <p className="mt-4 max-w-xl mx-auto text-base text-emerald-100">
              Cria uma conta gratuita: como inquilino para pesquisar e arrendar,
              ou como proprietário para publicar o teu imóvel.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/registar"
                className="btn-interactive relative overflow-hidden rounded-xl bg-white px-4 py-2 font-semibold text-emerald-700 shadow-lg transition-shadow hover:shadow-xl"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Criar conta <ArrowRight size={17} />
                </span>
              </Link>
              <Link
                href="/imoveis"
                className="btn-interactive rounded-xl border-2 border-white/40 bg-white/10 px-4 py-2 font-semibold text-white backdrop-blur transition-all hover:bg-white/20 hover:border-white/60"
              >
                Ver imóveis
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-5 text-xs text-emerald-200">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-emerald-400" /> Conta gratuita
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-emerald-400" /> Sem compromissos
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-emerald-400" /> Cancelar a qualquer momento
              </span>
            </div>
          </div>
        </AnimateOnScroll>
      </section>
      <Footer />
    </div>
  );
}