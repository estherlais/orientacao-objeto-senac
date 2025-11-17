
import {Animal} from './animal.js'

class Ave extends Animal{
    constructor (nome, idade, comprimentoBico){
        super (nome, idade)
        this.comprimentoBico = comprimentoBico
    }

    descreverBico(){
        document.write (`<h4> A ave ${this.nome} tem bico de ${this.comprimentoBico} centimetros </h4>`)
    }

    // ^ Sobreescrevendo métodos (quanndo o filho faz algo diferente do método que tem no pai)
    //^ No caso apenas as AVES terão um "fazerSom" diferente
    fazerSom(){
        alert (`O ${this.nome} está cantando!`)
    }
}