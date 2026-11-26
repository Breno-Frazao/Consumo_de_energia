const con = require('../config/db');

const cadastrar = async ({ usuarioId, local, equipamento, consumoKwh, mesReferencia, status }) => {
    const [resultado] = await con.query(
        "INSERT INTO consumo (usuarioId, local, equipamento, consumoKwh, mesReferencia, status) VALUES (?, ?, ?, ?, ?, ?);",
        [usuarioId, local, equipamento, consumoKwh, mesReferencia, status || 0]
    );
    return { id: resultado.insertId, usuarioId, local, equipamento, consumoKwh, mesReferencia, status };
};

const listar = async () => {
    const [resultado] = await con.query(
        `SELECT c.id, c.usuarioId, u.nome AS nomeUsuario, c.local, c.equipamento, c.consumoKwh, c.mesReferencia, c.status
         FROM consumo c 
         INNER JOIN usuario u ON c.usuarioId = u.id;`
    );
    return resultado;
};

const alterar = async (dados, id) => {
    const [resultado] = await con.query(
        "UPDATE consumo SET ? WHERE id = ?",
        [dados, id]
    );
    return resultado;
};

const excluir = async (id) => {
    const [resultado] = await con.query(
        "DELETE FROM consumo WHERE id = ?",
        [id]
    );
    return resultado;
};

module.exports = { cadastrar, listar, alterar, excluir };
