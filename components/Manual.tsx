import { Botao, CabecalhoSecao, CONTAINER, MANUAL_PDF } from "./ui";

export default function Manual() {
  return (
    <section id="manual" className="bg-verde py-16 lg:py-[88px]">
      <div className={`${CONTAINER} flex flex-col items-center gap-10`}>
        <CabecalhoSecao
          tagline="Aprenda a usar"
          titulo="Manual de Instruções do App"
          descricao="Acesse o manual do aplicativo Sysgrano para aprender a utilizá-lo, tirar dúvidas, e muito mais!"
          className="max-w-[800px]"
        />
        <Botao href={MANUAL_PDF} variante="claro">
          Acessar Manual de Instruções
        </Botao>
      </div>
    </section>
  );
}
