import { Celular, Folha, Mockup } from "./Mockup";
import { Lojas, SecaoDividida, TextosSecao } from "./ui";

export default function Download() {
  return (
    <SecaoDividida
      id="download"
      mockupNaEsquerda
      mockup={
        <Mockup>
          <Folha x={0} y={90} largura={540} altura={390} cor="bg-rosa" />
          <Celular
            x={66}
            y={57}
            tela="financeiro"
            alt="Relatório financeiro do app Sysgrano"
          />
          <Celular
            x={226}
            y={10}
            tela="inicio"
            alt="Tela inicial do app Sysgrano"
          />
        </Mockup>
      }
    >
      <TextosSecao
        tagline="Baixe o aplicativo"
        titulo={"A sua propriedade\ninteira no bolso"}
        descricao="Tudo o que você precisa para gerenciar a sua propriedade, desde o plantio até a venda do seu café. Isso tudo você só encontra em nosso app."
      />
      <Lojas />
    </SecaoDividida>
  );
}
