import { Celular, Foto, Mockup } from "./Mockup";
import { Botao, ListaRecursos, SecaoDividida, TextosSecao } from "./ui";

export default function SolucaoCompleta() {
  return (
    <SecaoDividida
      mockup={
        <Mockup>
          <Foto
            x={0}
            y={60}
            largura={440}
            altura={440}
            src="/assets/fotos/produtor.png"
            alt="Produtor segurando grãos de café na palma da mão"
          />
          <Celular
            x={292}
            y={28}
            tela="inicio"
            alt="Tela inicial do app com o botão para cadastrar a propriedade"
          />
        </Mockup>
      }
    >
      <TextosSecao
        tagline="Solução completa"
        titulo="Tudo para a cafeicultura, do plantio à venda"
        descricao="Do plantio à venda, a Sysgrano reúne em um só lugar tudo o que o produtor precisa para decidir melhor e produzir com mais rentabilidade."
      />
      <ListaRecursos
        itens={[
          {
            icone: "trator",
            texto: "Registre os tratos culturais e as colheitas",
          },
          { icone: "pagamentos", texto: "Controle despesas e vendas da safra" },
          {
            icone: "cotacao",
            texto: "Acompanhe as análises dos preços do café",
          },
        ]}
      />
      <Botao href="#recursos">Conhecer recursos</Botao>
    </SecaoDividida>
  );
}
