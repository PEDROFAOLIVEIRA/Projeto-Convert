// Selecionar elementos do DOM
const form = document.querySelector('form');
const amountInput = document.getElementById('amount');
const currencySelect = document.getElementById('currency');
const resultFooter = document.querySelector('footer');
const descriptionSpan = document.getElementById('description');
const resultH1 = document.getElementById('result');

// Taxas de câmbio (podem ser atualizadas via API)
let exchangeRates = {
  USD: 4.86,
  EUR: 5.34,
  GBP: 6.15
};

// Função para buscar taxas de câmbio em tempo real
async function fetchExchangeRates() {
  try {
    const response = await fetch('https://api.exchangerate-api.com/v4/latest/BRL');
    const data = await response.json();
    
    // Inverter para converter DE moedas estrangeiras PARA reais
    exchangeRates.USD = 1 / data.rates.USD;
    exchangeRates.EUR = 1 / data.rates.EUR;
    exchangeRates.GBP = 1 / data.rates.GBP;
  } catch (error) {
    console.warn('Erro ao buscar taxas de câmbio. Usando valores padrão.', error);
  }
}

// Carregar taxas ao iniciar
fetchExchangeRates();

// Função para converter moeda
function convertCurrency(event) {
  event.preventDefault();

  const amount = parseFloat(amountInput.value);
  const currency = currencySelect.value;

  // Validar entrada
  if (!amount || amount <= 0 || !currency) {
    resultFooter.classList.remove('show-result');
    return;
  }

  // Calcular conversão
  const convertedAmount = amount * exchangeRates[currency];
  const rate = exchangeRates[currency];

  // Formatar números para o padrão brasileiro
  const formattedAmount = convertedAmount.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  const formattedRate = rate.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  // Atualizar DOM
  descriptionSpan.textContent = `${currency} 1 = R$ ${formattedRate}`;
  resultH1.textContent = `${formattedAmount} Reais`;
  resultFooter.classList.add('show-result');
}

// Event listeners
form.addEventListener('submit', convertCurrency);

// Atualizar em tempo real conforme o usuário digita
amountInput.addEventListener('input', (event) => {
  if (amountInput.value && currencySelect.value) {
    // Criar um evento submit falso para reutilizar a lógica
    convertCurrency({ preventDefault: () => {} });
  }
});

currencySelect.addEventListener('change', (event) => {
  if (amountInput.value && currencySelect.value) {
    convertCurrency({ preventDefault: () => {} });
  }
});
