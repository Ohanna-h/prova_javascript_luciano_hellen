const express = require('express');
const cors = require('cors');
//const gameRoutes = require('./src/routes/gameRoutes');

const app = express();

app.use(cors());
app.use(express.json()); // Essencial para a API entender JSON

const produtos = [];

//Rota POST, recebendo os dados do 'req.body', gerando um id simples (ex: produtos.length + 1) e armazenando o produto no array 'produtos'
app.post('/produtos', (req, res) => {
    const { nome, preco, categoria, id } = req.body;
    const produto = {nome: nome, preco: Number(preco), categoria: categoria, id: produtos.length + 1};
    produtos.push(produto);
    res.status(201).json(produto);

    if (!nome || !preco || !categoria || !id) {
        return res.status(400).json({ mensagem: "Todos os campos são obrigatórios!" });
    }
});

//Rota GET, retornando a lista de produtos
app.get('/produtos', (req, res) => {
    res.json(produtos);
});

//app.use(gameRoutes);

app.listen(3000, () => {
    console.log('Servidor do Sistema de Cadastro de Produtos rodando na porta 3000!');
});