'use client';

import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Dumbbell, Zap, Heart, Swords, ClipboardList, Apple } from 'lucide-react';

const servicos = [
    {
        icon: Dumbbell,
        titulo: 'Musculação',
        desc: 'Equipamentos de última geração e ambiente climatizado para seu treino.',
    },
    {
        icon: Zap,
        titulo: 'Funcional',
        desc: 'Treinos dinâmicos para força, resistência e condicionamento completo.',
    },
    {
        icon: Heart,
        titulo: 'Yoga & Pilates',
        desc: 'Flexibilidade, equilíbrio e bem-estar com aulas em grupo ou individuais.',
    },
    {
        icon: Swords,
        titulo: 'Lutas',
        desc: 'Muay Thai, Jiu-Jitsu e Boxe com instrutores qualificados.',
    },
    {
        icon: ClipboardList,
        titulo: 'Personal Trainer',
        desc: 'Acompanhamento individualizado para resultados acelerados.',
    },
    {
        icon: Apple,
        titulo: 'Nutrição',
        desc: 'Orientação nutricional para potencializar seus resultados.',
    },
];

function CardServico({ servico, index }) {
    const [ref, isVisible] = useScrollReveal();
    const IconComponent = servico.icon;

    return (
        <div
            ref={ref}
            className={`card-servico scroll-reveal ${isVisible ? 'revealed' : ''}`}
            style={{ transitionDelay: `${index * 100}ms` }}
        >
            <div className="card-icon">
                <IconComponent size={32} strokeWidth={1.8} color="var(--cor-primaria)" />
            </div>
            <h3>{servico.titulo}</h3>
            <p>{servico.desc}</p>
        </div>
    );
}

export default function Servicos() {
    return (
        <section className="secao secao-servicos" id="servicos">
            <div className="container">
                <h2 className="secao-titulo">O Que Oferecemos</h2>
                <p className="secao-subtitulo">
                    Tudo que você precisa para alcançar seus objetivos
                </p>
                <div className="grid-3">
                    {servicos.map((s, i) => (
                        <CardServico key={s.titulo} servico={s} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}
