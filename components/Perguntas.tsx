import Icone from "./Icone";
import { Botao, CabecalhoSecao, CONTAINER, EMAIL_CONTATO } from "./ui";

// O design só traz a resposta da primeira pergunta. As demais foram escritas a
// partir dos textos das outras seções da página.
const perguntas = [
  {
    pergunta: "O que é a Sysgrano?",
    resposta:
      "Um aplicativo para o cafeicultor controlar propriedades, talhões, armazém, despesas, vendas e atividades do ciclo da safra em um só lugar.",
  },
  {
    pergunta: "O que posso registrar no aplicativo?",
    resposta:
      "Propriedades, talhões, tratos culturais, colheitas, despolpagens, pilagens, secagens, visitas técnicas, vendas, despesas, insumos, funcionários e fornecedores.",
  },
  {
    pergunta: "Onde posso baixar a Sysgrano?",
    resposta: "Em breve no Google Play e na App Store.",
  },
  {
    pergunta: "Como acompanho o preço do café?",
    resposta:
      "Pela cotação do café na página inicial do app, que mostra o preço por tipo de café e por saca.",
  },
  {
    pergunta: "Consigo controlar o estoque de insumos e de café?",
    resposta:
      "Sim. No armazém digital você guarda os insumos e o café que possui, com a quantidade de cada um, e registra as compras.",
  },
  {
    pergunta: "O app avisa sobre as atividades do dia?",
    resposta:
      "Sim. Você cadastra as atividades no calendário e recebe notificações para lembrar delas.",
  },
  {
    pergunta: "Onde encontro o manual de uso?",
    resposta:
      "Aqui no site, na seção Manual de Instruções do App.",
  },
  {
    pergunta: "Quem desenvolveu a Sysgrano?",
    resposta:
      "Estudantes de TSI do Ifes – Campus Santa Teresa, com apoio da Fapes e do Incaper.",
  },
];

export default function Perguntas() {
  return (
    <section
      id="perguntas"
      className="bg-branco-quente pb-16 pt-10 lg:pb-28"
    >
      <div className={`${CONTAINER} flex flex-col items-center gap-10 lg:gap-12`}>
        <CabecalhoSecao
          tagline="Dúvidas frequentes"
          titulo={"Respondemos às principais\nperguntas sobre a Sysgrano"}
          tom="escuro"
        />
        <div className="flex w-full max-w-[800px] flex-col items-center gap-10">
          <div className="flex w-full flex-col gap-3">
            {perguntas.map(({ pergunta, resposta }, indice) => (
              <details
                key={pergunta}
                open={indice === 0}
                className="group rounded-[10px] border border-areia bg-white"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-[10px] px-[23px] py-[19px] text-lg font-bold leading-7 text-cafe sm:gap-10 [&::-webkit-details-marker]:hidden">
                  {pergunta}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-creme">
                    <Icone nome="abrir" className="group-open:hidden" />
                    <Icone nome="fechar" className="hidden group-open:block" />
                  </span>
                </summary>
                <p className="-mt-[7px] px-[23px] pb-[19px] text-base leading-[26px] text-secundario">
                  {resposta}
                </p>
              </details>
            ))}
          </div>
          <Botao href={EMAIL_CONTATO}>Outra dúvida? Fale com a gente</Botao>
        </div>
      </div>
    </section>
  );
}
