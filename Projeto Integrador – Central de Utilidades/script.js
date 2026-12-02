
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

let opcao;

while (opcao !== 5) {

    opcao = Number(prompt(
        "CENTRAL DE UTILIDADES\n\n" +
        "1 - Calculadora de descontos\n" +
        "2 - Calculadora de parcelas\n" +
        "3 - Simulador de investimentos\n" +
        "4 - Divisor de despesas\n" +
        "5 - Sair"
    ));

    switch (opcao) {

        case 1: {
            let preco = Number(prompt("Informe o preço original do produto:"));

            while (!(preco > 0)) {
                alert("Preço inválido!");
                preco = Number(prompt("Digite novamente o preço:"));
            }

            let percentual = Number(prompt("Informe o percentual de desconto:"));

            while (!(percentual >= 0 && percentual <= 100)) {
                alert("Desconto inválido!");
                percentual = Number(prompt("Digite novamente o desconto:"));
            }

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
            let valorTotal = Number(prompt("Informe o valor total da compra:"));

            while (!(valorTotal > 0)) {
                alert("Valor inválido!");
                valorTotal = Number(prompt("Digite novamente o valor:"));
            }

            let quantidadeParcelas = Number(prompt("Informe a quantidade de parcelas:"));

            while (!(quantidadeParcelas > 0) || quantidadeParcelas % 1 !== 0) {
                alert("Quantidade inválida!");
                quantidadeParcelas = Number(prompt("Digite novamente a quantidade:"));
            }

            let valorParcela = calcularParcela(valorTotal, quantidadeParcelas);

            alert(
                "Valor total: R$ " + arredondar2(valorTotal) +
                "\nQuantidade de parcelas: " + quantidadeParcelas +
                "\nValor de cada parcela: R$ " + valorParcela
            );

            break;
        }

        case 3: {
            let valorInicial = Number(prompt("Informe o valor inicial:"));

            while (!(valorInicial >= 0)) {
                alert("Valor inválido!");
                valorInicial = Number(prompt("Digite novamente o valor inicial:"));
            }

            let aporteMensal = Number(prompt("Informe o aporte mensal:"));

            while (!(aporteMensal >= 0)) {
                alert("Aporte inválido!");
                aporteMensal = Number(prompt("Digite novamente o aporte:"));
            }

            let taxaMensal = Number(prompt("Informe a taxa mensal (%):"));

            while (!(taxaMensal >= 0)) {
                alert("Taxa inválida!");
                taxaMensal = Number(prompt("Digite novamente a taxa:"));
            }

            let meses = Number(prompt("Informe o período em meses:"));

            while (!(meses > 0) || meses % 1 !== 0) {
                alert("Período inválido!");
                meses = Number(prompt("Digite novamente o período:"));
            }

            let saldoFinal = calcularInvestimento(
                valorInicial,
                aporteMensal,
                taxaMensal,
                meses
            );

            let totalInvestido = arredondar2(valorInicial + aporteMensal * meses);
            let rendimento = arredondar2(saldoFinal - totalInvestido);

            alert(
                "Saldo final: R$ " + arredondar2(saldoFinal) +
                "\nTotal investido: R$ " + totalInvestido +
                "\nRendimento: R$ " + rendimento
            );

            break;
        }

        case 4: {
            let totalDespesas = 0;
            let despesa;

            do {
                despesa = Number(prompt("Informe o valor da despesa (0 para encerrar):"));

                while (!(despesa >= 0)) {
                    alert("Valor inválido!");
                    despesa = Number(prompt("Digite novamente a despesa:"));
                }

                totalDespesas = totalDespesas + despesa;

            } while (despesa !== 0);

            totalDespesas = arredondar2(totalDespesas);

            let quantidadePessoas = Number(prompt("Informe a quantidade de pessoas:"));

            while (!(quantidadePessoas > 0) || quantidadePessoas % 1 !== 0) {
                alert("Quantidade inválida!");
                quantidadePessoas = Number(prompt("Digite novamente a quantidade:"));
            }

            let valorPessoa = arredondar2(totalDespesas / quantidadePessoas);

            alert(
                "Total das despesas: R$ " + totalDespesas +
                "\nQuantidade de pessoas: " + quantidadePessoas +
                "\nValor por pessoa: R$ " + valorPessoa
            );

            break;
        }

        case 5:
            alert("Obrigado por utilizar a Central de Utilidades!");
            break;

        default:
            alert("Opção inválida! Escolha uma opção de 1 a 5.");
    }
}
