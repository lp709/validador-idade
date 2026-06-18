function validator() {
    const dataNascimentoInput = document.getElementById('anoNascimento');
    const resultDiv = document.querySelector('.resultDiv');

    const anoNascimento = parseInt(dataNascimentoInput.value);
    const anoAtual = new Date().getFullYear();

    if (isNaN(anoNascimento) || anoNascimento < 1900 || anoNascimento > anoAtual) {
        resultDiv.innerHTML = 'Introduza um ano Valido'
        resultDiv.style.color = "#ff4d4d";
        return
    }


    const idade = anoAtual - anoNascimento;

    if (idade >= 18) {
        resultDiv.innerHTML = `✔ Parabés você é maior de idade`
        resultDiv.style.color = `green`;
    } else {
        resultDiv.innerHTML = `❌ Desculpe, você é menor de idade`
        resultDiv.style.color = `red`
    }
}

const inputAno = document.getElementById('anoNascimento');

inputAno.addEventListener('input', function () {
    if (inputAno.value === "") {
        const resultDiv = document.querySelector('.resultDiv');
        resultDiv.innerHTML = ``;
    }
});
