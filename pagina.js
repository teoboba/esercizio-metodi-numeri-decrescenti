let arrayCasuale = [3, 7, -2, 5, 8, 1, 2, 5, 6, -4, 12,]

function Ordine (arr){
 
    return arr.sort((a,b) => b - a);  // a - b per l'ordine crescente.
}

let risultato = Ordine(arrayCasuale)
console.log(risultato);

