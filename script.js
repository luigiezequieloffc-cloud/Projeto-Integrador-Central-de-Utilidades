function arredondar2(valor) {
    let valorCentavos = valor * 100;
    let resto = valorCentavos % 1;

    if (resto >= 0.5) {
        valorCentavos = valorCentavos + (1 - resto);
    } else {
        valorCentavos = valorCentavos - resto;
    }

    return valorCentavos / 100;
}

function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function calcularDesconto(preco, percentual) {
    let valorDesconto = preco * percentual / 100;
    let precoFinal = preco - valorDesconto;

    return arredondar2(precoFinal);
}

function calcularParcela(valorTotal, quantidadeParcelas) {
    let valorParcela = valorTotal / quantidadeParcelas;

    return arredondar2(valorParcela);
}

function calcularInvestimento(valorInicial, aporteMensal, taxaMensal, meses) {
    let saldo = valorInicial;

    for (let i = 1; i <= meses; i++) {
        saldo = saldo + saldo * taxaMensal / 100;
        saldo = arredondar2(saldo);

        saldo = saldo + aporteMensal;
        saldo = arredondar2(saldo);
    }

    return saldo;
}

function calcularTotalDespesas(despesas) {
    let total = 0;

    for (let i = 0; i < despesas.length; i++) {
        total = total + despesas[i].valor;
    }

    return arredondar2(total);
}

function calcularValorPorPessoa(total, quantidadePessoas) {
    return arredondar2(total / quantidadePessoas);
}

const btnAbrirDesconto = document.querySelector("#btn-abrir-desconto");
const painelDesconto = document.querySelector("#painel-desconto");

const btnAbrirParcelas = document.querySelector("#btn-abrir-parcelas");
const painelParcelas = document.querySelector("#painel-parcelas");

const btnAbrirInvestimentos = document.querySelector("#btn-abrir-investimentos");
const painelInvestimentos = document.querySelector("#painel-investimentos");

const btnAbrirDespesas = document.querySelector("#btn-abrir-despesas");
const painelDespesas = document.querySelector("#painel-despesas");

function fecharTodosOsPaineis() {
    painelDesconto.style.display = "none";
    btnAbrirDesconto.textContent = "Abrir calculadora";

    painelParcelas.style.display = "none";
    btnAbrirParcelas.textContent = "Abrir calculadora";

    painelInvestimentos.style.display = "none";
    btnAbrirInvestimentos.textContent = "Abrir simulador";

    painelDespesas.style.display = "none";
    btnAbrirDespesas.textContent = "Abrir divisor";
}

function alternarPainel(botao, painel, textoAbrir, textoFechar) {
    if (painel.style.display === "block") {
        painel.style.display = "none";
        botao.textContent = textoAbrir;
    } else {
        fecharTodosOsPaineis();
        painel.style.display = "block";
        botao.textContent = textoFechar;
    }
}

btnAbrirDesconto.addEventListener("click", function () {
    alternarPainel(btnAbrirDesconto, painelDesconto, "Abrir calculadora", "Fechar calculadora");
});

btnAbrirParcelas.addEventListener("click", function () {
    alternarPainel(btnAbrirParcelas, painelParcelas, "Abrir calculadora", "Fechar calculadora");
});

btnAbrirInvestimentos.addEventListener("click", function () {
    alternarPainel(btnAbrirInvestimentos, painelInvestimentos, "Abrir simulador", "Fechar simulador");
});

btnAbrirDespesas.addEventListener("click", function () {
    alternarPainel(btnAbrirDespesas, painelDespesas, "Abrir divisor", "Fechar divisor");
});

const formDesconto = document.querySelector("#form-desconto");
const inputPrecoOriginal = document.querySelector("#preco-original");
const inputPercentualDesconto = document.querySelector("#percentual-desconto");
const resultadoDesconto = document.querySelector("#resultado-desconto");

