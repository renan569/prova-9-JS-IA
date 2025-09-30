// Declaração do objeto aluno
const aluno = {
    nome: "Renan",
    idade: 20,
    notas: [8, 6, 7],

    // Método para calcular a média das notas
    calcularMedia: function() {
        const soma = this.notas.reduce((acc, nota) => acc + nota, 0);
        return soma / this.notas.length;
    }
};

// Desestruturação para acessar nome e idade
const { nome, idade } = aluno;

// Usando o spread operator para adicionar uma nova nota
aluno.notas = [...aluno.notas, 9];

// Função que verifica a situação do aluno
function verificarSituacao(media) {
    return media >= 7 ? "Aprovado ✅" : "Reprovado ❌";
}

// Loop para exibir todas as notas
console.log("Notas do aluno:");
for (let nota of aluno.notas) {
    console.log(nota);
}

// Calculando a média final
const mediaFinal = aluno.calcularMedia();
const situacao = verificarSituacao(mediaFinal);

// Exibindo os resultados
console.log("\n--- Resultado Final ---");
console.log(`Nome: ${nome}`);
console.log(`Idade: ${idade} anos`);
console.log("Todas as notas:", aluno.notas);
console.log(`Média Final: ${mediaFinal.toFixed(2)}`);
console.log(`Situação: ${situacao}`);
