// Ejercicio 7: Mensaje según la hora
// Declara una variable global llamada horaActual (puedes asignarle un valor
// fijo). Crea una función declarada llamada mostrarSaludo que imprima
// "Buenos días" si la hora es menor a 12, "Buenas tardes" si es menor a 18, o
// "Buenas noches" en cualquier otro caso.
let horaActual = 14; //- Variable global que representa la hora actual (en formato 24 horas).

function mostrarSaludo() {
    if (horaActual < 12) { //- Si la hora es menor a 12
        console.log("Buenos días");
    } else if (horaActual < 18) { //- Si la hora es menor a 18 pero mayor o igual a 12
        console.log("Buenas tardes");
    } else { //- Si la hora es 18 o mayor
        console.log("Buenas noches");
    }   
}
mostrarSaludo(); //- Llamamos a la función para que se ejecute.
// Ejemplo de uso
// Si horaActual es 10, debería imprimir "Buenos días"
// Si horaActual es 15, debería imprimir "Buenas tardes"
// Si horaActual es 20, debería imprimir "Buenas noches"