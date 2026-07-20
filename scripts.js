// Cotação de moedas do dia
const USD = 4.87 
const EUR = 5.32
const GBP = 6.08

// Obtendo os elementos do formulário.
const amount = document.querySelector("#amount") 
const form = document.querySelector("form")
const currency = document.getElementById("currency")
const footer = document.querySelector("main footer")
const description = document.getElementById("description")
const result = document.getElementById("result")

// Manipulando o input amount para receber apenas numeros
amount.addEventListener("input", () => {
    const hasCharactersRegex = /\D+/g
    amount.value = amount.value.replace(hasCharactersRegex, "")
/*O replace vai pegar aqui essa expressão que a gente 
definiu(const hasCharactersRegex = /\D+/g), esse padrão.
E vai procurar dentro do nosso texto por esse padrão. 
E esse padrão faz o que? Verifica caracteres do tipo 
texto, ou seja, que não seja números. E aí vai substituir, por nada
por isso coloca "". */
})

// Captando o evento de submit (enviar) do formulário
form.addEventListener("submit", (event) => {
    event.preventDefault() // Para não ficar reload a tela.
    //console.log(currency.value)
    switch (currency.value){
        case "USD":
            convertCurrency(amount.value, USD, "US$")
            break
        case "EUR":
            convertCurrency(amount.value, EUR, "€")
            break
        case "GBP":
            convertCurrency(amount.value, GBP, "£")
            break
    }

})
/* Função para converter a moeda*/
function convertCurrency(amount, price, symbol) {
    try {
      /*console.log("amount recebido:", amount, typeof amount)
      console.log("price recebido:", price, typeof price)*/
              
      
      // Exibindo a cotação da moeda selecionada
      description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`
            
      // Calcula o total
      let total = amount * price

      // Verifica se o resultado não é um número
      if (isNaN(total)) {
        return alert("Por favor, digite o valor corretamente!")
      }
      // Formatar o valor total para exibir ele.   
      total = formatCurrencyBRL(total).replace("R$", "")
      
      
      // Exibir o resultado total
      result.textContent = `${total} Reais`
      
      // Aplica a classe que exibe o footer para mostrar o resultado  
      footer.classList.add("show-result")  
    } catch (error) {
      // Remove a classe do footer removendo ele da tela.
      footer.classList.remove("show-result")
      console.log (error)
      alert("Não foi possível converter. Tente novamente mais tarde.")
    }
}

// Formata a moeda em Real brasileiro
function formatCurrencyBRL(value) {
    // Converte para número para utlizar o ToLocalString para formatar no padrão BRL(R$ 00,00)
    return Number (value).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    })
}