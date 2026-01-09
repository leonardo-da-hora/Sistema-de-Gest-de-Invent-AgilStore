const readline = require('readline');
const fs = require('fs');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let inventario = [];

let proximo_id = 1;

carregarDados();
menu();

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
                    const quantidadeNum = Number(quantidade);
                    const precoNum = Number(preco);

                    if (isNaN(quantidadeNum) || quantidadeNum < 0 || isNaN(precoNum) || precoNum < 0 ) {
                        console.log('\nERRO: Quantidade e Preço devem ser números positivos!');
                        console.log('Tente cadastrar o produto novamente.');
                        return menu();
                    }

                    const novoProduto = new Produto(proximo_id, nome, categoria, quantidadeNum, precoNum);
                    inventario.push(novoProduto);
                    salvarDados();
                    proximo_id++;
                    console.log("\nProduto cadastrado com sucesso!");
                    listarProdutos();
                });
            });
        }); 
    });
};


function listarProdutos() {
    console.log('\n--- Inventário Atual ---');
    if (inventario.length === 0) {
        console.log('O inventário está vazio.');
    } else {
        console.table(inventario);
    }
    menu()
}

function menu() {
    console.log('\n--- AgilStore ---');
    console.log('1. Adicionar Produto');
    console.log('2. Buscar Produtos');
    console.log('3. Listar Produtos');
    console.log('4. Atualizar Produto');
    console.log('5. Excluir Produto');
    console.log('6. Sair');

    rl.question('Escolha uma opção: ', (opcao) => {
        if (opcao === '1'){
            adicionarProduto();
        } else if (opcao === '2'){
            buscarProduto();
        } else if (opcao === '3') {
            listarProdutos();
        } else if (opcao === '4') {
            atualizarProduto();
        } else if (opcao === '5') {
            excluirProduto();
        } else if (opcao === '6') {
            console.log('Saindo... Até logo!');
        } else {
            console.log('Opção inválida!');
            menu()
        }
    }); 
}

function buscarProduto() {
    rl.question('Digite o ID ou parte do nome do produto: ', (termo) => {
        const resultados = inventario.filter(p => {
            const porID = p.id.toString() === termo;
            const porNome = p.nome.toLowerCase().includes(termo.toLowerCase());
            return porID || porNome;
        });

        if (resultados.length > 0) {
            console.log('\n--- Produto(s) Encontrado(s) ---');
            console.table(resultados);
        } else {
            console.log(`\nNenhum produto encontrado com o termo: "${termo}"`);
        }

        menu();
    })
}

function excluirProduto() {
    rl.question('Digite o ID do produto que deseja excluir: ', (idInformado) =>{
        const idParaExcluir = Number(idInformado);
        const existe = inventario.find(p => p.id === idParaExcluir);

        if (existe) {
            rl.question(`Tem certeza que deseja excluir "${existe.nome}"? (s/n): `, (confirmacao) => {
                if (confirmacao.toLocaleLowerCase() === 's'){
                    inventario = inventario.filter(p => p.id !== idParaExcluir);
                    salvarDados();
                    console.log('Produto removido com sucesso!');
                } else {
                    console.log('Exclusão cancelada.')
                }
                menu();
            });
        } else {
            console.log('ID não encontrado no inventário.');
            menu();
        }
    })
}

function atualizarProduto() {
    rl.question('Digite o ID do produto que deseja atualizar: ', (idInformado) => {
        const idBusca = Number(idInformado);
        const produto = inventario.find(p => p.id === idBusca);

        if (produto) {
            console.log(`\nEditando: ${produto.nome}`);
            console.log('(Pressione ENTER para manter o valor atual)');

            rl.question(`Novo Nome [${produto.nome}]: `, (novoNome) =>{
                rl.question(`Nova Categoria [${produto.categoria}]: `, (novaCategoria) => {
                    rl.question(`Nova Quantidade [${produto.quantidade}]: `, (novaQuantidade) => {
                        rl.question(`Novo Preço [${produto.preco}] `, (novoPreco) => {

                            if (novoNome) produto.nome = novoNome;
                            if (novaCategoria) produto.categoria = novaCategoria;
                            if (novaQuantidade !== "") {
                                const quantidadeNum = Number(novaQuantidade);
                                if (isNaN(quantidadeNum) || quantidadeNum < 0) {
                                    console.log("ERRO: Quantidade inválida. Alteração descartada.");
                                } else {
                                    produto.quantidade = quantidadeNum;
                                }
                            }
                            if (novoPreco !== "") {
                                const precoNum = Number(novoPreco);
                                if (isNaN(precoNum) || precoNum < 0) {
                                    console.log("ERRO: Preço inválido. Alteração descartada.");
                                } else {
                                    produto.preco = precoNum;
                                }
                            }

                            salvarDados();
                            console.log('\nProduto atualizado com sucesso!');
                            menu();
                        })
                    })
                })
            })
        } else {
            console.log('ID não encontrado.');
            menu();
        }
    });
}

function salvarDados() {
    const dadosEmTexto = JSON.stringify(inventario, null, 2);
    fs.writeFileSync('dados.json', dadosEmTexto);
}

function carregarDados() {
    try {
        if (fs.existsSync('dados.json')) {
            const conteudo = fs.readFileSync('dados.json', 'utf-8');
            const listaCarregada = JSON.parse(conteudo);

            inventario.push(...listaCarregada);

            if (inventario.length > 0) {
                const maiorID = Math.max(...inventario.map(p => p.id));
                proximo_id = maiorID + 1;
            }
        }
    } catch (erro) {
        console.log("Erro ao carregar dados:", erro);
    }
}