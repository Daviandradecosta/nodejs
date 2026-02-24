const prompt = require("prompt-sync")()

const nota1 = Number(prompt("digite a primeira nota: "))

const nota2 = Number(prompt("digite a segunda nota: "))

const media = (nota1 + nota2)/2

if(media>=7){
console.log("Aprovado!"+ media)

}
else{
    console.log("Reprovado!"+media)
}

//comando pra organizar o codigo alt+ shift + f