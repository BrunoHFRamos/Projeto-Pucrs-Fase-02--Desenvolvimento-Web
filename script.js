// FUNÇÃO 1: FUNÇÕES TEMPORAIS
// Exibe a data e hora atualizadas no elemento #data-hora
// ===============================================

function exibirDataEHora() {
    const dataAtual = new Date();
    const opcoes = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit' 
    };
    const dataFormatada = dataAtual.toLocaleDateString('pt-BR', opcoes);
    
    // Procura o elemento no HTML com id="data-hora" (no rodapé)
    const elemento = document.getElementById('data-hora');
    if (elemento) {
        elemento.textContent = 'Hoje é: ' + dataFormatada;
    }
}

// Executa a função imediatamente e a cada minuto (para atualização)
exibirDataEHora(); 
setInterval(exibirDataEHora, 60000); 

// FUNÇÃO 2: VALIDAÇÃO DE FORMULÁRIO BOOTSTRAP 
// Adiciona comportamento de validação nativo do Bootstrap

(function () {
  'use strict'

  // Pega o formulário de agendamento
  const form = document.querySelector('.needs-validation');

  if (form) {
    form.addEventListener('submit', function (event) {
      // Previne o envio padrão do formulário
      event.preventDefault();
      event.stopPropagation();

      // Adiciona a classe para mostrar os feedbacks de validação do Bootstrap
      form.classList.add('was-validated');

      // Verifica se o formulário é válido
      if (form.checkValidity()) {
        // Se for válido, coleta os dados
        const PRECO_BANHO = 60.00;
        const PRECO_TOSA = 40.00;
        const PRECO_FRETE = 15.00;
        
        let totalServicos = 0;
        let valorFrete = 0;

        const formData = new FormData(form);
        const params = new URLSearchParams();

        // Coleta de serviços (checkboxes)
        const servicos = [];
        if (formData.get('servicoBanho')) {
          servicos.push('Banho');
          totalServicos += PRECO_BANHO;
        }
        if (formData.get('servicoTosa')) {
          servicos.push('Tosa');
          totalServicos += PRECO_TOSA;
        }

        // Verifica o método de entrega e adiciona o frete se necessário
        if (formData.get('metodo') === 'telebusca') {
          valorFrete = PRECO_FRETE;
        }

        // Adiciona os dados aos parâmetros da URL
        params.append('nomeCliente', formData.get('nomeCliente'));
        params.append('emailCliente', formData.get('emailCliente'));
        params.append('nomePet', formData.get('nomePet'));
        params.append('dataAgendamento', formData.get('dataAgendamento'));
        params.append('horaAgendamento', formData.get('horaAgendamento'));
        params.append('servicos', servicos.join(', ') || 'Nenhum');
        params.append('metodo', formData.get('metodo'));
        params.append('total', (totalServicos + valorFrete).toFixed(2));
        params.append('frete', valorFrete.toFixed(2));

        // Redireciona para a página de conclusão com os dados na URL
        window.location.href = `concluido.html?${params.toString()}`;
      }
    }, false);
  }
})();