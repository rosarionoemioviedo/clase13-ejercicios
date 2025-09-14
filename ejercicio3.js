// Ejercicio 3: Mensaje global y local
// Declara una variable global llamada saludoGlobal con el valor "Hola desde
// el scope global". Luego, crea una función llamada mostrarMensaje que
// declare una variable local llamada saludoLocal con el valor "Hola desde el
// scope local" y que imprima ambos mensajes.
let saludoGlobal = "Hola desde el scope global"; 
//- saludoGlobal está fuera de la función → se puede usar en cualquier parte.


function mostrarMensaje() { 
    let saludoLocal = "Hola desde el scope local";//- saludoLocal está dentro de la función → solo se puede usar dentro de la función.
    console.log(saludoGlobal);//- Podemos usar saludoGlobal dentro de la función porque es global.
    console.log(saludoLocal);//- Podemos usar saludoLocal dentro de la función porque está en su scope.
}
mostrarMensaje();//- Llamamos a la función para que se ejecute.

// Ejemplo de uso   
// Debería imprimir:
// Hola desde el scope global
// Hola desde el scope local