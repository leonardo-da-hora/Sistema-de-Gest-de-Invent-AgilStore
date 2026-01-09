# AgilStore - Sistema de Gestão de Inventário 📦

Este é um sistema de linha de comando (CLI) desenvolvido em Node.js para o gerenciamento de inventário de uma loja. O projeto foi construído focando em lógica de programação, manipulação de dados e persistência de arquivos.

## 🚀 Funcionalidades

- **Cadastro de Produtos**: Adição de itens com ID gerado automaticamente.
- **Listagem em Tabela**: Exibição clara de todos os produtos cadastrados.
- **Busca Inteligente**: Localização de itens por ID ou por parte do nome.
- **Atualização Dinâmica**: Edição de dados existentes com opção de manter valores atuais.
- **Exclusão Segura**: Remoção de itens com confirmação de segurança.
- **Persistência de Dados**: Todos os dados são salvos automaticamente em um arquivo `dados.json`.
- **Validação de Entrada**: Proteção contra preços ou quantidades inválidas/negativas.

## 🛠️ Tecnologias Utilizadas

- **Node.js**: Ambiente de execução.
- **Readline**: Para interação via terminal.
- **FS (File System)**: Para manipulação de arquivos locais.
- **JSON**: Formato de armazenamento de dados.

## 📋 Como Executar

1. Certifique-se de ter o [Node.js](https://nodejs.org/) instalado.
2. Clone ou baixe este repositório.
3. No terminal, acesse a pasta do projeto.
4. Execute o comando:
   ```bash
   node js/app.js