// Ejercicio 4: Número par o impar
// Crea una función declarada llamada esPar que reciba un número y devuelva
// "Es par" si el número es par o "Es impar" si el número es impar. Usa una
// variable local para guardar el resultado.
function esPar(numero) {
  let resultado;    
    if (numero % 2 === 0) {//- % 2 verifica si el número es divisible por 2
        resultado = "Es par";
    } else {
        resultado = "Es impar";//- Si no es divisible por 2, es impar
    }
    return resultado;//- Devuelve el resultado
}

// Ejemplo de uso:
console.log(esPar(4)); // "Es par"
console.log(esPar(7)); // "Es impar"