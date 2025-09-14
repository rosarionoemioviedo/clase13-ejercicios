// Ejercicio 10: Factorial de un número (Ejercicio entrevista)
// Crea una función expresada llamada calcularFactorial que reciba un número
// y devuelva su factorial.
// Fórmula del factorial: n! = n × (n - 1) × (n - 2) × ... × 1

//El factorial es multiplicar todos los números desde 1 hasta el número.

const calcularFactorial = function(n) { //Usamos const y function sin nombre → eso es una función expresada.
    if (n < 0) { //El factorial no está definido para números negativos.
        return "El factorial no está definido para números negativos."; 
    } else if (n === 0 || n === 1) { //El factorial de 0 y 1 es 1.
        return 1;
    }   else {
        let factorial = 1; //Inicializamos la variable factorial en 1.
        for (let i = 2; i <= n; i++) { //Usamos un bucle for que empieza en 2 y va hasta n.
            factorial *= i; //Multiplicamos el valor actual de factorial por i en cada iteración.
        }   
        return factorial; //Devolvemos el resultado final del factorial.
    }
}
// Ejemplo de uso:
console.log(calcularFactorial(5)); // Debería imprimir 120 (5! = 5 × 4 × 3 × 2 × 1 = 120)
console.log(calcularFactorial(0)); // Debería imprimir 1 (0! = 1)
console.log(calcularFactorial(-3)); // Debería imprimir "El factorial no está definido para números negativos."