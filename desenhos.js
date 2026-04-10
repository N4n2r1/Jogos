let desenhos = [
    "Taz Mania", "Caça Fantasma", "Tartarugas Ninja", "Scooby-doo"
]

//Contar quantidade
const qtde = desenhos.length
console.log(`Minha lista tem ${qtde} desenhos`)

//Ver se existe
const desenhosExiste = desenhos.includes('Scooby-doo')
console.log(`O desenho Scooby-doo existe na lista? ${desenhosExiste}`)

//Adicionar ao final
desenhos.push("Clube das Winx")
console.log(`Lista atualizada ${desenhos}`)

//Adicionar ao começo
desenhos.unshift("Bob Esponja")
console.log(`Lista atualizada ${desenhos}`)

//Deletar do final
desenhos.pop()
console.log(`Lista atualizada ${desenhos}`)

//Deletar do começo
desenhos.shift()
console.log(`Lista atualizada ${desenhos}`)

//Deletar de Index específico
desenhos.splice(2, 1)
console.log(`Lista atualizada ${desenhos}`)