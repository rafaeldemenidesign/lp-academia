import Image from 'next/image';
import { CheckCircle } from 'lucide-react';

export default function Sobre() {
    return (
        <section className="secao secao-sobre" id="sobre">
            <div className="container grid-2-assimetrico">
                <div className="sobre-texto">
                    <h2 className="secao-titulo align-left">Mais Do Que Uma Academia</h2>
                    <p>
                        Somos um espaço de transformação. Aqui, cada treino é pensado para
                        você evoluir — no corpo, na mente e na disciplina.
                    </p>
                    <p>
                        Com mais de <strong>X anos</strong> de experiência, nossa equipe une
                        conhecimento técnico e acolhimento humano para que você alcance
                        resultados reais e duradouros.
                    </p>
                    <ul className="lista-check">
                        <li><CheckCircle size={18} color="var(--cor-primaria)" /> Equipamentos de última geração</li>
                        <li><CheckCircle size={18} color="var(--cor-primaria)" /> Ambiente climatizado e seguro</li>
                        <li><CheckCircle size={18} color="var(--cor-primaria)" /> Horários flexíveis (6h às 22h)</li>
                        <li><CheckCircle size={18} color="var(--cor-primaria)" /> Estacionamento próprio</li>
                    </ul>
                </div>
                <div className="sobre-imagem">
                    <Image
                        src="/images/academia-sobre.png"
                        alt="Interior moderno da academia"
                        width={600}
                        height={400}
                        style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: 'var(--radius)' }}
                        priority
                    />
                </div>
            </div>
        </section>
    );
}
