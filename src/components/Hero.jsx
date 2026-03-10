export default function Hero() {
    return (
        <section className="hero" id="hero">
            {/* VIDEO BACKGROUND */}
            <div className="hero-video-bg">
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster="/images/hero-fallback.jpg"
                >
                    <source src="/videos/hero-bg.mp4" type="video/mp4" />
                </video>
            </div>

            {/* OVERLAY */}
            <div className="hero-overlay"></div>

            {/* CONTENT */}
            <div className="hero-content">
                <h1 className="hero-title">
                    Transforme Seu <span className="accent">Corpo</span> e Sua{' '}
                    <span className="accent">Vida</span>
                </h1>
                <p className="hero-subtitle">
                    Treinos personalizados, ambiente premium e resultados reais. Sua
                    jornada começa aqui.
                </p>
                <div className="hero-cta-group">
                    <a href="#precos" className="btn btn-primary">
                        Quero Começar Agora
                    </a>
                    <a href="#sobre" className="btn btn-ghost">
                        Conhecer a Academia
                    </a>
                </div>
            </div>
        </section>
    );
}
