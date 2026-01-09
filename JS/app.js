const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const inventario = [];

let proximo_id = 1;

class Produto {
    constructor(id, nome, categoria, quantidade, preco){
        this.id = id;
        this.nome = nome;
        this.categoria = categoria;
        this.quantidade = quantidade;
        this.preco = preco;
    };
};

function adicionarProduto() {
    rl.question('Nome do Produto: ', (nome) => {
        rl.question('Categoria: ', (categoria) => {
            rl.question('Quantidade: ', (quantidade) => {
                rl.question('Preço: ', (preco) => {
                    const novoProduto = new Produto(proximo_id, nome, categoria, quantidade, preco);
                    inventario.push(novoProduto);
                    proximo_id++;
                    listarProdutos()
                    rl.close();
                });
            });
        }); 
    });
};

adicionarProduto();

function listarProdutos() {
    inventario.forEach((produto) => {
        console.log(produto.id, produto.nome, produto.preco);
    })
}