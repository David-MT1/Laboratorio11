// EJERCICIO 1: Calcular el promedio de 5 notas ingresadas entre 0 y 20
let suma = 0;
for (let i = 0; i < 5; i++) {
    let nota = parseFloat(prompt("Ingresa una nota (0 - 20):"));

    if (nota >= 0 && nota <= 20) {
        suma = suma + nota;
    } else {
        alert("Nota inválida. Se detuvo el programa.");
        break;
    }
}
let promedio = suma / 5;
alert("El promedio es: " + promedio);
