class Produto{
    constructor(nome, preco){
        this.nome = nome
        this.preco = preco
    }
}

class Cliente{
    constructor(nome, telefone, veiculo){
        this.nome = nome
        this.telefone = telefone

    }
}

class Pedido{
    constructor(cliente){
        this.cliente = cliente
        this.produtos = [] // ^ Lista de produtos do pedido
    }
    
    // ^ Método para adicionar produtos ao pedido
    adicionarProduto(produto){
        this.produtos.push(produto)
    }

    // ^ Método para calcular o total do pedido
    calcularTotal(){
        return this.produtos.reduce((total, produto) => total + produto.preco, 0)
    }
    
    // ^ Exibir pedido

    exibirPedido(){
        document.write(`<h2>Cliente: ${this.cliente.nome}</h2>`)
        document.write(`<h2>Produtos Comprados: </h2>`)
        // ^ forEach - Para cada. (É igual o loop for do Python)
        this.produtos.forEach((produto) => {
            document.write(`<h3> - ${produto.nome}</h3>`)
        })
        document.write(`<h4> ${this.calcularTotal()}</h4>`)
    }
    
}

// ^ Informações básicas
let cliente1 = new Cliente("Peter Parker", "1199999999")
let produto1 = new Produto("Play 5", 2800)
let produto2 = new Produto("GTA 6", 700)
let produto3 = new Produto('TV Samsung 80"', 13000)

let pedido_blackfriday = new Pedido(cliente1)
// ^ Adicionando produtos no carrinho
pedido_blackfriday.adicionarProduto(produto1)
pedido_blackfriday.adicionarProduto(produto2)

pedido_blackfriday.exibirPedido()



