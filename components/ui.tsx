import type { ReactNode } from "react";
import Image from "next/image";
import Icone, { type NomeIcone } from "./Icone";

export const MANUAL_PDF = "/assets/manual-de-uso/SysgranoApp.pdf";
export const EMAIL_CONTATO = "mailto:contato@sysgrano.app";

/** Largura útil do design: 1152px, com 24px de respiro em telas menores. */
export const CONTAINER = "mx-auto w-full max-w-[1200px] px-6";

const variantesBotao = {
  primario: "bg-cafe text-creme hover:bg-cafe-profundo",
  claro: "bg-creme text-cafe hover:bg-areia",
  verde: "bg-verde-escuro text-white hover:bg-verde",
};

export function Botao({
  href,
  variante = "primario",
  pequeno = false,
  className = "",
  onClick,
  children,
}: {
  href: string;
  variante?: keyof typeof variantesBotao;
  pequeno?: boolean;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  const novaAba = href.endsWith(".pdf");
  return (
    <a
      href={href}
      onClick={onClick}
      target={novaAba ? "_blank" : undefined}
      rel={novaAba ? "noopener noreferrer" : undefined}
      className={`inline-flex items-center justify-center rounded-lg text-center font-bold transition-colors ${
        pequeno
          ? "px-[18px] py-2.5 text-sm leading-5"
          : "px-7 py-3 text-base leading-6"
      } ${variantesBotao[variante]} ${className}`}
    >
      {children}
    </a>
  );
}

export function Tagline({
  className = "text-verde",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <p
      className={`text-sm font-bold uppercase leading-5 tracking-[0.5px] ${className}`}
    >
      {children}
    </p>
  );
}

export function Selo({ children }: { children: ReactNode }) {
  return (
    <span className="shrink-0 rounded-md bg-vinho px-2.5 py-1 text-xs font-bold leading-[18px] text-white">
      {children}
    </span>
  );
}

/** As quebras de linha (\n) do título só valem a partir de telas médias. */
export function TituloSecao({
  className = "text-cafe",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <h2
      className={`text-[28px] font-bold leading-9 sm:whitespace-pre-line sm:text-4xl sm:leading-[44px] ${className}`}
    >
      {children}
    </h2>
  );
}

export function CabecalhoSecao({
  tagline,
  titulo,
  descricao,
  tom = "claro",
  corTagline,
  className = "max-w-[720px]",
}: {
  tagline: string;
  titulo: string;
  descricao?: string;
  /** "claro" = texto branco sobre fundo verde. */
  tom?: "claro" | "escuro";
  corTagline?: string;
  className?: string;
}) {
  const claro = tom === "claro";
  return (
    <div className={`mx-auto flex flex-col gap-4 text-center ${className}`}>
      <Tagline className={corTagline ?? (claro ? "text-white" : "text-verde")}>
        {tagline}
      </Tagline>
      <TituloSecao className={claro ? "text-white" : "text-cafe"}>
        {titulo}
      </TituloSecao>
      {descricao && (
        <p className={`text-lg leading-[30px] ${claro ? "text-white" : ""}`}>
          {descricao}
        </p>
      )}
    </div>
  );
}

export interface ItemRecurso {
  icone: NomeIcone;
  texto: string;
}

export function ListaRecursos({ itens }: { itens: ItemRecurso[] }) {
  return (
    <ul className="flex w-full flex-col gap-3">
      {itens.map(({ icone, texto }) => (
        <li
          key={texto}
          className="flex items-center gap-4 rounded-lg bg-creme py-[15px] pl-5 pr-[22px] text-base leading-[26px]"
        >
          <Icone nome={icone} className="text-verde" />
          {texto}
        </li>
      ))}
    </ul>
  );
}

/**
 * Seção de duas colunas (texto 552px + mockup 540px). Em telas menores o texto
 * vem sempre antes do mockup.
 */
export function SecaoDividida({
  id,
  mockup,
  mockupNaEsquerda = false,
  children,
}: {
  id?: string;
  mockup: ReactNode;
  mockupNaEsquerda?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className="bg-branco-quente py-14 lg:py-[88px]">
      <div
        className={`${CONTAINER} grid items-center gap-12 lg:gap-[60px] ${
          mockupNaEsquerda
            ? "lg:grid-cols-[minmax(0,540fr)_minmax(0,552fr)]"
            : "lg:grid-cols-[minmax(0,552fr)_minmax(0,540fr)]"
        }`}
      >
        <div className="flex flex-col items-start gap-8">{children}</div>
        <div className={mockupNaEsquerda ? "lg:order-first" : ""}>{mockup}</div>
      </div>
    </section>
  );
}

export function TextosSecao({
  tagline,
  titulo,
  descricao,
}: {
  tagline: string;
  titulo: string;
  descricao: string;
}) {
  return (
    <div className="flex flex-col gap-4">
      <Tagline>{tagline}</Tagline>
      <TituloSecao>{titulo}</TituloSecao>
      <p className="text-lg leading-[30px]">{descricao}</p>
    </div>
  );
}

export function Logo({ tamanho = 40 }: { tamanho?: number }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Image
        src="/assets/logos/sysgrano-simbolo.png"
        alt=""
        width={tamanho}
        height={tamanho}
      />
      <span className="text-[28px] font-extrabold leading-[34px] text-verde-escuro">
        Sys<span className="text-logo-grano">grano</span>
      </span>
    </span>
  );
}

const lojas = [
  { nome: "Google Play", situacao: "Em breve no", icone: "google-play" },
  { nome: "App Store", situacao: "Em breve na", icone: "apple" },
] as const;

/** Selos informativos: o app ainda não foi publicado, então não são links. */
export function Lojas() {
  return (
    <ul className="flex flex-wrap gap-4">
      {lojas.map(({ nome, situacao, icone }) => (
        <li
          key={nome}
          className="flex h-[60px] w-[190px] items-center gap-3 rounded-[10px] bg-cafe-profundo px-[18px] text-white"
        >
          <Icone nome={icone} />
          <span>
            <span className="block text-xs leading-4">{situacao}</span>
            <span className="block text-lg font-bold leading-[22px]">
              {nome}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}
