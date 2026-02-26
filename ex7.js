// Crie uma função chamada maiorNumero que receba um array de números e retorne o maior número.

const maiorNumero = (array) => {
    let maior = array[0];


    for (let i = 1; i < array.length; i++) {
        if (array[i] > maior){
            maior = array[i];
        }
    }

    return maior;
}
console.log(maiorNumero([3,7,2,9,5, 100 ]));
