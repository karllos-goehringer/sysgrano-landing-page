import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import moldura from "@/public/assets/image/pngtree-mobile-phone-frame-photo-png-image_14568670.png";

/** Converte px do quadro de 540px do design em unidades que escalam com ele. */
const u = (px: number) => `${(px / 540) * 100}cqw`;

const caixa = (
  x: number,
  y: number,
  largura: number,
  altura: number,
): CSSProperties => ({
  left: u(x),
  top: u(y),
  width: u(largura),
  height: u(altura),
});

/** Cantos da "folha": dois opostos bem arredondados e dois discretos. */
const cantos = (espelhada: boolean) =>
  (espelhada ? [40, 180, 40, 180] : [180, 40, 180, 40]).map(u).join(" ");

export function Mockup({
  altura = 560,
  children,
}: {
  altura?: number;
  children: ReactNode;
}) {
  return (
    <div className="@container mx-auto w-full max-w-[540px]">
      <div className="relative" style={{ height: u(altura) }}>
        {children}
      </div>
    </div>
  );
}

interface Area {
  x: number;
  y: number;
  largura: number;
  altura: number;
}

export function Folha({
  x,
  y,
  largura,
  altura,
  cor,
  espelhada = false,
}: Area & { cor: string; espelhada?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`absolute ${cor}`}
      style={{
        ...caixa(x, y, largura, altura),
        borderRadius: cantos(espelhada),
      }}
    />
  );
}

export function Foto({
  x,
  y,
  largura,
  altura,
  src,
  alt,
}: Area & { src: string; alt: string }) {
  return (
    <div
      className="absolute overflow-hidden"
      style={{ ...caixa(x, y, largura, altura), borderRadius: cantos(false) }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={`(max-width: 588px) 90vw, ${largura}px`}
        className="object-cover"
      />
    </div>
  );
}

/**
 * Medidas da moldura, em px da imagem original (360x360). Ela é esticada 10%
 * na vertical para caber a tela inteira do app entre o recorte da câmera e os
 * cantos arredondados de baixo.
 */
const ESTICA = 1.1;
const ESCALA = 503 / (333 * ESTICA);
const mx = (px: number) => u((px - 94) * ESCALA);
const my = (px: number) => u((px - 15) * ESCALA * ESTICA);
const ml = (px: number) => u(px * ESCALA);
const ma = (px: number) => u(px * ESCALA * ESTICA);

const LARGURA_CELULAR = 168.5 * ESCALA;

interface Tela {
  arquivo: string;
  /** Cores que continuam o print acima e abaixo dele na moldura. */
  topo: string;
  base: string;
  /** O print já traz a barra de status do celular e ocupa a tela inteira. */
  telaCheia?: boolean;
}

/** Prints do app, em public/assets/app-prints. */
const telas = {
  principal: {
    arquivo: "principal.png",
    topo: "#90a67f",
    base: "#90a67f",
    telaCheia: true,
  },
  talhao: { arquivo: "appTalhao.jpeg", topo: "#90a67f", base: "#90a67f" },
  cadastroAtividade: {
    arquivo: "appEvento-1.jpeg",
    topo: "#414c3b",
    base: "#fefdf9",
  },
  atividades: { arquivo: "appEvento-2.jpeg", topo: "#90a67f", base: "#90a67f" },
  financeiro: {
    arquivo: "appFinanceiro-1.jpeg",
    topo: "#90a67f",
    base: "#90a67f",
  },
  armazem: { arquivo: "appArmazem-2.jpeg", topo: "#90a67f", base: "#90a67f" },
  cotacao: { arquivo: "appHome-2.jpeg", topo: "#90a67f", base: "#90a67f" },
  inicio: { arquivo: "appHome-3.jpeg", topo: "#90a67f", base: "#90a67f" },
} satisfies Record<string, Tela>;

/** Celular de 503px de altura; `x` e `y` são os do quadro do design (248px). */
export function Celular({
  x,
  y,
  tela,
  alt,
  preload = false,
}: {
  x: number;
  y: number;
  tela: keyof typeof telas;
  alt: string;
  preload?: boolean;
}) {
  const { arquivo, topo, base, telaCheia }: Tela = telas[tela];
  return (
    <div
      className="absolute shadow-celular"
      style={{
        ...caixa(x + (248 - LARGURA_CELULAR) / 2, y, LARGURA_CELULAR, 503),
        borderRadius: ml(27),
      }}
    >
      <div
        className="absolute overflow-hidden"
        style={{
          left: mx(100),
          top: my(20),
          width: ml(156),
          height: ma(321.5),
          borderRadius: ml(18),
          background: `linear-gradient(${topo} 50%, ${base} 50%)`,
        }}
      >
        <div
          className="absolute inset-x-0"
          style={
            telaCheia
              ? { top: ma(6.4), height: ma(315.1) }
              : { top: ma(16), height: ma(297.3) }
          }
        >
          <Image
            src={`/assets/app-prints/${arquivo}`}
            alt={alt}
            fill
            sizes="221px"
            preload={preload}
            className="object-cover object-top"
          />
        </div>
      </div>
      {/* Recorta a margem transparente da imagem, que causaria rolagem lateral. */}
      <div className="pointer-events-none absolute inset-[-1px] overflow-hidden">
        <Image
          src={moldura}
          alt=""
          unoptimized
          className="absolute max-w-none"
          style={{
            left: `calc(${mx(0)} + 1px)`,
            top: `calc(${my(0)} + 1px)`,
            width: ml(360),
            height: ma(360),
          }}
        />
      </div>
    </div>
  );
}
