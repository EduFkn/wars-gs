import { useMediaQuery } from "react-responsive";

const FooterSection = () => {
    const isMobile = useMediaQuery({
        query: "(max-width: 768px)",
    });

    return (
        <section className="footer-section">
            <img
                src="/images/footer-dip.png"
                alt=""
                className="w-full object-cover -translate-y-1"
            />

            <div className="2xl:h-[110dvh] relative md:pt-[20vh] pt-[10vh]">
                <div className="overflow-hidden z-10">
                    <h1 className="general-title text-center text-milk py-5">
                        #GOLECOMRESPONSABILIDADE
                    </h1>
                </div>

                {isMobile ? (
                    <img
                        src="/images/footer-drink.png"
                        className="absolute top-0 object-contain"
                    />
                ) : (
                    <video
                        src="/videos/splash.mp4"
                        autoPlay
                        playsInline
                        muted
                        className="absolute top-0 object-contain mix-blend-lighten"
                    />
                )}

                <div className="flex-center gap-5 relative z-10 md:mt-20 mt-5">
                    <div className="social-btn">
                        <img src="./images/yt.svg" alt="" />
                    </div>
                    <div className="social-btn">
                        <img src="./images/insta.svg" alt="" />
                    </div>
                    <div className="social-btn">
                        <img src="./images/tiktok.svg" alt="" />
                    </div>
                </div>

                <div className="mt-40 md:px-10 px-5 flex gap-10 md:flex-row flex-col justify-between text-milk font-paragraph md:text-lg font-medium">
                    <div className="flex items-center md:gap-16 gap-5">
                        <div>
                            <p>Sabores SPYLT</p>
                        </div>
                        <div>
                            <p>Clube do Gole</p>
                            <p>Marketing Estudantil</p>
                            <p>Distribuidores de Laticínios</p>
                        </div>
                        <div>
                            <p>Empresa</p>
                            <p>Contatos</p>
                            <p>Papo Saboroso</p>
                        </div>
                    </div>

                    <div className="md:max-w-lg">
                        <p>
                            Tenha acesso antecipado exclusivo e fique por dentro de atualizações de produtos, eventos e muito mais!
                        </p>
                        <div className="flex justify-between items-center border-b border-[#D9D9D9] py-5 md:mt-10">
                            <input
                                type="email"
                                placeholder="Digite seu e-mail"
                                className="w-full placeholder:font-sans placeholder:text-[#999999]"
                            />
                            <img src="/images/arrow.svg" alt="arrow" />
                        </div>
                    </div>
                </div>

                <div className="copyright-box">
                    <p>Copyright © 2025 Spylt - Todos os direitos reservados</p>
                    <div className="flex items-center gap-7">
                        <p>Política de Privacidade</p>
                        <p>Termos de Serviço</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FooterSection;
