"use client";

import Image from "next/image";
import Link from "next/link";

export default function EntrarPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 bg-white">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col justify-center">
          <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
            <h1 className="text-2xl font-bold text-neutral-900">Entrar</h1>
            <p className="mt-2 text-neutral-600">
              Acede à tua conta para gerir imóveis, mensagens e arrendamentos.
            </p>

            <form className="mt-8 space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-neutral-700">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-neutral-900 placeholder:text-neutral-400"
                  placeholder="email@exemplo.com"
                />
              </div>
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-neutral-700">
                  Palavra-passe
                </label>
                <input
                  id="password"
                  type="password"
                  className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-neutral-900 placeholder:text-neutral-400"
                  placeholder="••••••••"
                />
                <p className="mt-2 text-right">
                  <Link
                    href="/recuperar-password"
                    className="text-sm text-emerald-600 hover:underline"
                  >
                    Esqueci a palavra-passe
                  </Link>
                </p>
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-emerald-600 py-3 font-medium text-white transition hover:bg-emerald-700 disabled:opacity-60"
              >
                Entrar
              </button>
            </form>

            <div className="mt-6 border-t border-neutral-200 pt-6">
              <p className="text-center text-sm text-neutral-600">
                Ou continuar com
              </p>
              <div className="mt-3 flex justify-center gap-3">
                <button
                  type="button"
                  className="flex items-center gap-2 rounded-lg border border-neutral-300 bg-white px-4 py-2.5 text-sm font-medium text-neutral-700 transition hover:bg-neutral-50 disabled:opacity-60"
                >
                  <Image
                    src="/google-icon.png"
                    alt="Google"
                    width={20}
                    height={20}
                    className="object-contain"
                  />
                  <span className="-ml-1">Google</span>
                </button>
                <button
                  type="button"
                  className="flex items-center gap-2 rounded-lg border border-neutral-300 bg-white px-4 py-2.5 text-sm font-medium text-neutral-700 transition hover:bg-neutral-50 disabled:opacity-60"
                >
                  <Image
                    src="/facebook-icon.png"
                    alt="Facebook"
                    width={20}
                    height={20}
                    className="object-contain"
                  />
                  <span className="-ml-1">Facebook</span>
                </button>
              </div>
            </div>

            <p className="mt-6 text-center text-sm text-neutral-600">
              Ainda não tens conta?{" "}
              <Link href="/registar" className="font-medium text-emerald-600 hover:underline">
                Regista-te
              </Link>
            </p>
          </div>
        </div>

        {/* Coluna de benefícios / confiança */}
        <div className="flex flex-col justify-center">
          <h2 className="text-xl font-semibold text-neutral-900">
            Porquê ter conta no <p className="font-semibold text-emerald-600 inline">Arrenda Já</p>?
          </h2>
          <ul className="mt-6 space-y-4">
            <li className="flex gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                ✓
              </span>
              <div>
                <p className="font-medium text-neutral-900">Mensagens centralizadas</p>
                <p className="text-sm text-neutral-600">
                  Contacta proprietários e inquilinos pela plataforma. Tudo fica
                  registado e acessível na área de conta.
                </p>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                ✓
              </span>
              <div>
                <p className="font-medium text-neutral-900">Contrato e recibos</p>
                <p className="text-sm text-neutral-600">
                  Contrato de arrendamento e recibos de pagamento em PDF, sempre
                  disponíveis na área de conta.
                </p>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                ✓
              </span>
              <div>
                <p className="font-medium text-neutral-900">Favoritos e histórico</p>
                <p className="text-sm text-neutral-600">
                  Guarda imóveis nos favoritos e consulta o histórico de
                  arrendamentos e pagamentos.
                </p>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                ✓
              </span>
              <div>
                <p className="font-medium text-neutral-900">Suporte</p>
                <p className="text-sm text-neutral-600">
                  Em caso de dúvidas ou litígios, a equipa Arrenda Já está
                  disponível para ajudar.
                </p>
              </div>
            </li>
          </ul>
          <p className="mt-8 text-sm text-neutral-500">
            Os teus dados são tratados de acordo com a nossa política de
            privacidade e o RGPD. Nunca partilhamos os teus contactos com
            terceiros sem consentimento.
          </p>
        </div>
      </div>
    </div>
  );
}
