const model = require('../models/autenticacao.model');

exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const usuario = await model.buscarPorEmail(email);

        if (usuario && usuario.senha === password) {
            res.json({
                success: true,
                message: 'Login realizado com sucesso!'
            });
        } else {
            res.status(401).json({
                sucess: false,
                message: 'E-mail ou senha inválidos.'
            });
        }
    } catch (err) {
        next(err);
    }
};