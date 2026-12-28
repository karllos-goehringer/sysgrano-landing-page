"use client";

import { useState } from "react";
import { Botao, CONTAINER, Logo } from "./ui";

const links = [
  { nome: "Início", href: "#hero" },
  { nome: "Recursos", href: "#recursos" },
  { nome: "Por que a Sysgrano?", href: "#porque" },
  { nome: "Parcerias", href: "#parcerias" },
  { nome: "Download", href: "#download" },
];

export default function Navbar() {
  const [aberto, setAberto] = useState(false);
  const fechar = () => setAberto(false);

  const acoes = (
    <>
      <Botao href="#download" pequeno onClick={fechar}>
        Baixar o app
      </Botao>
      <Botao href="#manual" variante="claro" pequeno onClick={fechar}>
        Manual de uso
      </Botao>
    </>
  );

  return (
    <header className="sticky top-0 z-50 bg-white shadow-header">
      <div
        className={`${CONTAINER} flex h-[70px] items-center justify-between gap-4`}
      >
        <a href="#hero" aria-label="Sysgrano, voltar ao início">
          <Logo />
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex gap-5 xl:gap-7">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="whitespace-nowrap text-[15px] leading-[22px] underline-offset-4 hover:text-verde hover:underline"
                >
                  {link.nome}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden gap-3 whitespace-nowrap lg:flex">{acoes}</div>

        <button
          type="button"
          onClick={() => setAberto(!aberto)}
          className="-mr-2 cursor-pointer rounded-lg p-2 text-cafe hover:bg-creme lg:hidden"
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={aberto}
          aria-controls="menu-celular"
        >
          <svg
            aria-hidden="true"
            className="h-7 w-7"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
          >
            <path d={aberto ? "M6 18 18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {aberto && (
        <nav
          id="menu-celular"
          aria-label="Principal"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-70px)] overflow-y-auto border-t border-creme bg-white px-6 pb-6 pt-2 shadow-header lg:hidden"
        >
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={fechar}
                  className="block py-3 text-base leading-6 hover:text-verde"
                >
                  {link.nome}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-col gap-3">{acoes}</div>
        </nav>
      )}
    </header>
  );
}
