//parametros
function soma(n1, n2)
{
    console.log(n1+n2)
}
soma(10,15);

let input1 = Number (prompt("Digite um numero de 0a5"))
let input2 = Number (prompt("Digite um numero de 0a5"))

soma(input1,input2)


function olaalguem(nome)
{
    //+100 
    console.log("ola" + nome + ', tudo bem?')
}

let entrada = prompt ("digite seu nome:") //Zika
olaalguem(entrada)

let entrada2 = prompt ("digite seu nome:") //Zeka
olaalguem(entrada)
let entrada3 = prompt ("digite seu nome:") //Zuko
olaalguem(entrada)

function estaBem(pergunta){
    if(pergunta === 's'){
        alert('Que Bom')
    } else if (pergunta === 'n'){
        alert('Não sei o que aconteceu,mas espero que fique melhor')
    } else {
        alert('Resposta não conhecida')
    }
}

//converter metro em cm
let metroEntrada = Number(prompt("Convertya centimetros em metros"))
let condicao = prompt("Deseja converter M em mm (s)/(n)")
let cm = convertMeCM(metroEntrada)

if(condicao == "s")
{
  let mm = convertCMemMM(convertMemCM(cm))
  console.log(mm)
}
else{
    console.log('OK!')
}

function convertCMemMM(cm) {
    let mmConvertido = cm *10
    console.log("A conversão de Centimetros em Milimetros foi de:",
    mmConvertido)
    return mmConvertido
 
}