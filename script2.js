/*EJERCICIO 2: Solicita edad y muestra:
“Niño” si < 12
“Adolescente” si entre 12 y 17
“Adulto” si entre 18 y 59
“Adulto mayor” si ≥ 60
*/
let edad = parseInt(prompt("ingresa una edad"));
if (edad<12){
    alert("niño");
} else if(edad<17){
    alert("adolecente");
} else if (edad<59){
    alert("adulto");
} else if (edad>=60){
    alert("adulto mayor");
}