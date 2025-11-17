class Animal{
    constructor (nome, idade){
        this.nome = nome
        this.idade = idade
    }
    
    // ^ Método para o animal fazer som
    fazerSom(){
        alert(`${this.nome} está fazendo um som.`)
    }
    
    //^ Método para descrever o animal
    descrever(){
        document.write(`<h4>0 O dele é: ${this.nome} e tem ${this.idade} anos </h4>`)
    }
}
    