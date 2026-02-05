"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Menu,
  X,
  Building2,
  User,
  LogIn,
  UserPlus,
  ArrowRight,
  Lock,
} from "lucide-react";

const mainLinks = [
  { href: "/imoveis", label: "Imóveis", icon: Building2 },
];

const authLinks = [
  { href: "/dashboard", label: "Área de conta", icon: User },
  { href: "/entrar", label: "Entrar", icon: LogIn },
  {
    href: "/registar",
    label: "Registar",
    icon: UserPlus,
    primary: true,
  },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="h-0.5 w-full bg-linear-to-r from-emerald-500 via-emerald-400 to-teal-500" />

      <header className="sticky top-0 z-30 border-b bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">

          <Link href="/" className="flex items-center">
            <Image
              src="/logo-arrenda.png"
              alt="Arrenda Já"
              width={140}
              height={40}
              className="object-contain"
              priority
            />
          </Link>

          <nav className="hidden items-center md:flex">
            <ul className="flex items-center gap-1">
              {mainLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="rounded-lg px-4 py-2 text-sm font-medium text-neutral-600 transition-colors duration-200 hover:bg-neutral-100 hover:text-neutral-900"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mx-4 h-4 w-px bg-neutral-200" />

            <ul className="flex items-center gap-2">
              <li>
                <Link
                  href="/dashboard"
                  className="flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium text-neutral-600 transition-colors duration-200 hover:bg-neutral-100 hover:text-neutral-900"
                >
                  <User size={15} className="text-neutral-400" />
                  Área de conta
                </Link>
              </li>
              <li>
                <Link
                  href="/entrar"
                  className="rounded-lg border border-neutral-200 px-4 py-2 text-sm font-medium text-neutral-700 transition-all duration-200 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
                >
                  Entrar
                </Link>
              </li>

              <li>
                <Link
                  href="/registar"
                  className="flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-emerald-700 hover:shadow-md"
                >
                  Registar
                  <ArrowRight size={14} />
                </Link>
              </li>
            </ul>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-neutral-600 transition-colors duration-200 hover:bg-neutral-100 hover:text-neutral-900 md:hidden"
          >
            <span
              className={`absolute transition-all duration-300 ${open ? "scale-100 opacity-100 rotate-0" : "scale-75 opacity-0 rotate-90"
                }`}
            >
              <X size={22} className="text-emerald-700" />
            </span>
            <span
              className={`absolute transition-all duration-300 ${open ? "scale-75 opacity-0 -rotate-90" : "scale-100 opacity-100 rotate-0"
                }`}
            >
              <Menu size={22} className="text-emerald-700" />
            </span>
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[40] bg-neutral-900/50 backdrop-blur-sm transition-opacity duration-300 md:hidden ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
        aria-hidden
        onClick={() => setOpen(false)}
      />

      <aside
        className={`fixed top-0 right-0 z-[50] h-full w-72 max-w-[85vw] border-l border-neutral-200 bg-white shadow-xl transition-transform duration-300 ease-out md:hidden ${open ? "translate-x-0" : "translate-x-full"
          }`}
        aria-label="Menu de navegação"
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between border-b border-neutral-100 px-4 py-4">
          <Link href="/" onClick={() => setOpen(false)}>
            <Image
              src="/logo-arrenda.png"
              alt="Arrenda Já"
              width={120}
              height={34}
              className="object-contain"
            />
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Fechar menu"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-700"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex flex-col gap-1 p-4">
          {mainLinks.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-neutral-700 transition-colors duration-200 hover:bg-neutral-50 hover:text-neutral-900"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-100">
                <Icon size={16} className="text-neutral-600" />
              </span>
              {label}
            </Link>
          ))}

          <div className="my-2 border-t border-neutral-100" />

          {authLinks.map(({ href, label, icon: Icon, primary }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={
                primary
                  ? "mt-1 flex items-center justify-center gap-2.5 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-emerald-700"
                  : "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-neutral-700 transition-colors duration-200 hover:bg-neutral-50 hover:text-neutral-900"
              }
            >
              <span
                className={
                  primary
                    ? "flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500"
                    : "flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-100"
                }
              >
                <Icon
                  size={16}
                  className={primary ? "text-white" : "text-neutral-600"}
                />
              </span>
              {label}
              {primary && <ArrowRight size={14} />}
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 border-t border-neutral-100 px-4 py-4">
          <div className="flex items-center justify-center gap-1.5 rounded-lg bg-neutral-50 px-3 py-2">
            <Lock size={12} className="text-emerald-600" />
            <span className="text-[11px] font-medium text-neutral-500">
              Plataforma segura · SSL 256-bit
            </span>
          </div>
        </div>
      </aside>
    </>
  );
}