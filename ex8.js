const menorNumero = (array) => {
    let menor = array[0];

    for (let i = 1; i < array.length; i++ ) {
         if (array[i] < menor){
            menor = array[i];
         }        
    }
    return menor; 
}

console.log(menorNumero([3,7,2,9,5, 100]))