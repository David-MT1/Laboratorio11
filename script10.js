let continuar = true;
let notas = [];

while (continuar) {
  let cantidadNotas = parseInt(prompt("Ingresa la cantidad de notas que ingresarás:"));
  notas = [];

  for (let i = 0; i < cantidadNotas; i++) {
    let nota = parseFloat(prompt(`Ingresa la nota ${i + 1}:`));
    notas.push(nota);
  }

  let opcion = parseInt(prompt("¿Qué deseas hacer?\n"+"1 Promedio\n"+"2 Valor máximo\n"+"3 Valor mínimo\n"+"4 Cantidad de pares e impares\n"+"5 Cuántos están por encima del promedio\n"+"6 Contar números pares e impares en un rango\n"+"7 Generar una tabla de multiplicar\n"+"8 Salir"
  ));

  switch (opcion) {
    case 1: {
      let suma = 0;
      for (let i = 0; i < notas.length; i++) {
        suma += notas[i];
      }
      let promedio = suma / notas.length;
      alert("El promedio es: " + promedio);
      break;
    }

    case 2: { 
      let max = notas[0];
      for (let i = 1; i < notas.length; i++) {
        if (notas[i] > max) {
          max = notas[i];
        }
      }
      alert("El valor máximo es: " + max);
      break;
    }

    case 3: {
      let min = notas[0];
      for (let i = 1; i < notas.length; i++) {
        if (notas[i] < min) {
          min = notas[i];
        }
      }
      alert("El valor mínimo es: " + min);
      break;
    }

    case 4: { 
      let pares = 0;
      let impares = 0;
      for (let i = 0; i < notas.length; i++) {
        if (notas[i] % 2 === 0) pares++;
        else impares++;
      }
      alert(`Pares: ${pares} | Impares: ${impares}`);
      break;
    }

    case 5: { 
      let suma = 0;
      for (let i = 0; i < notas.length; i++) {
        suma += notas[i];
      }
      let promedio = suma / notas.length;

      let encima = 0;
      for (let i = 0; i < notas.length; i++) {
        if (notas[i] > promedio) encima++;
      }
      alert(`Hay ${encima} notas por encima del promedio`);
      break;
    }

    case 6: { 
      let inicio = parseInt(prompt("Ingresa el inicio del rango:"));
      let fin = parseInt(prompt("Ingresa el final del rango:"));
      let pares = 0;
      let impares = 0;

      for (let i = inicio; i <= fin; i++) {
        if (i % 2 === 0) pares++;
        else impares++;
      }
      alert(`Entre ${inicio} y ${fin} hay ${pares} pares y ${impares} impares`);
      break;
    }

    case 7: {
      let numero = parseInt(prompt("Ingresa el número para la tabla:"));
      let tabla = "";
      for (let i = 1; i <= 10; i++) {
        tabla += `${numero} x ${i} = ${numero * i}\n`;
      }
      alert(tabla);
      break;
    }

    case 8: {
      continuar = false;
      alert("Saliendo del programa...");
      break;
    }

    default:
      alert("Opción no válida");
  }
}
