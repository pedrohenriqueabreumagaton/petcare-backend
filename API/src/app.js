const express = require('express');
const cors = require('cors');
require('dotenv').config();

const cadastrosRoutes = require('./routes/cadastros.routes');
const autenticacaoRoutes = require('./routes/autenticacao.routes');

const errorMiddleware = require('./middlewares/error.middleware');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/cadastros', cadastrosRoutes);
app.use('/autenticacao', autenticacaoRoutes);

app.use(errorMiddleware);

module.exports = app;
