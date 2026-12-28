import Icone, { type NomeIcone } from "./Icone";
import { Celular, Folha, Mockup } from "./Mockup";
import { Botao, CONTAINER, Selo, Tagline } from "./ui";

const beneficios: { icone: NomeIcone; titulo: string; descricao: string }[] = [
  {
    icone: "muda",
    titulo: "Talhões na mão",
    descricao: "Gerencie cada talhão de forma simples, rápida e prática.",
  },
  {
    icone: "sino",
    titulo: "Nada fica para trás",
    descricao: "Você recebe notificações para lembrar das atividades do dia.",
  },
  {
    icone: "clima",
    titulo: "De olho no tempo",
    descricao: "Veja a previsão do tempo diretamente na página inicial do app.",
  },
];

export default function Hero() {
  return (
    <section id="hero" className="bg-creme pb-14 pt-12 lg:pb-[72px] lg:pt-16">
      <div className={`${CONTAINER} flex flex-col gap-12 lg:gap-14`}>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,552fr)_minmax(0,540fr)] lg:gap-[60px]">
          <div className="flex flex-col items-start gap-6">
            <div className="flex items-center gap-3">
              <Selo>EM BREVE</Selo>
              <Tagline>Google Play e App Store</Tagline>
            </div>
            <h1 className="text-[40px] font-extrabold leading-[46px] text-cafe sm:whitespace-pre-line sm:text-[56px] sm:leading-[62px] lg:text-[46px] lg:leading-[52px] xl:text-[56px] xl:leading-[62px]">
              {"A gestão do ciclo\nda safra na\npalma da mão"}
            </h1>
            <p className="text-lg leading-[30px]">
              Com a Sysgrano você controla suas Propriedades, Talhões, Armazém,
              Despesas, Vendas e Atividades do Ciclo da sua Safra em um só
              lugar, de forma simples e intuitiva.
            </p>
            <Botao href="#recursos">Conhecer recursos</Botao>
          </div>

          <Mockup>
            <Folha x={0} y={90} largura={540} altura={390} cor="bg-salvia" />
            <Celular
              x={66}
              y={57}
              tela="cotacao"
              alt="Tela inicial do app com a previsão do tempo e a cotação do café"
              preload
            />
            <Celular
              x={226}
              y={10}
              tela="principal"
              alt="Tela inicial do app com o calendário de atividades"
              preload
            />
          </Mockup>
        </div>

        <ul className="grid gap-6 md:grid-cols-3">
          {beneficios.map(({ icone, titulo, descricao }) => (
            <li
              key={titulo}
              className="flex flex-col gap-3 rounded-xl bg-branco-quente p-6 shadow-cartao lg:p-8"
            >
              <Icone nome={icone} className="text-verde" />
              <h2 className="text-xl font-bold leading-7 text-cafe">
                {titulo}
              </h2>
              <p className="text-base leading-[26px] text-secundario">
                {descricao}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
