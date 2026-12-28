import Icone, { type NomeIcone } from "./Icone";
import { CabecalhoSecao, CONTAINER } from "./ui";

const recursos: { icone: NomeIcone; titulo: string; descricao: string }[] = [
  {
    icone: "alta",
    titulo: "Venda no momento certo",
    descricao:
      "Acompanhe as análises da cotação de café que identifica os melhores momentos para você fazer a venda.",
  },
  {
    icone: "estoque",
    titulo: "Controle de estoque",
    descricao:
      "Acompanhe tudo o que entra e sai da propriedade, evitando perdas e compras sem necessidade.",
  },
  {
    icone: "calculadora",
    titulo: "Cálculo de gastos",
    descricao:
      "O produtor consegue saber exatamente quanto custa produzir o seu café.",
  },
  {
    icone: "tarefa",
    titulo: "Acompanhamento de tarefas",
    descricao:
      "Saiba o que fazer no dia a dia: poda, adubação, colheita, secagem e muito mais. Tome decisões estratégicas a partir de detalhes sobre o clima.",
  },
  {
    icone: "historico",
    titulo: "Histórico de safras",
    descricao:
      "Compare o rendimento de cada Talhão e Safra a cada colheita para entender quais manejos trouxeram melhor resultado e se planejar.",
  },
  {
    icone: "barras",
    titulo: "Relatórios automáticos",
    descricao:
      "Visualize relatórios e gráficos precisos, gerados em tempo real, que mostram os resultados obtidos em cada etapa.",
  },
];

export default function Recursos() {
  return (
    <section id="recursos" className="bg-verde-escuro py-16 lg:py-28">
      <div className={`${CONTAINER} flex flex-col gap-10 lg:gap-14`}>
        <CabecalhoSecao
          tagline="Principais recursos da Sysgrano"
          titulo={"Solução completa para o\necossistema da cafeicultura"}
          descricao="Conheça o que o app faz por você em cada etapa da safra."
          corTagline="text-areia"
        />
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {recursos.map(({ icone, titulo, descricao }) => (
            <li
              key={titulo}
              className="flex flex-col gap-3 rounded-xl bg-branco-quente p-6 shadow-cartao lg:p-8"
            >
              <span className="flex h-[52px] w-[52px] items-center justify-center rounded-xl bg-creme text-verde">
                <Icone nome={icone} />
              </span>
              <h3 className="text-xl font-bold leading-7 text-cafe">
                {titulo}
              </h3>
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
