// Ejercicio 9: Contar hasta un número
// Crea una función declarada llamada contarHasta que reciba un número y
// use un bucle para imprimir todos los números desde 1 hasta ese número.
function contarHasta(numero) {
    for (let i = 1; i <= numero; i++) { //- Iniciamos el bucle desde 1 hasta el número dado
        console.log(i); //- Imprimimos el valor actual de i en cada iteración
    }   
}
// Ejemplo de uso:
contarHasta(5); // Imprime 1, 2, 3, 4, 5
contarHasta(3); // Imprime 1, 2, 3