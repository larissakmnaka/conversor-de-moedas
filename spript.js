// Cotação de moedas do dia
const USD = 5.59
const EUR = 6.57
const GBP = 7.52
const JPY = 0.036

// Obtém os elementos do formulário
const form = document.querySelector("form")
const amount = document.getElementById("amount")
const currency = document.getElementById("currency")
const footer = document.querySelector("main footer")
const description = document.getElementById("description")
const result = document.getElementById("result")

// Manipula o input amount para receber somente números
amount.addEventListener("input", () => {
    const hasCharactersRegex = /\D+/g
    amount.value = amount.value.replace(hasCharactersRegex, "")
})

// Capta o evento de submit do formulário
form.onsubmit = (event) => {
    event.preventDefault()

    // console.log(currency.value) // Retorna o identificador da moeda selecionado

    switch (currency.value) {
        case "USD":
            convertCurrency(amount.value, USD, "US$")
            break
        case "EUR":
            convertCurrency(amount.value, EUR, "€")
            break
        case "GBP":
            convertCurrency(amount.value, GBP, "£")
            break
        case "JPY":
            convertCurrency(amount.value, JPY, "¥")
            break
    }
}

// Função para converter a moeda
function convertCurrency(amount, price, symbol){
    // console.log(amount, price, symbol)
    try {
        // Exibe a cotação da moeda selecionada
        description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`

        // Calcula o total
        let total = amount * price

        // Verifica se o resultado não é um número
        if (isNaN(total)) {
            return alert("Digite o valor corretamente para converter.")
        }
    
        // Formata o valor total
        total = formatCurrencyBRL(total).replace("R$", "")

        // Exibe o resultado total
        result.textContent = `${total} Reais`

        // Aplica a classe que exibe o footer para mostrar o resultado
        footer.classList.add("show-result")
    }   catch (error) {
        // Remove a classe do footer removendo ele da tela
        footer.classList.remove("show-result")
        
        console.log(error)
        alert("Não foi possível converter. Tente novamente mais tarde.")
    }
}

// Função para formatar a moeda em real brasileiro
function formatCurrencyBRL(value) {
    // Converte "value" de "any" para número para utilizar o toLocaleString para formatar no padrão BRL (R$00,00)
    return Number(value).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    })
}