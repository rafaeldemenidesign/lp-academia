'use client';

import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Star } from 'lucide-react';

const depoimentos = [
    {
        texto:
            '"Em 3 meses perdi 12kg e ganhei uma disciplina que nunca tive. O ambiente faz toda a diferença."',
        nome: 'Maria Silva',
        tempo: 'Aluna há 6 meses',
        inicial: 'M',
    },
    {
        texto:
            '"O personal trainer mudou minha relação com exercício. Hoje treino por prazer, não por obrigação."',
        nome: 'João Santos',
        tempo: 'Aluno há 1 ano',
        inicial: 'J',
    },
    {
        texto:
            '"Melhor academia da região. Equipe atenciosa, equipamentos novos e ambiente impecável."',
        nome: 'Ana Oliveira',
        tempo: 'Aluna há 8 meses',
        inicial: 'A',
    },
];

function CardDepoimento({ dep, index }) {
    const [ref, isVisible] = useScrollReveal();

    return (
        <div
            ref={ref}
            className={`card-depoimento scroll-reveal ${isVisible ? 'revealed' : ''}`}
            style={{ transitionDelay: `${index * 120}ms` }}
        >
            <div className="depoimento-stars">
                {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill="#fbbf24" color="#fbbf24" />
                ))}
            </div>
            <p className="depoimento-texto">{dep.texto}</p>
            <div className="depoimento-autor">
                <div className="avatar-placeholder">{dep.inicial}</div>
                <div>
                    <strong>{dep.nome}</strong>
                    <span>{dep.tempo}</span>
                </div>
            </div>
        </div>
    );
}

export default function Depoimentos() {
    return (
        <section className="secao secao-depoimentos" id="depoimentos">
            <div className="container">
                <h2 className="secao-titulo">Histórias Reais de Transformação</h2>
                <p className="secao-subtitulo">Quem treina aqui, recomenda</p>
                <div className="grid-3">
                    {depoimentos.map((d, i) => (
                        <CardDepoimento key={d.nome} dep={d} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}
