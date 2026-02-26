//Segundo maior numero

const segundoMaiorNumero = (array) => {
    let maior = array[0];
    let segundoMaior = array[1]

    for (let a = 1; a < array.length; a++) {
        if(array[a] > maior){
            for (let i = array[a]; i => array.length; i++) {
                let segundoMaior = array[i];
                
            }

        }
        
    }
return segundoMaior

}

console.log(segundoMaiorNumero([3,7,2,9,5]))