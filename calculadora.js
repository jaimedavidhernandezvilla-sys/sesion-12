function  realizarOperacion(num1,num2,operacion){
    if(operacion>0 && operacion<5){
        if(operacion==1){
            let sumar=num1+num2
            alert(`La suma de ${num1} y ${num2} es: ${sumar}`)
        }else if(operacion==2){
            let restar=num1-num2
            alert(`La resta de ${num1} y ${num2} es: ${restar}`)
        }else if(operacion==3){
            let multiplicar=num1*num2
            alert(`La multiplicacion de ${num1} y ${num2} es: ${multiplicar}`)
        }else{
            if(num2!=0){
                let dividir=num1/num2
                alert(`La división de ${num1} y ${num2} es: ${dividir}`)
            }else{
                alert('No se puede dividir por cero')
            }
        }

    }else{
        alert('La operación ingresada no es válida, ingrese un número entre 1 y 4')
    }

}
let opcion='continuar'
while(opcion=='continuar'){
let numero1=Number(prompt('Ingrese el primer numero: '))
let numero2=Number(prompt('Ingrese el primer numero: '))
let operacion=Number(prompt('1.Sumar\n2.Restar\n3.Multiplicar\n4.Dividir\nSeleccione una operación:'))
realizarOperacion(numero1,numero2,operacion)
opcion=prompt('Desea continuar? responda (continuar o salir)')
if(opcion=='salir'){
    alert('hasta luego')
    break
}
}