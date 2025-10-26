// EJERCICIO: Contar cuántos números primos hay entre 1 y el número ingresado

let num = parseInt(prompt("Ingresa un rango:"));
let primos = 0;

for (let i = 2; i <= num; i++) {
    let esPrimo = true;

    for (let j = 2; j < i; j++) {
        if (i % j === 0) {
            esPrimo = false;
            break;
        }
    }

    if (esPrimo) {
        primos++;
    }
}

alert("Los números primos entre 1 y " + num + " son: " + primos);
