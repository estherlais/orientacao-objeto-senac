import {Mamífero} from './mamífero'

class Cachorro extends Mamífero{
    constructor(nome, idade, cor, raca){
        //^ super é o constructor do mamifero
        super(nome, idade, cor)
        this.raca = raca
    }
    correRabo(){
        alert (`O cachorro ${this.nome} está correndo atrás do rabo`)
    }
    // ^ Sobreescrevendoo método fazerSom
    fazerSom(){
        alert(`O cachorro ${this.nome} está latindo!`)
    }
}