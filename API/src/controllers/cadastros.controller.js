const model = require('../models/cadastros.model');

exports.listar = async (req, res, next) => {
  try {
    const cadastros = await model.buscarTodos();
    res.json(cadastros);
  } catch (err) {
    next(err);
  }
};

exports.buscarPorId = async (req, res, next) => {
  try {
    const cadastro = await model.buscarPorId(req.params.id);
    if (!cadastro) return res.status(404).json({ erro: 'Cadastro não encontrado' });
    res.json(cadastro);
  } catch (err) {
    next(err);
  }
};
  
  exports.criar = async (req, res, next) => {
    try {
      const { nome_pet, idade_pet, tipo, nome_responsável, telefone_responsável  } = req.body;
      console.log(req.body, "req.body");
      console.log({ nome_pet, idade_pet, tipo, nome_responsável, telefone_responsável }, "nome do pet, idade do pet, nome do responsável, telefone do responsável e tipo");
      const id = await model.criar({ nome_pet, idade_pet, tipo, nome_responsável, telefone_responsável });
      res.status(201).json({ id, nome_pet, idade_pet, tipo, nome_responsável, telefone_responsável });
    } catch (err) {
      next(err);
    }
  };
  
  exports.atualizar = async (req, res, next) => {
    try {
      const { nome_pet, idade_pet, tipo, nome_responsável, telefone_responsável } = req.body;
      await model.atualizar(req.params.id, { nome_pet, idade_pet, tipo, nome_responsável, telefone_responsável });
      res.json({ mensagem: 'Cadastro atualizado' });
      console.log('Cadastro atualizado')
    } catch (err) {
      next(err);
    }
  };
  
  exports.deletar = async (req, res, next) => {
    try {
      await model.deletar(req.params.id);
      res.json({ mensagem: 'Cadastro removido' });
    } catch (err) {
      next(err);
    }
  };
  