class ContaBancaria{
    // ^ Atributo privado (Não pode acessar fora da classe)
    #saldo;

    constructor(saldoInicial){
        this.#saldo = saldoInicial
    }

    // ?  AÇÕES - MÉTODOS PARA CONTROLAR O SALDO
    depositar(valor){
        this.#saldo  += valor
    }

    sacar(valor){
        if (valor <= this.#saldo)
            this.#saldo -= valor
        
        else
            alert("O saldo é insuficiente para o saque de " + valor + " reais")
        
    }

    extrato(){
        document.write(`<h2> O saldo atual é: R$${this.#saldo}`)
    }
}

let conta1 = new ContaBancaria(3000)
let conta_bill_gates = new ContaBancaria(1000000)

// ^ Tentando editar o saldo (Não é possível)
// ^ conta1.#saldo = 5000

// ^ Editando o saldo, mas já que ele é privado, só podemos editá-lo pelos métodos que adicionam ou removem valor (Sacar e Depositar)
// ^ ****Regras de negócios
conta1.sacar(9000)
conta1.extrato()
conta1.sacar(1000)
conta1.extrato()
conta1.depositar(5000)
conta1.extrato()
