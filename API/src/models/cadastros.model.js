const db = require('../config/db');

exports.buscarTodos = async () => {
  const [rows] = await db.promise().query('SELECT * FROM cadastros');
  return rows;
};

exports.buscarPorId = async (id) => {
  const [rows] = await db.promise().query(
    'SELECT * FROM cadastros WHERE id = ?',
    [id]
  );
  return rows[0];
};
  
exports.criar = async ({ nome_pet, idade_pet, tipo, nome_responsável, telefone_responsável }) => {
  const [result] = await db.promise().query(
    'INSERT INTO cadastros (nome_pet, idade_pet, tipo, nome_responsável, telefone_responsável) VALUES (?, ?, ?, ?, ?)',
    [nome_pet, idade_pet, tipo, nome_responsável, telefone_responsável]
  );
  return result.insertId;
};

exports.atualizar = async (id, { nome_pet, idade_pet, tipo, nome_responsável, telefone_responsável }) => {
  await db.promise().query(
    'UPDATE cadastros SET nome_pet = ?, idade_pet = ?, tipo = ?, nome_responsável = ?, telefone_responsável = ? WHERE id = ?',
    [nome_pet, idade_pet, tipo, nome_responsável, telefone_responsável, id]
  );
};

exports.deletar = async (id) => {
  await db.promise().query(
    'DELETE FROM cadastros WHERE id = ?',
    [id]
  );
};
