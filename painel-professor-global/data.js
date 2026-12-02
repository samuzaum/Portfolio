// Edite este arquivo para marcar o progresso.
// Depois de editar: git add, git commit, git push. O GitHub Pages atualiza sozinho em ~1 minuto.

const PROJECT = {
  nome: "Professor Global",
  subtitulo: "Redesign visual, pagamento seguro e catálogo dinâmico ao longo de 5 meses.",
  atualizadoEm: "2026-12-02", // formato AAAA-MM-DD, mude toda vez que atualizar
};

const CHECKLIST = [
  {
    mes: "Mês 1",
    itens: [
      { texto: "Levantamento técnico detalhado e organização do plano de arquitetura", feito: true },
      {
        texto: "Início da identidade visual profissional (design system, páginas principais)",
        feito: true,
        nota: "Início entregue: quatro direções prototipadas e opção 3 (Híbrida) escolhida como base do redesign das páginas principais.",
      },
      {
        texto: "Planejamento técnico da integração de pagamento seguro",
        feito: true,
        nota: "Gateway definido: Mercado Pago, começando pelo Pix. O plano de integração e de validação segura do pagamento está documentado.",
      },
      {
        texto: "Correção de uma vulnerabilidade crítica de execução remota de código (Next.js atualizado)",
        feito: true,
      },
      {
        texto: "Limite de tentativas (rate limiting) no login e cadastro, contra ataques de força bruta",
        feito: true,
      },
    ],
  },
  {
    mes: "Mês 2",
    itens: [
      {
        texto: "Finalização do redesign visual nas páginas principais",
        feito: true,
        nota: "Direção Híbrida aplicada à landing, ao início, aos cursos e aulas, ao login, à compra, às ferramentas, aos materiais, ao perfil e à gestão, com menu lateral no computador e navegação inferior no celular. Falta apenas a conferência em aparelhos reais.",
      },
      {
        texto: "Integração do gateway de pagamento real",
        feito: true,
        nota: "Cobrança por Pix integrada ao Mercado Pago e testada no ambiente de testes, do pedido até a liberação do acesso ao curso. Os testes usaram credenciais de teste de uma conta do desenvolvedor: para operar de verdade será preciso configurar a conta do Mercado Pago da empresa. O primeiro teste do aviso automático de pagamento, com o endereço definitivo do site, fica para a validação ponta a ponta do Mês 3.",
      },
      {
        texto: "Início da validação de assinatura do webhook de pagamento",
        feito: true,
        nota: "Implementada, com consulta do pedido ao Mercado Pago antes de liberar o acesso, e coberta por testes automatizados. Ainda não foi testada contra o serviço real. Sem essa validação, confirmações de pagamento podem ser forjadas.",
      },
    ],
  },
  {
    mes: "Mês 3",
    itens: [
      {
        texto: "Segurança do pagamento validada e testada ponta a ponta",
        feito: false,
        nota: "Comprovado no ambiente de teste do Mercado Pago, com o aviso real entregue ao site: aviso sem assinatura válida é recusado; aviso verdadeiro é aceito e um pagamento aprovado libera o acesso sozinho; pedido ainda não pago não libera nada; pedido cancelado marca o pagamento como falho; e, se um aviso se perder, a conferência de pendentes recupera o pagamento. Falta observar o estado de pedido expirado: o ambiente de teste não expirou nenhum pedido em mais de 10 minutos de espera, então é preciso conferir de novo (o código já trata expirado como falho e tem teste automático). O teste também não cobre a conta de pagamento da empresa.",
      },
      {
        texto: "Catálogo de cursos migrado do arquivo estático para o banco de dados",
        feito: true,
        nota: "Cursos, aulas e questões vêm do banco. Uma validação automática compara o arquivo migrado com o banco, curso por curso (670 cursos, 6.025 questões, nada perdido). Cursos que eram fundidos por engano foram separados, títulos foram limpos e as questões repetidas ficaram escondidas (restam 2.804 visíveis).",
      },
      {
        texto: "Tutor de IA ativado e testado",
        feito: true,
        nota: "Testado com um provedor de IA real, em plano gratuito de teste, no site de teste: dúvida sobre a aula, explicação de questão, tutor de matemática, geração de exercícios e aula gerada na hora a partir de um PDF, todos funcionando, com o consumo registrado e a tela de uso conferida. O limite de perguntas por aluno foi comprovado: a pergunta seguinte é bloqueada com um aviso claro. A qualidade das respostas varia com o modelo: o gerador de exercícios errou o gabarito em alguns casos e o tutor chegou a inventar uma figura que não estava no texto; as instruções foram ajustadas depois dos testes, mas o resultado depende do modelo escolhido. Dependem do cliente: o provedor e o modelo finais e o limite por aluno, que definem o custo.",
      },
    ],
  },
  {
    mes: "Mês 4",
    itens: [
      { texto: "Testes gerais de estabilidade e segurança", feito: false },
      { texto: "Ajustes finais de usabilidade e revisão de conteúdo", feito: false },
      { texto: "Levantamento inicial de escopo do aplicativo mobile", feito: false },
    ],
  },
  {
    mes: "Mês 5",
    itens: [
      { texto: "Ajustes finais e correções pontuais em produção", feito: false },
      { texto: "Suporte à estabilização da plataforma", feito: false },
      { texto: "Relatório final de ciclo e alinhamento da próxima fase", feito: false },
    ],
  },
];
