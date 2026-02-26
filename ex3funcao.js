// Crie uma arrow function chamada maiorDeIdade.

// Ela deve Receber uma idade: Se idade >= 18 → retornar "Maior de idade"
// Caso contrário → retornar "Menor de idade"

const maiorDeIdade = (idade) => {
    if (idade >= 18) {
        return "Maior de Idade"
    }
    else {
        return "Menor de idade"
    }
}

console.log(maiorDeIdade(1))