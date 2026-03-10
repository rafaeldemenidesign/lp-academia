import { MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="footer" id="footer">
            <div className="container footer-grid">
                <div className="footer-col">
                    <h4 className="footer-logo">ACADEMIA</h4>
                    <p className="footer-desc">
                        Transformando vidas através do movimento e da disciplina desde 20XX.
                    </p>
                </div>
                <div className="footer-col">
                    <h4>Links</h4>
                    <ul>
                        <li><a href="#servicos">Serviços</a></li>
                        <li><a href="#sobre">Sobre</a></li>
                        <li><a href="#precos">Planos</a></li>
                        <li><a href="#cta">Contato</a></li>
                    </ul>
                </div>
                <div className="footer-col">
                    <h4>Contato</h4>
                    <ul>
                        <li><MapPin size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }} /> Rua Exemplo, 123 — Centro</li>
                        <li><Phone size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }} /> (XX) XXXX-XXXX</li>
                        <li><Mail size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }} /> contato@academia.com</li>
                    </ul>
                </div>
                <div className="footer-col">
                    <h4>Horário</h4>
                    <ul>
                        <li>Seg a Sex: 6h às 22h</li>
                        <li>Sábado: 8h às 14h</li>
                        <li>Domingo: Fechado</li>
                    </ul>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; 2026 Academia. Todos os direitos reservados.</p>
            </div>
        </footer>
    );
}
