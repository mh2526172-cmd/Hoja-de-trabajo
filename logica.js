let numero=document.getElementById("numero")
let numero1=document.getElementById("numero1")
let numero2=document.getElementById("numero2")
let aumento=document.getElementById("aumento")
let bajar=document.getElementById("bajar")
let multi=document.getElementById("multi")
let divi=document.getElementById("divi")


aumento.addEventListener("click",suma)
function suma(){
    numero1=Number(numero1.value)
     numero2=Number(numero2.value)
  let resultado=numero1+numero2
  
numero.textContent=resultado
}

bajar.addEventListener("click",restar)
function restar(){
     numero1=Number(numero1.value)
     numero2=Number(numero2.value)
  let resultado=numero1-numero2
       numero.textContent=resultado
}

multi.addEventListener("click",multiplicar)
function multiplicar(){
   numero1=Number(numero1.value)
     numero2=Number(numero2.value)
       let resultado=numero1*numero2
       numero.textContent=resultado
}

divi.addEventListener("click",dividir)
function dividir(){
 numero1=Number(numero1.value)
     numero2=Number(numero2.value)
       let resultado=numero1/numero2
       numero.textContent=resultado
}







