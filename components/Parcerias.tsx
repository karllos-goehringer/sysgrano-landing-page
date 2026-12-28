import Image from "next/image";
import { CabecalhoSecao, CONTAINER } from "./ui";

const parceiros = [
  {
    nome: "AGIFES",
    descricao: "Agência de Inovação do Ifes",
    url: "https://ifes.edu.br/",
    logo: "agifes",
    fundo: "bg-verde-escuro",
  },
  {
    nome: "CNPq",
    descricao: "Conselho Nacional de Desenvolvimento Científico e Tecnológico",
    url: "https://www.gov.br/cnpq/",
    logo: "cnpq",
  },
  {
    nome: "FAPES",
    descricao: "Fundação de Amparo à Pesquisa e Inovação do Espírito Santo",
    url: "https://fapes.es.gov.br/",
    logo: "fapes",
  },
  {
    nome: "IFES — Santa Teresa",
    descricao: "Instituto Federal do Espírito Santo",
    url: "https://santateresa.ifes.edu.br/",
    logo: "ifes",
  },
  {
    nome: "Incubadora do Ifes",
    descricao: "Núcleo Incubador do Campus Santa Teresa",
    url: "https://santateresa.ifes.edu.br/index.php/noticias/18052-nucleos-do-campus",
    logo: "incubadora",
  },
  {
    nome: "MCTI",
    descricao: "Ministério da Ciência, Tecnologia e Inovação",
    url: "https://www.gov.br/mcti/",
    logo: "mcti",
  },
  {
    nome: "MEMP",
    descricao:
      "Ministério do Empreendedorismo, da Microempresa e da Empresa de Pequeno Porte",
    url: "https://www.gov.br/memp/",
    logo: "memp",
  },
];

export default function Parcerias() {
  return (
    <section id="parcerias" className="bg-verde-escuro py-16 lg:py-28">
      <div className={`${CONTAINER} flex flex-col gap-10 lg:gap-14`}>
        <CabecalhoSecao
          tagline="Parcerias"
          titulo="Quem caminha com a gente"
          descricao="Conheça as organizações que acreditam no projeto e ajudam a torná-lo possível."
          corTagline="text-areia"
        />
        <ul className="flex flex-wrap justify-center gap-6">
          {parceiros.map(({ nome, descricao, url, logo, fundo }) => (
            <li key={nome} className="flex w-full sm:w-[270px]">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full flex-col gap-2 rounded-xl bg-branco-quente p-5 shadow-cartao sm:min-h-[262px]"
              >
                <span
                  className={`flex h-28 items-center justify-center rounded-lg border border-creme ${
                    fundo ?? "bg-white"
                  }`}
                >
                  <Image
                    src={`/assets/parceiros/${logo}.png`}
                    alt=""
                    width={160}
                    height={80}
                  />
                </span>
                <h3 className="text-xl font-bold leading-7 text-cafe group-hover:underline">
                  {nome}
                </h3>
                <p className="text-sm leading-[22px] text-secundario">
                  {descricao}
                </p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
