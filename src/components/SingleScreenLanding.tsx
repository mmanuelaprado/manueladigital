import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, Clock3, RotateCcw, ShoppingBag } from 'lucide-react';
import { WHATSAPP_URL } from '../constants/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

const PROMO_BANNER_SRC = '/src/assets/images/promo_products_banner_1796130207831.jpg';

export function SingleScreenLanding() {
  const [imgError, setImgError] = useState(false);
  const [demoClicked, setDemoClicked] = useState(false);

  return (
    <section
      aria-label="Landing Page Manuela Digital"
      className="relative flex min-h-dvh w-full items-center justify-center overflow-x-hidden bg-gradient-to-br from-[#071B36] via-[#0B2344] to-[#071B36] px-4 py-7 sm:px-6 sm:py-10 lg:h-dvh lg:overflow-hidden lg:px-8 lg:py-4"
    >
      {/* Subtle navy & gold ambient illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full bg-[#102D50]/75 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-0 h-[440px] w-[440px] -translate-y-1/2 rounded-full bg-[#F5C242]/12 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LADO ESQUERDO: Chamada, Oferta R$ 29,90 e Botão Principal */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 xl:col-span-7 flex flex-col items-start text-left"
          >
            <p className="mb-3 flex flex-wrap items-center gap-x-2 text-xs sm:text-sm font-semibold tracking-wide text-[#F5C242]">
              <span className="text-white font-bold">Manuela Digital</span>
              <span aria-hidden="true" className="text-white/30">·</span>
              <span>Landing Pages Profissionais</span>
            </p>

            <h1 className="font-display text-[1.85rem] leading-[1.12] font-bold tracking-tight text-white sm:text-4xl lg:text-[clamp(2.1rem,3.3vw,3.25rem)] max-w-2xl [text-wrap:balance]">
              SUA IDEIA MERECE UMA{' '}
              <span className="text-[#F5C242]">PÁGINA PROFISSIONAL!</span>
            </h1>

            <p className="mt-3.5 max-w-xl text-sm font-light leading-relaxed text-slate-200 sm:text-base lg:text-[1.05rem]">
              Divulgue seus produtos, serviços ou grupo VIP com uma página bonita e
              profissional que leva seus clientes direto ao WhatsApp.
            </p>

            {/* Destaque Principal e Secundário */}
            <div className="mt-5 w-full max-w-lg rounded-2xl border border-[#F5C242]/45 bg-[#102D50]/85 px-5 py-4 sm:px-6 sm:py-5 shadow-[0_16px_40px_-14px_rgba(0,0,0,0.45)]">
              <p className="font-display text-[11px] sm:text-xs font-semibold tracking-wider text-[#F5C242]">
                SUA LANDING PAGE POR APENAS
              </p>

              <div className="mt-1.5 flex flex-wrap items-baseline gap-x-4 gap-y-1.5">
                <span className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white tabular-nums">
                  R$ 29,90
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold tracking-wide text-[#F5C242]">
                  <Clock3 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>ENTREGA NO MESMO DIA!</span>
                </span>
              </div>
            </div>

            {/* Botão Grande de Contratação -> WhatsApp da Manuela */}
            <div className="mt-6 w-full sm:w-auto">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[54px] w-full sm:w-auto items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#F5C242] to-[#D9A928] px-7 py-4 font-display text-sm sm:text-base font-bold tracking-wide text-[#071B36] shadow-[0_12px_30px_-8px_rgba(245,194,66,0.55)] transition-all duration-150 hover:brightness-105 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B36]"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>QUERO MINHA LANDING PAGE</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>

          {/* LADO DIREITO: Smartphone Realista Flutuante em Perspectiva 3D */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 xl:col-span-5 flex flex-col items-center justify-center"
          >
            <div className="relative w-full max-w-[305px] sm:max-w-[335px] lg:max-w-[345px] xl:max-w-[365px] [perspective:1400px]">
              {/* Animação suave de flutuação vertical */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative"
              >
                {/* Estrutura 3D do Smartphone */}
                <div className="relative mx-auto rounded-[42px] border-[7px] border-[#15355E] bg-[#040E1C] p-2 shadow-[24px_32px_64px_-14px_rgba(0,0,0,0.78),-6px_-4px_24px_rgba(245,194,66,0.12)] ring-1 ring-[#F5C242]/35 transition-transform duration-300 ease-out hover:[transform:rotateY(0deg)_rotateX(0deg)_rotateZ(0deg)] [transform:rotateY(-9deg)_rotateX(4deg)_rotateZ(-1.5deg)] [transform-style:preserve-3d]">
                  {/* Botões laterais do aparelho */}
                  <div
                    aria-hidden="true"
                    className="absolute -left-[10px] top-20 h-9 w-[3px] rounded-l-sm bg-[#274B7A]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute -left-[10px] top-32 h-9 w-[3px] rounded-l-sm bg-[#274B7A]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute -right-[10px] top-24 h-12 w-[3px] rounded-r-sm bg-[#274B7A]"
                  />

                  {/* Tela do Smartphone */}
                  <div className="relative overflow-hidden rounded-[33px] bg-white text-[#071B36]">
                    {/* Barra de status e ilha superior */}
                    <div className="flex items-center justify-between bg-[#071B36] px-5 pt-2.5 pb-2 text-[10px] font-semibold text-white">
                      <span className="tabular-nums">09:41</span>
                      <div
                        aria-hidden="true"
                        className="h-3.5 w-20 rounded-full bg-black ring-1 ring-white/10"
                      />
                      <span className="text-[10px] font-bold text-[#F5C242]">5G</span>
                    </div>

                    {/* Conteúdo da Landing Page de Grupo VIP dentro do celular */}
                    {!demoClicked ? (
                      <div className="flex flex-col bg-white">
                        {/* Cabeçalho da mini página */}
                        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-2.5">
                          <div className="flex items-center gap-1.5">
                            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#071B36] text-[#F5C242]">
                              <WhatsAppIcon className="h-3 w-3" />
                            </span>
                            <span className="font-display text-[11px] font-bold tracking-wide text-[#071B36]">
                              CLUBE VIP OFERTAS
                            </span>
                          </div>
                          <span className="text-[10px] font-semibold text-[#B88B14]">
                            ACESSO GRATUITO
                          </span>
                        </div>

                        {/* Título e Subtítulo da página VIP */}
                        <div className="px-4 pt-3.5 pb-3 text-center">
                          <h2 className="font-display text-lg sm:text-[1.2rem] leading-[1.15] font-bold tracking-tight text-[#071B36] [text-wrap:balance]">
                            ENTRE PARA NOSSO{' '}
                            <span className="text-[#B88B14]">GRUPO VIP!</span>
                          </h2>
                          <p className="mt-1.5 text-[11px] sm:text-xs font-normal leading-snug text-[#334155]">
                            Receba ofertas, novidades e promoções exclusivas.
                          </p>
                        </div>

                        {/* Imagem ilustrativa de produtos em promoção */}
                        <div className="px-3.5">
                          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#071B36]/12 bg-[#071B36]">
                            {!imgError ? (
                              <img
                                src={PROMO_BANNER_SRC}
                                alt="Produtos selecionados em promoção no Grupo VIP"
                                referrerPolicy="no-referrer"
                                onError={() => setImgError(true)}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#071B36] to-[#102D50] p-3 text-center text-white">
                                <ShoppingBag
                                  className="h-7 w-7 text-[#F5C242] mb-1"
                                  aria-hidden="true"
                                />
                                <span className="font-display text-[11px] font-bold">
                                  Ofertas e Promoções Exclusivas
                                </span>
                              </div>
                            )}
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#071B36]/65 to-transparent"
                            />
                            <span className="absolute bottom-1.5 left-2.5 text-[10px] font-bold text-white">
                              Seleção especial com descontos
                            </span>
                          </div>
                        </div>

                        {/* Bloco inferior azul-marinho com botão amarelo-ouro */}
                        <div className="mt-3 bg-[#071B36] px-4 pt-3.5 pb-4 text-white">
                          <div className="mb-3 flex items-center justify-center gap-4 text-[10px] sm:text-[11px] text-slate-200">
                            <span className="inline-flex items-center gap-1">
                              <Check className="h-3 w-3 text-[#F5C242]" aria-hidden="true" />
                              Ofertas diárias
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Check className="h-3 w-3 text-[#F5C242]" aria-hidden="true" />
                              Cupons VIP
                            </span>
                          </div>

                          {/* Botão demonstrativo do Grupo VIP (distinto do botão de contratação) */}
                          <button
                            type="button"
                            onClick={() => setDemoClicked(true)}
                            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F5C242] to-[#D9A928] px-3.5 py-2.5 font-display text-xs font-bold tracking-wide text-[#071B36] shadow-[0_6px_18px_-4px_rgba(245,194,66,0.55)] transition-all duration-150 hover:brightness-105 active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                          >
                            <WhatsAppIcon className="h-4 w-4 shrink-0" />
                            <span>QUERO ENTRAR NO GRUPO VIP!</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex min-h-[385px] flex-col items-center justify-center bg-[#071B36] px-5 py-6 text-center text-white">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F5C242] text-[#071B36]">
                          <WhatsAppIcon className="h-5 w-5" />
                        </div>
                        <h3 className="mt-3.5 font-display text-base font-extrabold text-white">
                          Exemplo de Página em Ação
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-slate-200">
                          Este botão é uma demonstração de como seus clientes entram no seu
                          Grupo VIP ou falam com você no WhatsApp.
                        </p>

                        <a
                          href={WHATSAPP_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-[#F5C242] px-4 py-2 font-display text-xs font-extrabold text-[#071B36] transition-colors hover:bg-[#D9A928]"
                        >
                          <WhatsAppIcon className="h-4 w-4 shrink-0" />
                          <span>Criar a minha com Manuela</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => setDemoClicked(false)}
                          className="mt-3 inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-[#F5C242] cursor-pointer"
                        >
                          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Voltar ao modelo</span>
                        </button>
                      </div>
                    )}

                    {/* Reflexo sutil no vidro */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.12]"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Sombra suave abaixo do celular suspenso */}
              <motion.div
                aria-hidden="true"
                animate={{ scale: [1, 0.9, 1], opacity: [0.6, 0.38, 0.6] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="mx-auto mt-4 h-5 w-3/4 rounded-full bg-black/75 blur-xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
