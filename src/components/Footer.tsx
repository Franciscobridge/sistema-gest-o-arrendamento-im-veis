import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5">
          <div className="sm:col-span-2 md:col-span-1">
            <Image
              src="/logo-arrenda.png"
              alt="Arrenda Já"
              width={140}
              height={40}
              className="object-contain -ml-5 -mt-10"
              priority
            />
            <p className="-mt-5 text-sm text-neutral-600">
              Plataforma de arrendamento que conecta proprietários e inquilinos
              em Angola. Pesquisa imóveis, contacta donos e faz o arrendamento
              diretamente na plataforma, com contrato e pagamento seguros.
            </p>
            <div className="mt-4 flex gap-4">
              <a
                href="#"
                className="text-neutral-400 transition hover:text-neutral-600"
                aria-label="Facebook"
              >
                Facebook
              </a>
              <a
                href="#"
                className="text-neutral-400 transition hover:text-neutral-600"
                aria-label="Instagram"
              >
                Instagram
              </a>
              <a
                href="#"
                className="text-neutral-400 transition hover:text-neutral-600"
                aria-label="LinkedIn"
              >
                LinkedIn
              </a>
            </div>
          </div>
          <div>
            <p className="font-medium text-neutral-900">Explorar</p>
            <ul className="mt-3 space-y-2 text-sm text-neutral-600">
              <li>
                <Link href="/imoveis" className="transition hover:text-neutral-900">
                  Ver imóveis para arrendar
                </Link>
              </li>
              <li>
                <Link href="/imoveis" className="transition hover:text-neutral-900">
                  Luanda
                </Link>
              </li>
              <li>
                <Link href="/imoveis" className="transition hover:text-neutral-900">
                  Huambo
                </Link>
              </li>
              <li>
                <Link href="/registar" className="transition hover:text-neutral-900">
                  Publicar imóvel
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-medium text-neutral-900">Conta</p>
            <ul className="mt-3 space-y-2 text-sm text-neutral-600">
              <li>
                <Link href="/entrar" className="transition hover:text-neutral-900">
                  Entrar
                </Link>
              </li>
              <li>
                <Link href="/registar" className="transition hover:text-neutral-900">
                  Registar
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="transition hover:text-neutral-900">
                  Área de conta
                </Link>
              </li>
              <li>
                <Link href="/recuperar-password" className="transition hover:text-neutral-900">
                  Recuperar palavra-passe
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-medium text-neutral-900">Ajuda e legal</p>
            <ul className="mt-3 space-y-2 text-sm text-neutral-600">
              <li>
                <Link href="#" className="transition hover:text-neutral-900">
                  Perguntas frequentes
                </Link>
              </li>
              <li>
                <Link href="#" className="transition hover:text-neutral-900">
                  Contactar suporte
                </Link>
              </li>
              <li>
                <Link href="#" className="transition hover:text-neutral-900">
                  Termos e Condições
                </Link>
              </li>
              <li>
                <Link href="#" className="transition hover:text-neutral-900">
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <Link href="#" className="transition hover:text-neutral-900">
                  Cookies
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200 pt-8">
          <p className="text-sm text-neutral-500">
            © {new Date().getFullYear()} <span className="font-bold">Arrenda Já</span>. Todos os direitos
            reservados.
          </p>
          <p className="text-sm text-neutral-500">
            App móvel em breve (iOS e Android).
          </p>
        </div>
      </div>
    </footer>
  );
}
