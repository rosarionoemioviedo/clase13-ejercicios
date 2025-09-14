// Ejercicio 5: Concatenar nombres (función expresada)
// Crea una función expresada llamada concatenarNombres que reciba dos
// nombres (nombre y apellido) como parámetros y devuelva el nombre
// completo concatenado.
const concatenarNombres = function(nombre, apellido) { //Usamos const y function sin nombre → eso es una función expresada.
    return nombre + " " + apellido; //Concatenamos los dos parámetros con un espacio en medio y lo devolvemos con return.
}
// Ejemplo de uso:
console.log(concatenarNombres("Juan", "Pérez")); // Debería imprimir "Juan Pérez"
console.log(concatenarNombres("Ana", "Gómez"));  // Debería imprimir "Ana Gómez"
