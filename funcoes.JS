

// funçoes

//funçao sem parametro e sem retorno
function dizerOla(params) {
    console.log("Ola");  
}

dizerOla()
dizerOla()
dizerOla()


//funçoes com parâmetro e com retorno 

function somar( num1, num2 ) {
    let soma = num1 + num2
    console.log (soma)
    return soma
}

somar(25, 1000)


//funçao de callback

function subtrair (num1, num2,) {
    let num3 = -num2
    console.log(somar(num1,num3))
}

subtrair(2, 10)






//funçao de seta (arrow function)



const contarAluno = Array => return Array.length
     
console.log( contarAluno (["Zenith", "Matheus", "Jacqueline", "Felipe" ]))

