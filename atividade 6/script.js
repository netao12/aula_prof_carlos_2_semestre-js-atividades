const botao = document.getElementById("btnCalcular");

botao.addEventListener("click", calcularMediaEscolar);

function calcularMediaEscolar() {
    // 1. Captura dos valores dos inputs
    let n1 = parseFloat(document.getElementById("numero1").value);
    let n2 = parseFloat(document.getElementById("numero2").value);
    let n3 = parseFloat(document.getElementById("numero 3").value)
    let resultado = document.getElementById("resultado");

    // 2. Validação (Verifica se os campos estão vazios ou não são números)
    if (isNaN(n1) || isNaN(n2)) {
        resultado.innerHTML = "<p style='color: red;'>Por favor, insira as duas notas.</p>";
        return;
    }

    // 3. Cálculo da Média
    let media = (n1 + n2 + n3) / 3;
    
    // 4. Lógica de Aprovação (Condicional if/else)
    let status;
    let corStatus;

    if (media >= 7) {
        status = "Aprovado";
        corStatus = "green";
    } 
    if (media >= 5 && media <= 6.9){
        status = "Recuperação";
        corStatus = "yellow";
    } else {
        status = "Reprovado";
        corStatus = "red";
    }

    // 5. Exibição do Resultado
    resultado.innerHTML = `
        <p>Média Final: <strong>${media.toFixed(1)}</strong></p>
        <p>Status: <span style="color: ${corStatus}; font-weight: bold;">${status}</span></p>
    `;
}