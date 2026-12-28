import type { ReactNode } from "react";
import Icone from "./Icone";
import { CONTAINER, EMAIL_CONTATO, Logo, Lojas } from "./ui";

function Coluna({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-lg font-bold leading-7 text-white">{titulo}</h2>
      <div aria-hidden="true" className="mb-3.5 mt-2 h-[3px] w-8 bg-caramelo" />
      <ul className="flex flex-col gap-3.5">{children}</ul>
    </div>
  );
}

function LinkRodape({ href, children }: { href: string; children: ReactNode }) {
  const externo = href.startsWith("http");
  return (
    <li>
      <a
        href={href}
        target={externo ? "_blank" : undefined}
        rel={externo ? "noopener noreferrer" : undefined}
        className="inline-flex gap-2.5 text-base leading-[26px] underline-offset-4 hover:text-white hover:underline"
      >
        {children}
      </a>
    </li>
  );
}

export default function Footer() {
  return (
    <footer className="bg-grafite text-areia">
      <div
        aria-hidden="true"
        className="h-1 bg-linear-to-r/srgb from-verde to-caramelo"
      />
      <div className={`${CONTAINER} flex flex-col gap-12 pb-8 pt-12 lg:pt-16`}>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex max-w-[480px] flex-col items-start gap-4">
            <a
              href="#hero"
              aria-label="Sysgrano, voltar ao início"
              className="flex rounded-xl bg-creme px-5 py-2.5"
            >
              <Logo tamanho={44} />
            </a>
            <p className="text-base leading-[26px]">
              Tecnologia simples feita para levar mais controle e rentabilidade
              ao cafeicultor.
            </p>
          </div>
          <Lojas />
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-16">
          <Coluna titulo="Navegação">
            <LinkRodape href="#hero">Início</LinkRodape>
            <LinkRodape href="#recursos">Recursos do app</LinkRodape>
            <LinkRodape href="#porque">Por que usar a Sysgrano?</LinkRodape>
          </Coluna>
          <Coluna titulo="Aplicativo">
            <LinkRodape href="#parcerias">Parcerias</LinkRodape>
            <LinkRodape href="#download">Download</LinkRodape>
            <LinkRodape href="#manual">Manual de instruções</LinkRodape>
          </Coluna>
          <Coluna titulo="Contato">
            <LinkRodape href={EMAIL_CONTATO}>contato@sysgrano.app</LinkRodape>
          </Coluna>
          <Coluna titulo="Redes sociais">
            <LinkRodape href="https://www.instagram.com/sysgrano/">
              <Icone nome="instagram" className="mt-px" />
              Instagram
            </LinkRodape>
          </Coluna>
        </div>

        <div className="flex flex-col gap-4 border-t border-secundario pt-6 text-sm leading-[22px] sm:flex-row sm:justify-between">
          <p>© 2026 Sysgrano. Todos os direitos reservados.</p>
          <div className="flex flex-wrap gap-x-8 gap-y-2">
            <a href="#" className="hover:text-white hover:underline">
              Termos de uso
            </a>
            <a href="#" className="hover:text-white hover:underline">
              Política de privacidade
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
