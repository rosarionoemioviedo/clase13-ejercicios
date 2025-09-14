// Ejercicio 2: Número mayor (función expresada)
// Crea una función expresada llamada encontrarMayor que reciba dos
// números como parámetros y devuelva el número mayor.
const encontrarMayor = function(num1, num2) { //Usamos const y function sin nombre → eso es una función expresada.
    if (num1 > num2) { //Comparamos con if cuál número es mayor
        return num1;   //- return devuelve el número más grande.

    } else {
        return num2;
    }
};

// Ejemplo de uso
console.log(encontrarMayor(10, 5)); // Debería imprimir 10
console.log(encontrarMayor(3, 8));  // Debería imprimir 8
