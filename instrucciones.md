# javascript
console.log() //writeline

## Variables
const nombre = "marcelo" //no cambia nunca
let edad = 22 //puede cambiar

//constante es la default, si tenes que cambair usas let, siempre intentá usar const
//internamente las variables tienen tipo, pero se sobreescribe el tipo si se asigna un valor de otro tipo (hay que evitar eso)

console.log("mi nombre es: " + nombre)
console.log(edad)

const booleano = true
console.log("Si sumo a la mierda un booleano y un numero da: " + (booleano + edad)) //true se convierte en 1, false se convierte en 0 (hay que evitarlo)

## Funciones

funcion saludar(){

}

## Manipulación del DOM

const titulo = document.getElementById("titulo") //trae un elemento del html usando su id
titulo.innerHTML = "Nuevo texto" //cambia el contenido del elemento

## Arrays

const palabras = ["palabra1", "palabra2", "palabra3"] //array con elementos
console.log(palabras[0]) //accede a un elemento del array por su índice

## Eventos en HTML

<button onclick="saludar()">Botón</button> //ejecuta la función saludar() al hacer click
<input onfocus="agrandarInput()">  //ejecuta la función agrandarInput() cuando el input recibe foco

## Obtener valores del usuario

const ingresado = document.getElementById("entrada").value //obtiene el texto que escribió el usuario en un input

## If e igualacion

if(edad == 22) {  //edad = 22
console.log("Tengo 22 años")
}
edad === 22 // el valor y tipo es igual entre edad y 22

edad !== 22 //edad no es igual a 22