let continuar = true;
let total = 0;
let presupuesto = parseFloat(prompt("Ingresa tu presupuesto total:"));

while (continuar) {
    let precio = parseFloat(prompt("Ingresa el precio del producto:"));

    if (precio > 0) {
        if (total + precio > presupuesto) {
            alert("Este producto supera tu presupuesto. No se agregará.");
            continuar = false;
            break;
        } else {
            total = total + precio;
        }
    } else {
        alert("Precio inválido. Intenta de nuevo.");
        continue;
    }

    let seguir = prompt("¿Deseas agregar otro producto? (s/n):");
    if (seguir == "n") {
        continuar = false;
    }
}

alert("Total parcial: S/ " + total);

if (total > 100) {
    alert("Tiene un descuento del 10%");
    total = total * 0.9;
} else if (total >= 50 && total <= 100) {
    alert("Gana un cupón de 5%");
    total = total * 0.95;
} else {
    alert("No aplica descuento");
}

alert("Total final a pagar: S/ " + total);
