import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Servicos from '@/components/Servicos';
import Sobre from '@/components/Sobre';
import Depoimentos from '@/components/Depoimentos';
import Precos from '@/components/Precos';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
    return (
        <>
            <Header />
            <Hero />
            <Servicos />
            <Sobre />
            <Depoimentos />
            <Precos />
            <CTA />
            <Footer />
        </>
    );
}
