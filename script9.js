/* EJERCICIO 9
Verificación de número Armstrong. Programa iterativo
Un número de n dígitos es Armstrong si la suma de sus dígitos elevados a n da el mismo número
Ejemplo: 153 → 1³ + 5³ + 3³ = 153
 */
let num = parseInt(prompt("Ingresa un número:"));
let temp = num;
let digitos = num.toString().length;
let suma = 0;

for (let i = 0; i < digitos; i++) {
    let digito = temp % 10;
    suma += digito ** digitos;
    temp = Math.floor(temp / 10);
}

if (suma === num) {
    alert(num + " es un número Armstrong.");
} else {
    alert(num + " no es un número Armstrong.");
}
