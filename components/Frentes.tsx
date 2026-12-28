import { Botao, CabecalhoSecao, CONTAINER, Tagline } from "./ui";

const frentes = [
  {
    tagline: "No campo",
    titulo: "Lavoura",
    descricao: "Registre o que acontece em cada talhão.",
    topicos: [
      "Tratos culturais",
      "Colheitas",
      "Despolpagens e pilagens",
      "Pré-secagens e secagens",
      "Visitas técnicas",
    ],
    destaque: "Saiba o que fazer no dia a dia da lavoura.",
    href: "#talhoes",
  },
  {
    tagline: "Nas contas",
    titulo: "Financeiro",
    descricao: "Organize o dinheiro que entra e sai.",
    topicos: [
      "Vendas e despesas",
      "Pagamento de funcionários",
      "Compra de insumos",
      "Relatório financeiro",
      "Custo total da safra",
    ],
    destaque: "Saiba quanto custa produzir o seu café.",
    href: "#financeiro",
  },
  {
    tagline: "No armazém",
    titulo: "Estoque",
    descricao: "Tenha controle sobre tudo o que possui.",
    topicos: [
      "Insumos armazenados",
      "Café armazenado",
      "Quantidade de cada item",
      "Registro de compras",
      "Cadastro de fornecedores",
    ],
    destaque: "Evite perdas e compras sem necessidade.",
    href: "#armazem",
  },
];

export default function Frentes() {
  return (
    <section className="bg-verde py-16 lg:py-28">
      <div className={`${CONTAINER} flex flex-col gap-10 lg:gap-14`}>
        <CabecalhoSecao
          tagline="Com você em toda a safra"
          titulo="Uma frente para cada parte do seu dia"
          descricao="Escolha por onde começar: na lavoura, nas contas ou no armazém."
        />
        <ul className="grid gap-6 lg:grid-cols-3">
          {frentes.map((frente) => (
            <li
              key={frente.titulo}
              className="flex flex-col gap-6 rounded-xl bg-branco-quente p-6 shadow-cartao xl:p-8"
            >
              <div className="flex flex-col gap-2">
                <Tagline>{frente.tagline}</Tagline>
                <h3 className="text-xl font-bold leading-7 text-cafe">
                  {frente.titulo}
                </h3>
                <p className="text-base leading-[26px]">{frente.descricao}</p>
              </div>
              <ul className="flex flex-col gap-2.5 border-t border-areia pt-6">
                {frente.topicos.map((topico) => (
                  <li
                    key={topico}
                    className="flex items-center gap-3.5 text-base leading-[26px] text-secundario"
                  >
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 shrink-0 rounded-full bg-rosa"
                    />
                    {topico}
                  </li>
                ))}
              </ul>
              <p className="text-base font-bold leading-[26px] text-verde">
                {frente.destaque}
              </p>
              <Botao href={frente.href} variante="verde" className="mt-auto">
                Conhecer recursos
              </Botao>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
