/*EJERCICIO 3
Contador de números pares e impares.
Pide 10 números y muestra cuántos
fueron pares y cuántos impares
*/
let pares = 0;
let impares = 0;
for(let i = 0; i < 10; i++){
    let num = parseInt(prompt("ingresa un numero"));
    if(num%2==1){
        impares++;
    }else{
        pares++;
    }

}
alert("los pares son "+pares+"\nlos impares son "+impares);