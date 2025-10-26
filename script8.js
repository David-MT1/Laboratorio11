/*EJERCICIO 8
Crea un menú con opciones:
Calcular área del círculo
Calcular área del rectángulo
Salir
El programa debe repetir hasta que el usuario elija salir. */

let area = 0;
const PI = 3.1416;
let continuar = true;
    while(continuar == true){
    alert("que desea hacer:\nCalcular volumen del rectangulo(1)\ncalcular volumen del circulo(2).");
    let opcion = parseInt(prompt("ingresa la aternativa"));
        if(opcion==2){
            let radio = parseInt(prompt("ingresa el radio de tu ciruclo:"));
            alert("el area del circulo es: "+(area = PI*radio**2));
        }else if(opcion==1){
            let base = parseInt(prompt("ingresa la base de tu rectangulo"));
            let altura = parseInt(prompt("ingresa la altura de tu rectangulo"));
            alert("el area es: "+(area = base*altura));
        }else{
            alert("alternativa equivocada");
        }
        let seguir = prompt("desea continuar (s/n)");
        if(seguir=="s"){
            continuar = true;
        }else if (seguir=="n"){
            continuar = false; 
            break;           
        }
    }
