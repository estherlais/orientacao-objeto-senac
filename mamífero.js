// ^ Mamífero é um animal
// ^ Se mamífero é um animal, podemos aproveitar o que ja foi programado em "animal" pela herança (assunto de Orientação a objetos)

import {Animal} from './animal.js'

//? Modularização: Um projeto que tem vários arquivos que se conectam
// ^ extends - "É filho de..;" ou "herda de..."
class Mamífero extends Animal{
    constructor (nome, idade, tipoPelo){
        // ^ Super é o construtor do pai (animal)
        //^ Ele serve para que ao montar um mamífero, ele tambe ja mente o "Animal do dentro dele"
        super(nome, idade)
        this.cor = this.cor
    }
    descreverCor(){
    document.write(`O animal ${this.nome} tem a cor ${this.cor}`)
    }
}

// ^ let gato = new Mamífero ("Felix", 10, "Preto")