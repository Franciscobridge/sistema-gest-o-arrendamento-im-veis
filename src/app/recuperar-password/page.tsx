"use client"
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function RecuperarPasswordPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:px-6 sm:py-16">
      <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold text-neutral-900">
          Recuperar palavra-passe
        </h1>
        <p className="mt-2 text-neutral-600">
          Indica o email da tua conta. Enviaremos um link para redefinir a
          palavra-passe. (Funcionalidade a implementar.)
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
          <button
            type="submit"
            className="w-full rounded-lg bg-emerald-600 py-3 font-medium text-white transition hover:bg-emerald-700 disabled:opacity-60"
          >
            Enviar link
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-neutral-600">
          <Link href="/entrar" className="font-medium text-emerald-600 hover:underline flex items-center gap-1.5 justify-center">
            <ArrowLeft size={14} />
            Voltar ao início de sessão
          </Link>
        </p>
      </div>
    </div>
  );
}
