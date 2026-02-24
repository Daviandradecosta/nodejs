//importando uma bliblioteca prompt-sync

const prompt = require('prompt-sync')();

const k = Number(prompt("Digite o valor em graus kelvin: "))

const c = (k-273)

console.log(`A Temperatura ${k}ºK trasnformada em Celcius é ${c}ºC`)

if(c>30){
    console.log("Muito Calor ")
}
else{
    console.log("Ta Frio")
}