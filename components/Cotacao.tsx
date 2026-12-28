import Icone from "./Icone";
import { CONTAINER, Selo, Tagline } from "./ui";

const tipos = ["Conilon 7", "Conilon 7/8", "Conilon 8", "Escolha Conilon"];

// Valores ilustrativos, copiados da tela do app em 16/10/2026.
const precos = [
  { tipo: "Conilon 7", preco: "R$ 940,00" },
  { tipo: "Conilon 7/8", preco: "R$ 935,00" },
  { tipo: "Conilon 8", preco: "R$ 930,00" },
];

export default function Cotacao() {
  return (
    <section id="cotacao" className="bg-creme py-16 lg:py-28">
      <div className={`${CONTAINER} flex flex-col gap-10`}>
        <div className="flex flex-col items-center gap-8 text-center">
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-3">
              <Selo>NO APP</Selo>
              <Tagline>Cotação do café</Tagline>
            </div>
            <h2 className="text-[34px] font-extrabold leading-10 text-cafe sm:whitespace-pre-line sm:text-5xl sm:leading-[56px]">
              {"Veja o preço do café\nantes de vender"}
            </h2>
            <p className="text-lg leading-[30px]">
              Fique por dentro do preço do café em tempo real pelo tipo de café
              e por saca.
            </p>
          </div>
          <ul
            aria-label="Tipos de café"
            className="flex flex-wrap justify-center gap-3"
          >
            {tipos.map((tipo) => (
              <li
                key={tipo}
                className="rounded-full border border-verde px-[18px] py-[9px] text-sm font-bold leading-5 text-verde"
              >
                {tipo}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-6">
          <ul className="grid gap-6 md:grid-cols-3">
            {precos.map(({ tipo, preco }) => (
              <li
                key={tipo}
                className="flex flex-col gap-1.5 rounded-xl bg-branco-quente p-6 shadow-cartao"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold leading-[26px] text-cafe">
                    {tipo}
                  </h3>
                  <Icone nome="cafe" className="text-verde" />
                </div>
                <p className="text-[32px] font-bold leading-[44px] text-verde-escuro lg:text-4xl lg:leading-[44px]">
                  {preco}
                </p>
                <p className="text-sm leading-[22px] text-secundario">
                  por saca de 60 kg
                </p>
              </li>
            ))}
          </ul>
          <p className="text-center text-sm leading-[22px] text-secundario">
            Valores ilustrativos, da tela do app em 16/10/2026. Consulte a
            cotação atual no app.
          </p>
        </div>
      </div>
    </section>
  );
}
