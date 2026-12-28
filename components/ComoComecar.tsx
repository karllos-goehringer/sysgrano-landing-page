import Icone, { type NomeIcone } from "./Icone";
import { Botao, CabecalhoSecao, CONTAINER } from "./ui";

const passos: { icone: NomeIcone; titulo: string; descricao: string }[] = [
  {
    icone: "download",
    titulo: "Baixe a Sysgrano",
    descricao: "Em breve no Google Play e na App Store.",
  },
  {
    icone: "inicio",
    titulo: "Cadastre sua propriedade",
    descricao: "Para gerir talhões, safras e atividades.",
  },
  {
    icone: "monitoramento",
    titulo: "Acompanhe a safra",
    descricao: "Do plantio até a venda do seu café.",
  },
];

export default function ComoComecar() {
  return (
    <section className="bg-verde py-16 lg:py-28">
      <div className={`${CONTAINER} flex flex-col gap-10 lg:gap-14`}>
        <CabecalhoSecao
          tagline="Comece em três passos"
          titulo={"Não perca mais tempo\ncom cadernos e planilhas"}
          descricao="Cadastre sua propriedade de forma rápida e simples e tenha acesso imediato aos benefícios do nosso app."
          className="max-w-[620px]"
        />
        <div className="flex flex-col items-center gap-12">
          <ol className="grid w-full gap-6 md:grid-cols-3">
            {passos.map(({ icone, titulo, descricao }, indice) => (
              <li
                key={titulo}
                className="flex flex-col items-center gap-3 rounded-2xl bg-verde-escuro px-6 py-10 text-center shadow-passo"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-verde text-areia">
                  <Icone nome={icone} />
                </span>
                <span
                  aria-hidden="true"
                  className="text-[56px] font-extrabold leading-[62px] text-areia"
                >
                  {indice + 1}
                </span>
                <h3 className="text-xl font-bold leading-7 text-white">
                  {titulo}
                </h3>
                <p className="text-base leading-[26px] text-creme">
                  {descricao}
                </p>
              </li>
            ))}
          </ol>
          <Botao href="#download" variante="claro">
            Baixar o app
          </Botao>
        </div>
      </div>
    </section>
  );
}
