 //alert("Hola desde js.")
document.write("Mensaje de JS")
console.log("Hola desde consola")
//programa que cuenta del 1 al 10
//i++ -> i=i+1
for (let i=1; i <=10; i++){
    console.log(i)

}
console.log("fin del programa");
//programa que cuenta del 10 al 1
console.log("programa que cuenta del 10 al 1");
for(let marianita=10; marianita>=1;marianita--){
    console.log(marianita);
}
console.log("fin del programa")
//programa que calcula la tabla de multiplicar de un número
let n=7//(prompt("Ingrese un número:"))
console.log("tabla del",n);
for (let i=1;i<=20;i++){
    console.log(`${n}x ${i}= ${n*i}`);
}
console.log("fin del programa.");
//bucle while
//programa que cuenta del 1 al 5
let contador=1;
while (contador<=5) {
    console.log(contador);
    contador++
}
console.log("fin del programa.");
//programa que calcula
console.log('programa que calcula el promedio de dos notas')
let nota1=5//(prompt('ingrese la nota 1'))
while((nota1<0)||(nota1>5)){
nota1=parseFloat(prompt('Error. ❌❌❌ la nota debe estar entre 0 y 5'))
}

let nota2=parseFloat(prompt('ingrese la nota 2'))
while((nota2<0) ||(nota2>5)){
    nota2=8//(prompt('Error. ❌❌❌ la nota debe estar entre 0 y 5'))
}
let promedio=(nota1+nota2)/2
console.log('nota Final:',promedio)
//funciones
//funcion declarativa
function sumar(){
    console.log(`suma:`,6+8);
}
//llamra a la funcion sumar
sumar()
//funcion con parametros
function producto(numero1,numero2){
    console.log(`producto:`,numero1*numero2);
}
producto(2,5)
//funcion con valores de retorno
function potencia(base,exponente){
    resultado=base**exponente
    return resultado
}

let calculo=potencia(10,3)
console.log(`la potencia es:`,calculo);
//funcion flecha
const potenciaf=(base,exponente)=>(base**exponente)
let res=potenciaf(4,2)
console.log(`potencia flecha:`,res)