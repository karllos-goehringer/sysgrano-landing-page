import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SolucaoCompleta from "@/components/SolucaoCompleta";
import Recursos from "@/components/Recursos";
import Frentes from "@/components/Frentes";
import Cotacao from "@/components/Cotacao";
import Destaques from "@/components/Destaques";
import ComoComecar from "@/components/ComoComecar";
import Download from "@/components/Download";
import Parcerias from "@/components/Parcerias";
import Manual from "@/components/Manual";
import PorQueSysgrano from "@/components/PorQueSysgrano";
import Perguntas from "@/components/Perguntas";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SolucaoCompleta />
        <Recursos />
        <Frentes />
        <Cotacao />
        <Destaques />
        <ComoComecar />
        <Download />
        <Parcerias />
        <Manual />
        <PorQueSysgrano />
        <Perguntas />
      </main>
      <Footer />
    </>
  );
}
