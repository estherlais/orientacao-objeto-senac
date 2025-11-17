// ! Criando classe veículo
class Veiculo{
    // * Método/função construtora da classe
    // * Ele é quem monta o objeto com suas informações/atributos
    constructor(marca, modelo){
        // ^ this = Este (Está referenciando o objeto que ele está criando)
        //! ATRIBUTOS :
        this.marca = marca
        this.modelo = modelo
    }

    // ? Ações da classe (MÉTODO/FUNÇÕES)
    correr(){
        // ^ O this representa o veículo que executou a ação
        alert(`O carro ${this.modelo} está correndo!!`)
    }
}

// * CRIANDO UM OBJETO DA CLASSE - 
// ? INSTANCIAR = CRIAR OBJETOS
// ? INSTANCIA = OBJETO
// * A variável carro1 é um novo Veículo...
let carro1 = new Veiculo("Pegeout", "206")

let carro2 = new Veiculo("Nissan", "Skyline")

console.log("O primeiro é: ", carro1.marca + " - " + carro1.modelo)
console.log("O segundo é: ", carro2.marca + " - " + carro2.modelo)

// ^ Editando atributos de objetos

carro1.modelo = "208"
carro2.modelo = "R35"

// ^ Escreve no meio do html 
document.write(`<h1> ${carro1.marca} - ${carro1.modelo}</h1>`)
document.write(`<h1> ${carro2.marca} - ${carro2.modelo}</h1>`)


// ^ Executando método (ação)

carro1.correr()