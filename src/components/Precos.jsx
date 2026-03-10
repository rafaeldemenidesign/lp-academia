'use client';

import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Check, X } from 'lucide-react';

const planos = [
    {
        nome: 'Básico',
        valor: '89',
        destaque: false,
        itens: [
            { texto: 'Musculação', ativo: true },
            { texto: 'Cardio', ativo: true },
            { texto: 'Vestiário', ativo: true },
            { texto: 'Aulas em grupo', ativo: false },
            { texto: 'Personal Trainer', ativo: false },
        ],
    },
    {
        nome: 'Completo',
        valor: '149',
        destaque: true,
        itens: [
            { texto: 'Musculação', ativo: true },
            { texto: 'Cardio', ativo: true },
            { texto: 'Vestiário', ativo: true },
            { texto: 'Todas as aulas em grupo', ativo: true },
            { texto: 'Personal Trainer', ativo: false },
        ],
    },
    {
        nome: 'Premium',
        valor: '249',
        destaque: false,
        itens: [
            { texto: 'Musculação', ativo: true },
            { texto: 'Cardio', ativo: true },
            { texto: 'Vestiário VIP', ativo: true },
            { texto: 'Todas as aulas em grupo', ativo: true },
            { texto: 'Personal Trainer (2x/sem)', ativo: true },
        ],
    },
];

function CardPreco({ plano, index }) {
    const [ref, isVisible] = useScrollReveal();

    return (
        <div
            ref={ref}
            className={`card-preco ${plano.destaque ? 'destaque' : ''} scroll-reveal ${isVisible ? 'revealed' : ''}`}
            style={{ transitionDelay: `${index * 150}ms` }}
        >
            {plano.destaque && <div className="badge-popular">Mais Popular</div>}
            <div className="preco-header">
                <h3>{plano.nome}</h3>
                <div className="preco-valor">
                    <span className="cifrao">R$</span>
                    {plano.valor}
                    <span className="periodo">/mês</span>
                </div>
            </div>
            <ul className="preco-lista">
                {plano.itens.map((item) => (
                    <li key={item.texto} className={item.ativo ? '' : 'inativo'}>
                        <span className="preco-lista-icon">
                            {item.ativo ? (
                                <Check size={16} strokeWidth={2.5} />
                            ) : (
                                <X size={16} strokeWidth={2.5} />
                            )}
                        </span>
                        {item.texto}
                    </li>
                ))}
            </ul>
            <a
                href="#"
                className={`btn ${plano.destaque ? 'btn-primary' : 'btn-outline'}`}
            >
                Começar
            </a>
        </div>
    );
}

export default function Precos() {
    return (
        <section className="secao secao-precos" id="precos">
            <div className="container">
                <h2 className="secao-titulo">Escolha Seu Plano</h2>
                <p className="secao-subtitulo">
                    Investir na sua saúde é a melhor decisão que você pode tomar
                </p>
                <div className="grid-3">
                    {planos.map((p, i) => (
                        <CardPreco key={p.nome} plano={p} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}
