const consumoModel = require('../models/consumo.models');

const cadastrar = async (req, res) => {
    try {
        const consumo = await consumoModel.cadastrar(req.body);
        res.status(201).json(consumo);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const listar = async (req, res) => {
    try {
        const resposta = await consumoModel.listar();
        res.status(200).json(resposta).end();
    } catch (error) {
        res.status(500).json({ error: error.message }).end();
    }
};

const alterar = async (req, res) => {
    try {
        const resposta = await consumoModel.alterar(req.body, req.params.id);
        if (resposta.affectedRows == 1) {
            res.status(200).json({ message: "Consumo atualizado com sucesso" }).end();
        } else {
            res.status(404).json({ error: "Consumo não encontrado" }).end();
        }
    } catch (error) {
        res.status(500).json({ error: error.message }).end();
    }
};

const excluir = async (req, res) => {
    try {
        const resposta = await consumoModel.excluir(req.params.id);
        if (resposta.affectedRows == 1) {
            res.status(200).json({ message: "Consumo excluído com sucesso" }).end();
        } else {
            res.status(404).json({ error: "Consumo não encontrado" }).end();
        }
    } catch (error) {
        res.status(500).json({ error: error.message }).end();
    }
};

module.exports = { cadastrar, listar, alterar, excluir };