formDesconto.addEventListener("submit", function (event) {
    event.preventDefault();

    const preco = Number(inputPrecoOriginal.value);
    const percentual = Number(inputPercentualDesconto.value);

    resultadoDesconto.style.display = "block";

    if (inputPrecoOriginal.value.trim() === "" || isNaN(preco) || preco <= 0) {
        resultadoDesconto.textContent = "Preço inválido! Informe um valor maior que zero.";
        resultadoDesconto.style.color = "#ff6b6b";
        return;
    }

    if (inputPercentualDesconto.value.trim() === "" || isNaN(percentual) || percentual < 0 || percentual > 100) {
        resultadoDesconto.textContent = "Desconto inválido! Informe um valor entre 0 e 100.";
        resultadoDesconto.style.color = "#ff6b6b";
        return;
    }

    const precoFinal = calcularDesconto(preco, percentual);
    const valorEconomizado = arredondar2(preco - precoFinal);

    resultadoDesconto.style.color = "#f1f5f9";
    resultadoDesconto.innerHTML =
        "<p>Preço original: " + formatarMoeda(preco) + "</p>" +
        "<p>Desconto (" + percentual + "%): " + formatarMoeda(valorEconomizado) + "</p>" +
        "<p><strong>Preço final: " + formatarMoeda(precoFinal) + "</strong></p>";
});

const formParcelas = document.querySelector("#form-parcelas");
const inputValorTotalCompra = document.querySelector("#valor-total-compra");
const inputQuantidadeParcelas = document.querySelector("#quantidade-parcelas");
const resultadoParcelas = document.querySelector("#resultado-parcelas");

formParcelas.addEventListener("submit", function (event) {
    event.preventDefault();

    const valorTotal = Number(inputValorTotalCompra.value);
    const quantidadeParcelas = Number(inputQuantidadeParcelas.value);

    resultadoParcelas.style.display = "block";

    if (inputValorTotalCompra.value.trim() === "" || isNaN(valorTotal) || valorTotal <= 0) {
        resultadoParcelas.textContent = "Valor inválido! Informe um valor maior que zero.";
        resultadoParcelas.style.color = "#ff6b6b";
        return;
    }

    if (inputQuantidadeParcelas.value.trim() === "" || isNaN(quantidadeParcelas) || quantidadeParcelas <= 0 || quantidadeParcelas % 1 !== 0) {
        resultadoParcelas.textContent = "Quantidade inválida! Informe um número inteiro maior que zero.";
        resultadoParcelas.style.color = "#ff6b6b";
        return;
    }

    const valorParcela = calcularParcela(valorTotal, quantidadeParcelas);

    resultadoParcelas.style.color = "#f1f5f9";
    resultadoParcelas.innerHTML =
        "<p>Valor total: " + formatarMoeda(valorTotal) + "</p>" +
        "<p>Quantidade de parcelas: " + quantidadeParcelas + "</p>" +
        "<p><strong>Valor de cada parcela: " + formatarMoeda(valorParcela) + "</strong></p>";
});

const formInvestimentos = document.querySelector("#form-investimentos");
const inputValorInicial = document.querySelector("#valor-inicial");
const inputAporteMensal = document.querySelector("#aporte-mensal");
const inputTaxaMensal = document.querySelector("#taxa-mensal");
const inputPeriodoMeses = document.querySelector("#periodo-meses");
const resultadoInvestimentos = document.querySelector("#resultado-investimentos");

formInvestimentos.addEventListener("submit", function (event) {
    event.preventDefault();

    const valorInicial = Number(inputValorInicial.value);
    const aporteMensal = Number(inputAporteMensal.value);
    const taxaMensal = Number(inputTaxaMensal.value);
    const meses = Number(inputPeriodoMeses.value);

    resultadoInvestimentos.style.display = "block";

    if (inputValorInicial.value.trim() === "" || isNaN(valorInicial) || valorInicial < 0) {
        resultadoInvestimentos.textContent = "Valor inválido! Informe zero ou um valor positivo.";
        resultadoInvestimentos.style.color = "#ff6b6b";
        return;
    }

    if (inputAporteMensal.value.trim() === "" || isNaN(aporteMensal) || aporteMensal < 0) {
        resultadoInvestimentos.textContent = "Aporte inválido! Informe zero ou um valor positivo.";
        resultadoInvestimentos.style.color = "#ff6b6b";
        return;
    }

    if (inputTaxaMensal.value.trim() === "" || isNaN(taxaMensal) || taxaMensal < 0) {
        resultadoInvestimentos.textContent = "Taxa inválida! Informe zero ou um valor positivo.";
        resultadoInvestimentos.style.color = "#ff6b6b";
        return;
    }

    if (inputPeriodoMeses.value.trim() === "" || isNaN(meses) || meses <= 0 || meses % 1 !== 0) {
        resultadoInvestimentos.textContent = "Período inválido! Informe um número inteiro maior que zero.";
        resultadoInvestimentos.style.color = "#ff6b6b";
        return;
    }

    const saldoFinal = calcularInvestimento(valorInicial, aporteMensal, taxaMensal, meses);
    const totalInvestido = arredondar2(valorInicial + aporteMensal * meses);
    const rendimento = arredondar2(saldoFinal - totalInvestido);

    resultadoInvestimentos.style.color = "#f1f5f9";
    resultadoInvestimentos.innerHTML =
        "<p><strong>Saldo final: " + formatarMoeda(saldoFinal) + "</strong></p>" +
        "<p>Total investido: " + formatarMoeda(totalInvestido) + "</p>" +
        "<p>Rendimento obtido: " + formatarMoeda(rendimento) + "</p>";
});

