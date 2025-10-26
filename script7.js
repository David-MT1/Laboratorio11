/*Suma todos los números desde 1 hasta N,
pero omite los múltiplos de 5. Programa iterativo */
let num = parseInt(prompt("ingresa un numero"));
let resultado = "";
let suma = 1;
for (let i = 1; i<=num; i++){
    if(i%5==0){
        continue
    }else{
        suma = suma+i;
    }
    resultado += "Suma hasta " + i + " = " + suma + "\n";
}
alert(resultado)