import {ArrowLeft} from 'lucide-react';

interface PrivacyPolicyProps {
  onBackHome: () => void;
}

export function PrivacyPolicy({onBackHome}: PrivacyPolicyProps) {
  return (
    <article className="bg-[#E5E5E3] text-[#252525]">
      <div className="border-b border-white/10 bg-[#252525] py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-[40px] items-center gap-2 text-xs sm:text-sm font-medium text-[#D4D4D2] transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Voltar para a página inicial</span>
          </button>

          <p className="mt-6 font-display text-sm font-semibold uppercase tracking-[0.22em] text-[#E57373]">
            Personal Fight
          </p>
          <h1 className="mt-2 font-heading text-[clamp(1.85rem,4vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-white">
            Política de Privacidade
          </h1>
          <p className="mt-3 text-sm font-normal text-[#D4D4D2]">
            Última atualização: dezembro de 2026.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-14 lg:py-16">
        <div className="rounded-sm border border-[#252525]/10 bg-white p-6 shadow-[0_10px_24px_rgba(37,37,37,0.06)] sm:p-10 lg:p-12">
          <div className="space-y-8 text-sm font-normal leading-relaxed text-[#4A4A4A] sm:text-base">
            <section className="space-y-3">
              <h2 className="font-heading text-lg font-semibold tracking-[-0.015em] text-[#252525] sm:text-xl">
                1. Apresentação
              </h2>
              <p>
                O site Personal Fight tem como finalidade apresentar os serviços
                de treinamento personalizado de Muay Thai oferecidos por Luan
                Rocha, permitindo que visitantes conheçam as modalidades de
                atendimento e entrem em contato pelo WhatsApp.
              </p>
            </section>

            <section className="space-y-3 border-t border-[#252525]/10 pt-8">
              <h2 className="font-heading text-lg font-semibold tracking-[-0.015em] text-[#252525] sm:text-xl">
                2. Coleta e tratamento de dados
              </h2>
              <p>
                O site não possui formulários de cadastro, sistemas de login ou
                mecanismos próprios de captação de contatos.
              </p>
              <p>
                Não solicitamos informações pessoais para permitir a navegação.
              </p>
              <p>
                Entretanto, durante o acesso, informações técnicas poderão ser
                processadas pelo serviço de hospedagem, incluindo endereço IP,
                informações do navegador, data e horário de acesso e registros
                técnicos de funcionamento e segurança.
              </p>
            </section>

            <section className="space-y-3 border-t border-[#252525]/10 pt-8">
              <h2 className="font-heading text-lg font-semibold tracking-[-0.015em] text-[#252525] sm:text-xl">
                3. Hospedagem
              </h2>
              <p>
                Este site é hospedado pela plataforma Netlify, que fornece
                serviços de infraestrutura, armazenamento e distribuição de
                conteúdo.
              </p>
              <p>
                No fornecimento desses serviços, a Netlify poderá realizar o
                tratamento de informações técnicas dos visitantes, conforme seus
                termos, políticas de privacidade e condições contratuais
                aplicáveis.
              </p>
              <p>
                A utilização da plataforma poderá envolver o processamento de
                dados em outros países, observadas as disposições legais
                aplicáveis à transferência internacional de dados pessoais.
              </p>
            </section>

            <section className="space-y-3 border-t border-[#252525]/10 pt-8">
              <h2 className="font-heading text-lg font-semibold tracking-[-0.015em] text-[#252525] sm:text-xl">
                4. Contato pelo WhatsApp
              </h2>
              <p>
                Os botões de contato direcionam o visitante ao WhatsApp,
                plataforma administrada pela Meta.
              </p>
              <p>
                Ao iniciar uma conversa, o visitante passa a utilizar um
                serviço externo, sujeito às respectivas políticas de privacidade
                e condições de utilização.
              </p>
              <p>
                As informações compartilhadas voluntariamente poderão ser
                utilizadas para responder dúvidas, apresentar os serviços,
                verificar disponibilidade e tratar de assuntos relacionados à
                contratação dos treinamentos.
              </p>
            </section>

            <section className="space-y-3 border-t border-[#252525]/10 pt-8">
              <h2 className="font-heading text-lg font-semibold tracking-[-0.015em] text-[#252525] sm:text-xl">
                5. Cookies e tecnologias de rastreamento
              </h2>
              <p>
                O site não utiliza intencionalmente ferramentas próprias de
                publicidade comportamental, remarketing ou rastreamento de
                visitantes.
              </p>
              <p>
                Recursos técnicos eventualmente utilizados pela hospedagem ou por
                serviços externos necessários ao funcionamento da página poderão
                operar conforme suas respectivas políticas.
              </p>
              <p>
                Caso sejam implementadas novas ferramentas de análise ou
                publicidade, esta política será atualizada e os mecanismos
                necessários de transparência e consentimento serão adotados,
                quando aplicáveis.
              </p>
            </section>

            <section className="space-y-3 border-t border-[#252525]/10 pt-8">
              <h2 className="font-heading text-lg font-semibold tracking-[-0.015em] text-[#252525] sm:text-xl">
                6. Compartilhamento de informações
              </h2>
              <p>Não comercializamos dados pessoais de visitantes.</p>
              <p>
                Informações técnicas poderão ser processadas por fornecedores
                envolvidos na hospedagem e no funcionamento do site,
                exclusivamente nos limites necessários à prestação desses
                serviços e conforme as condições legais aplicáveis.
              </p>
            </section>

            <section className="space-y-3 border-t border-[#252525]/10 pt-8">
              <h2 className="font-heading text-lg font-semibold tracking-[-0.015em] text-[#252525] sm:text-xl">
                7. Direitos dos titulares
              </h2>
              <p>
                Nos termos da Lei nº 13.709/2018 (Lei Geral de Proteção de Dados
                Pessoais), os titulares poderão solicitar informações sobre o
                tratamento de seus dados pessoais e exercer os direitos
                previstos na legislação.
              </p>
            </section>

            <section className="space-y-3 border-t border-[#252525]/10 pt-8">
              <h2 className="font-heading text-lg font-semibold tracking-[-0.015em] text-[#252525] sm:text-xl">
                8. Contato e solicitações
              </h2>
              <p>
                Para dúvidas, solicitações ou questões relacionadas à privacidade
                e à proteção de dados pessoais, entre em contato:
              </p>
              <p className="font-medium text-[#252525]">
                Responsável: Luan Rocha — Personal Fight.
              </p>
              <p>
                E-mail:{' '}
                <a
                  href="mailto:luanmatteuslm@gmail.com"
                  className="font-medium text-[#A52A2A] underline underline-offset-4 transition-colors duration-200 hover:text-[#252525]"
                >
                  luanmatteuslm@gmail.com
                </a>
                .
              </p>
            </section>
          </div>

          <div className="mt-10 border-t border-[#252525]/10 pt-8">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#252525] px-6 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wide text-white transition-colors duration-200 hover:bg-[#383838] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A52A2A]"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Voltar para a página inicial</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
