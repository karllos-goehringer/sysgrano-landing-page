import type { ReactNode } from "react";
import { Celular, Folha, Mockup } from "./Mockup";
import {
  Botao,
  type ItemRecurso,
  ListaRecursos,
  SecaoDividida,
  TextosSecao,
} from "./ui";

interface Destaque {
  id: string;
  tagline: string;
  titulo: string;
  descricao: string;
  itens: ItemRecurso[];
  mockup: ReactNode;
}

// O mockup alterna de lado: esquerda, direita, esquerda, direita.
const destaques: Destaque[] = [
  {
    id: "talhoes",
    tagline: "Gestão de talhões",
    titulo: "Cada talhão com as suas informações",
    descricao: "Gerencie cada talhão de forma simples, rápida e prática.",
    itens: [
      { icone: "mapa", texto: "Tamanho e data de início do talhão" },
      { icone: "plantio", texto: "Espécie e variedades de café" },
      { icone: "pes-de-cafe", texto: "Quantidade de pés de café" },
    ],
    mockup: (
      <Mockup>
        <Folha x={20} y={70} largura={440} altura={420} cor="bg-areia" />
        <Celular
          x={116}
          y={28}
          tela="talhao"
          alt="Tela do app com tamanho, espécie e pés de café de um talhão"
        />
      </Mockup>
    ),
  },
  {
    id: "atividades",
    tagline: "Agenda da lavoura",
    titulo: "Agende atividades no calendário",
    descricao:
      "Cadastre as atividades que planeja realizar em um talhão no calendário e encontre em um só lugar tudo o que deve ser feito em determinado dia.",
    itens: [
      { icone: "calendario", texto: "Atividades agendadas por dia e talhão" },
      { icone: "sino", texto: "Notificações para lembrar das atividades" },
      { icone: "tarefa", texto: "Agendadas, em andamento e finalizadas" },
    ],
    mockup: (
      <Mockup>
        <Folha
          x={0}
          y={90}
          largura={540}
          altura={390}
          cor="bg-salvia"
          espelhada
        />
        <Celular
          x={66}
          y={10}
          tela="cadastroAtividade"
          alt="Tela do app para cadastrar uma atividade"
        />
        <Celular
          x={226}
          y={57}
          tela="atividades"
          alt="Calendário do app com as atividades do dia"
        />
      </Mockup>
    ),
  },
  {
    id: "financeiro",
    tagline: "Controle financeiro",
    titulo: "Saiba para onde vai\no dinheiro da safra",
    descricao:
      "Organize suas despesas por meio do Relatório Financeiro. Controle gastos como pagamento de funcionários e compra de insumos de forma rápida e acessível.",
    itens: [
      { icone: "pagamentos", texto: "Custo total da safra selecionada" },
      { icone: "pizza", texto: "Gastos separados por descrição" },
      { icone: "recibo", texto: "Histórico de despesas" },
    ],
    mockup: (
      <Mockup>
        <Folha x={20} y={70} largura={440} altura={420} cor="bg-areia" />
        <Celular
          x={116}
          y={28}
          tela="financeiro"
          alt="Relatório financeiro do app com gráfico de despesas"
        />
      </Mockup>
    ),
  },
  {
    id: "armazem",
    tagline: "Armazém digital",
    titulo: "Insumos e café sob controle",
    descricao:
      "Armazene no app os insumos e o café que possui, com a quantidade de cada um. Cadastre também funcionários e fornecedores para facilitar pagamentos e registrar de quem comprou.",
    itens: [
      { icone: "armazem", texto: "Saldo em estoque de cada insumo" },
      { icone: "carrinho", texto: "Registro de compras" },
      { icone: "equipe", texto: "Cadastro de funcionários e fornecedores" },
    ],
    mockup: (
      <Mockup>
        <Folha
          x={80}
          y={70}
          largura={440}
          altura={420}
          cor="bg-salvia"
          espelhada
        />
        <Celular
          x={176}
          y={28}
          tela="armazem"
          alt="Tela do armazém no app com o estoque de insumos"
        />
      </Mockup>
    ),
  },
];

export default function Destaques() {
  return destaques.map((destaque, indice) => (
    <SecaoDividida
      key={destaque.id}
      id={destaque.id}
      mockup={destaque.mockup}
      mockupNaEsquerda={indice % 2 === 0}
    >
      <TextosSecao
        tagline={destaque.tagline}
        titulo={destaque.titulo}
        descricao={destaque.descricao}
      />
      <ListaRecursos itens={destaque.itens} />
      <Botao href="#recursos">Conhecer recursos</Botao>
    </SecaoDividida>
  ));
}
