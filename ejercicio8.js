// Ejercicio 8: Convertir grados Celsius a Fahrenheit (Ejercicio entrevista)
// Crea una función expresada llamada convertirCelsiusAFahrenheit que reciba
// una temperatura en grados Celsius y devuelva la temperatura en Fahrenheit
// usando la fórmula: Fahrenheit = (Celsius * 9/5) + 32.
const convertirCelsiusAFahrenheit = function(celsius) { //Usamos const y function sin nombre → eso es una función expresada.
    return (celsius * 9/5) + 32; //- Aplicamos la fórmula para convertir Celsius a Fahrenheit y devolvemos el resultado con return.
}
// Ejemplo de uso:
console.log(convertirCelsiusAFahrenheit(0)); // 32
console.log(convertirCelsiusAFahrenheit(100)); // 212

// Fórmula: (Celsius * 9/5) + 32
// Ejemplo: (0 * 9/5) + 32 = 32°F
// Ejemplo: (100 * 9/5) + 32 = 212°F