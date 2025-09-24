import Head from 'next/head';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <Head>
        <title>Política de Privacidade — Chat WhatsApp (n8n)</title>
        <meta name="description" content="Política de privacidade do chat WhatsApp integrado via n8n. Informações sobre tratamento de dados e orientações ao usuário." />
      </Head>

      <main className="mx-auto max-w-3xl">
        <header className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900">Política de Privacidade</h1>
          <p className="mt-2 text-gray-600">Política de privacidade do chat via WhatsApp integrado com n8n.</p>
        </header>

        <article className="prose prose-lg dark:prose-invert">
          <section>
            <h2>1. Introdução</h2>
            <p>
              Esta página descreve como tratamos os dados recebidos através do chat do WhatsApp integrado via <strong>n8n</strong>.
              As práticas descritas aqui seguem os princípios da <strong>Lei Geral de Proteção de Dados (LGPD - Lei 13.709/2018)</strong>.
            </p>
          </section>

          <section>
            <h2>2. Escopo</h2>
            <p>
              Esta política aplica-se às mensagens e metadados trocados pelo chat do WhatsApp que chegam ao nosso sistema
              (workflow hospedado em n8n). Ela não cobre dados coletados fora desse canal ou por terceiros.
            </p>
          </section>

          <section>
            <h2>3. Quais dados podem ser recebidos</h2>
            <ul>
              <li>Identificadores de contato (ex.: número de telefone no formato internacional).</li>
              <li>Conteúdo das mensagens enviadas pelo usuário (texto, e conforme configurado, mídia enviada).</li>
              <li>Metadados técnicos (timestamp, IDs de mensagem, phone_number_id).</li>
            </ul>
            <p className="font-semibold">Importante:</p>
            <div className="rounded-md border border-yellow-300 bg-yellow-50 p-3">
              <p className="text-sm">Por favor, <strong>não envie</strong> informações sensíveis pelo chat, tais como:</p>
              <ul className="mt-2 list-disc ml-5 text-sm">
                <li>senhas pessoais ou de serviços;</li>
                <li>dados de cartão de crédito (número, CVV, data de validade);</li>
                <li>documentos com informações pessoais sensíveis (RG, CPF, dados de saúde, filiação religiosa, etc.).</li>
              </ul>
            </div>
          </section>

          <section>
            <h2>4. Base legal (LGPD)</h2>
            <p>
              O tratamento dos dados aqui descrito é realizado com base em fundamentos previstos na LGPD, quando aplicável,
              como: execução de contrato ou de procedimentos preliminares relacionados a contrato, cumprimento de obrigação legal
              e legítimo interesse para manutenção e melhoria do serviço.
            </p>
          </section>

          <section>
            <h2>5. Finalidades do tratamento</h2>
            <ul>
              <li>Atendimento e suporte via chat.</li>
              <li>Registro e análise de interações para melhoria do serviço.</li>
              <li>Envio de respostas automáticas quando configurado.</li>
            </ul>
          </section>

          <section>
            <h2>6. Compartilhamento e terceiros</h2>
            <p>
              Podemos compartilhar dados com provedores de serviço que suportam a operação do chat (por exemplo, infraestrutura,
              provedores de API e plataformas de mensagens). Esses terceiros só terão acesso ao que for necessário e deverão seguir
              regras de confidencialidade.
            </p>
          </section>

          <section>
            <h2>7. Armazenamento e segurança</h2>
            <p>
              Adotamos medidas técnicas e administrativas razoáveis para proteger os dados contra acesso não autorizado, divulgação,
              alteração ou destruição. Contudo, nenhum sistema é 100% seguro; por isso pedimos que não compartilhe dados sensíveis
              pelo chat.
            </p>
          </section>

          <section>
            <h2>8. Prazo de retenção</h2>
            <p>
              Os dados serão retidos apenas pelo período necessário para as finalidades descritas ou conforme exigido por lei.
              Requisitos legais podem obrigar retenção por prazos maiores em situações específicas.
            </p>
          </section>

          <section>
            <h2>9. Direitos do titular</h2>
            <p>
              Você, como titular dos dados, tem direitos garantidos pela LGPD, incluindo: confirmação da existência de tratamento,
              acesso, correção, eliminação dos dados tratados com seu consentimento, portabilidade e oposição, entre outros. Para
              exercer esses direitos, entre em contato com o controlador indicado abaixo.
            </p>
          </section>

          <section>
            <h2>10. Aplicação em teste</h2>
            <div className="rounded-md border border-blue-300 bg-blue-50 p-3">
              <p className="font-semibold">Atenção:</p>
              <p className="mt-1">Esta aplicação ainda está em <strong>fase de testes</strong>. Recursos podem mudar, dados de teste podem ser usados
                 para ajustes e melhorias, e podem ocorrer interrupções. Use com cautela e evite enviar informações sensíveis.</p>
            </div>
          </section>

          <section>
            <h2>11. Contato</h2>
            <p>
              Em caso de dúvidas sobre esta política ou solicitações relativas aos seus dados pessoais, entre em contato pelo e-mail:
              <strong> laubecontato@gmail.com</strong> (substitua pelo e-mail real de contato do projeto).
            </p>
          </section>

          <section>
            <h2>12. Alterações nesta política</h2>
            <p>
              Podemos atualizar esta política periodicamente. Quando houver mudanças relevantes, procuraremos informar os usuários de
              forma clara e acessível.
            </p>
          </section>
        </article>
      </main>
    </div>
  );
}
