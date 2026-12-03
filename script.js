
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

function listarDespesas(despesas) {
    let lista = "";

    for (let i = 0; i < despesas.length; i++) {
        lista = lista + (i + 1) + " - " +
            despesas[i].descricao + ": R$ " +
            arredondar2(despesas[i].valor) + "\n";
    }

    return lista;
}

function solicitarNumero(mensagem, mensagemErro, minimo, maximo, inteiro, maiorQueMinimo) {
    let entrada = prompt(mensagem);

    while (entrada !== null) {
        let numero = Number(entrada);

        if (entrada !== "" && !isNaN(numero) &&
            (maiorQueMinimo ? numero > minimo : numero >= minimo) &&
            numero <= maximo &&
            (!inteiro || numero % 1 === 0)) {
            return numero;
        }

        alert(mensagemErro);
        entrada = prompt("Digite novamente:");
    }

    return null;
}

function executarOpcao(opcao) {

    switch (opcao) {

        case 1: {
            let preco = solicitarNumero(
                "Informe o preço original do produto:",
                "Preço inválido! Informe um valor maior que zero.",
                0, Infinity, false, true
            );

            if (preco === null) return;

            let percentual = solicitarNumero(
                "Informe o percentual de desconto:",
                "Desconto inválido! Informe um valor entre 0 e 100.",
                0, 100, false, false
            );

            if (percentual === null) return;

            let precoFinal = calcularDesconto(preco, percentual);
            let valorDesconto = arredondar2(preco - precoFinal);

            alert(
                "Preço original: R$ " + arredondar2(preco) +
                "\nDesconto: " + percentual + "%" +
                "\nValor economizado: R$ " + valorDesconto +
                "\nPreço final: R$ " + precoFinal
            );

            break;
        }

        case 2: {
            let valorTotal = solicitarNumero(
                "Informe o valor total da compra:",
                "Valor inválido! Informe um valor maior que zero.",
                0, Infinity, false, true
            );

            if (valorTotal === null) return;

            let quantidadeParcelas = solicitarNumero(
                "Informe a quantidade de parcelas:",
                "Quantidade inválida! Informe um número inteiro maior que zero.",
                0, Infinity, true, true
            );

            if (quantidadeParcelas === null) return;

            let valorParcela = calcularParcela(valorTotal, quantidadeParcelas);

            alert(
                "Valor total: R$ " + arredondar2(valorTotal) +
                "\nQuantidade de parcelas: " + quantidadeParcelas +
                "\nValor de cada parcela: R$ " + valorParcela
            );

            break;
        }

        case 3: {
            let valorInicial = solicitarNumero(
                "Informe o valor inicial:",
                "Valor inválido! Informe zero ou um valor positivo.",
                0, Infinity, false, false
            );

            if (valorInicial === null) return;

            let aporteMensal = solicitarNumero(
                "Informe o aporte mensal:",
                "Aporte inválido! Informe zero ou um valor positivo.",
                0, Infinity, false, false
            );

            if (aporteMensal === null) return;

            let taxaMensal = solicitarNumero(
                "Informe a taxa mensal (%):",
                "Taxa inválida! Informe zero ou um valor positivo.",
                0, Infinity, false, false
            );

            if (taxaMensal === null) return;

            let meses = solicitarNumero(
                "Informe o período em meses:",
                "Período inválido! Informe um número inteiro maior que zero.",
                0, Infinity, true, true
            );

            if (meses === null) return;

            let saldoFinal = calcularInvestimento(
                valorInicial,
                aporteMensal,
                taxaMensal,
                meses
            );

            let totalInvestido = arredondar2(valorInicial + aporteMensal * meses);
            let rendimento = arredondar2(saldoFinal - totalInvestido);

            alert(
                "Saldo final: R$ " + saldoFinal +
                "\nTotal investido: R$ " + totalInvestido +
                "\nRendimento: R$ " + rendimento
            );

            break;
        }

        case 4: {
            let despesas = [];
            let continuar;

            do {
                let descricao = prompt("Informe a descrição da despesa:");

                if (descricao === null) return;

                while (descricao === "") {
                    alert("A descrição não pode ficar vazia.");
                    descricao = prompt("Informe a descrição da despesa:");

                    if (descricao === null) return;
                }

                let valor = solicitarNumero(
                    "Informe o valor da despesa:",
                    "Valor inválido! Informe um valor maior que zero.",
                    0, Infinity, false, true
                );

                if (valor === null) return;

                let despesa = {
                    descricao: descricao,
                    valor: arredondar2(valor)
                };

                despesas.push(despesa);

                continuar = prompt(
                    "Deseja informar outra despesa? Digite s para sim ou n para não."
                );

                while (continuar !== null &&
                    continuar !== "s" && continuar !== "n") {

                    alert("Resposta inválida! Digite s ou n.");

                    continuar = prompt(
                        "Deseja informar outra despesa? Digite s para sim ou n para não."
                    );
                }

                if (continuar === null) return;

            } while (continuar === "s");

            let totalDespesas = calcularTotalDespesas(despesas);

            let quantidadePessoas = solicitarNumero(
                "Informe a quantidade de pessoas que participarão da divisão:",
                "Quantidade inválida! Informe um número inteiro maior que zero.",
                0, Infinity, true, true
            );

            if (quantidadePessoas === null) return;

            let valorPessoa = calcularValorPorPessoa(
                totalDespesas,
                quantidadePessoas
            );

            alert(
                "DETALHAMENTO DAS DESPESAS\n\n" +
                listarDespesas(despesas) +
                "\nTotal das despesas: R$ " + totalDespesas +
                "\nQuantidade de pessoas: " + quantidadePessoas +
                "\nValor por pessoa: R$ " + valorPessoa
            );

            break;
        }

        default:
            alert("Opção inválida!");
    }
}
