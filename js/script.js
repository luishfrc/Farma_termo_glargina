
document.addEventListener("DOMContentLoaded", function () {

    const hoje = new Date();

    const dia = String(hoje.getDate()).padStart(2, "0");

    const meses = [
        "Janeiro",
        "Fevereiro",
        "Março",
        "Abril",
        "Maio",
        "Junho",
        "Julho",
        "Agosto",
        "Setembro",
        "Outubro",
        "Novembro",
        "Dezembro"
    ];

    const mes = meses[hoje.getMonth()];

    const ano = hoje.getFullYear();

    document.getElementById("dia-atual").textContent = dia;
    document.getElementById("mes-atual").textContent = mes;
    document.getElementById("ano-atual").textContent = ano;

});
