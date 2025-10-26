let retiro = parseInt(prompt("Ingresa el monto a retirar:"));
let resultado = "";
let monto100 = 0, monto50 = 0, monto20 = 0, monto10 = 0;

    while (retiro > 0) {
        if (retiro >= 100) {
            monto100++;
            retiro -= 100;
        } else if (retiro >= 50) {
            monto50++;
            retiro -= 50;
        } else if (retiro >= 20) {
            monto20++;
            retiro -= 20;
        } else if (retiro >= 10) {
            monto10++;
            retiro -= 10;
        }
    }

    resultado += "Billetes de 100: " + monto100 + "\n";
    resultado += "Billetes de 50: " + monto50 + "\n";
    resultado += "Billetes de 20: " + monto20 + "\n";
    resultado += "Billetes de 10: " + monto10;

    alert(resultado);
