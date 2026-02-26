// Crie uma arrow function chamada saudacao.

// Ela deve: Receber um nome Se nenhum nome for passado, retornar "Olá, visitante"
// Se for passado, retornar "Olá, NOME"

const saudacao = (nome) => {
    if (nome === ""){
        return "Olá Visitante!!";
    } else {
        return `Olá ${nome}!`;
    }

}

console.log(saudacao("João"))

console.log(saudacao("Silke"))