let despesas = [];

const formAdicionarDespesa = document.querySelector("#form-adicionar-despesa");
const inputDescricaoDespesa = document.querySelector("#descricao-despesa");
const inputValorDespesa = document.querySelector("#valor-despesa");
const mensagemDespesa = document.querySelector("#mensagem-despesa");
const listaDespesasElemento = document.querySelector("#lista-despesas");
const inputQuantidadePessoas = document.querySelector("#quantidade-pessoas");
const resultadoDespesas = document.querySelector("#resultado-despesas");

function removerDespesa(indiceRemover) {
    let novasDespesas = [];

    for (let i = 0; i < despesas.length; i++) {
        if (i !== indiceRemover) {
            novasDespesas.push(despesas[i]);
        }
    }

    despesas = novasDespesas;
    atualizarDivisorDespesas();
}

function atualizarDivisorDespesas() {
    listaDespesasElemento.innerHTML = "";

    if (despesas.length === 0) {
        listaDespesasElemento.innerHTML = "<li>Nenhuma despesa cadastrada.</li>";
        resultadoDespesas.style.display = "none";
        resultadoDespesas.innerHTML = "";
        return;
    }

    for (let i = 0; i < despesas.length; i++) {
        const item = document.createElement("li");
        item.textContent = despesas[i].descricao + ": " + formatarMoeda(despesas[i].valor) + " ";

        const botaoRemover = document.createElement("button");
        botaoRemover.type = "button";
        botaoRemover.textContent = "Remover";
        botaoRemover.className = "btn-remover";
        botaoRemover.addEventListener("click", function () {
            removerDespesa(i);
        });

        item.appendChild(botaoRemover);
        listaDespesasElemento.appendChild(item);
    }

    const total = calcularTotalDespesas(despesas);
    const pessoas = Number(inputQuantidadePessoas.value);

    resultadoDespesas.style.display = "block";

    if (inputQuantidadePessoas.value.trim() === "" || isNaN(pessoas) || pessoas <= 0 || pessoas % 1 !== 0) {
        resultadoDespesas.textContent = "Quantidade inválida! Informe um número inteiro maior que zero.";
        resultadoDespesas.style.color = "#ff6b6b";
        return;
    }

    const valorPorPessoa = calcularValorPorPessoa(total, pessoas);

    resultadoDespesas.style.color = "#f1f5f9";
    resultadoDespesas.innerHTML =
        "<p>Total das despesas: " + formatarMoeda(total) + "</p>" +
        "<p>Quantidade de pessoas: " + pessoas + "</p>" +
        "<p><strong>Valor por pessoa: " + formatarMoeda(valorPorPessoa) + "</strong></p>";
}

formAdicionarDespesa.addEventListener("submit", function (event) {
    event.preventDefault();

    const descricao = inputDescricaoDespesa.value.trim();
    const valor = Number(inputValorDespesa.value);

    if (descricao === "") {
        mensagemDespesa.textContent = "A descrição não pode ficar vazia.";
        mensagemDespesa.style.color = "#ff6b6b";
        return;
    }

    if (inputValorDespesa.value.trim() === "" || isNaN(valor) || valor <= 0) {
        mensagemDespesa.textContent = "Valor inválido! Informe um valor maior que zero.";
        mensagemDespesa.style.color = "#ff6b6b";
        return;
    }

    mensagemDespesa.textContent = "";

    const despesa = {
        descricao: descricao,
        valor: arredondar2(valor)
    };

    despesas.push(despesa);
    formAdicionarDespesa.reset();
    atualizarDivisorDespesas();
});

inputQuantidadePessoas.addEventListener("input", function () {
    atualizarDivisorDespesas();
});

atualizarDivisorDespesas();