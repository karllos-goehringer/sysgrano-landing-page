import { Foto, Mockup } from "./Mockup";
import { Botao, ListaRecursos, Logo, SecaoDividida, TextosSecao } from "./ui";

export default function PorQueSysgrano() {
  return (
    <SecaoDividida
      id="porque"
      mockupNaEsquerda
      mockup={
        <Mockup altura={500}>
          <Foto
            x={0}
            y={20}
            largura={520}
            altura={420}
            src="/assets/fotos/lavoura.png"
            alt="Lavoura de café em uma região de morros"
          />
          <div className="absolute bottom-0 right-0 flex h-[84px] items-center rounded-2xl bg-white px-6 shadow-marca sm:bottom-5 sm:right-5 sm:h-[100px] sm:px-[43px]">
            <Logo tamanho={56} />
          </div>
        </Mockup>
      }
    >
      <TextosSecao
        tagline="Por que escolher a Sysgrano"
        titulo={
          "Inteligência e eficiência na\ngestão cafeeira ao alcance\ndas suas mãos"
        }
        descricao="A Sysgrano foi desenvolvida por estudantes de TSI do Ifes – Campus Santa Teresa, com apoio da Fapes e do Incaper, para auxiliar o cafeicultor na gestão da propriedade."
      />
      <ListaRecursos
        itens={[
          { icone: "ensino", texto: "Criada no Ifes – Campus Santa Teresa" },
          { icone: "parceria", texto: "Com apoio da Fapes e do Incaper" },
          { icone: "cafe", texto: "Feita para auxiliar o cafeicultor" },
        ]}
      />
      <Botao href="#download">Baixar o app</Botao>
    </SecaoDividida>
  );
}
