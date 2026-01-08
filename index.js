require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const mainRouter = require('./src/routes'); // Importa o roteador principal

// Inicializa o serviço do Firebase (importante ser o primeiro)
require('./src/services/firebase.service');

const app = express();

// Configura o CORS para permitir requisições do seu frontend
const corsOptions = {
  origin: process.env.FRONTEND_URL
};
app.use(cors(corsOptions));

// Middlewares para processar o corpo das requisições
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Configura o EJS como motor de templates para a homepage
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'public'));

// --- ROTAS DA API ---
app.get('/', (req, res) => {
  res.status(200).send({
    status: 'online',
    message: '🚀 Agência Backend está funcionando!',
    timestamp: new Date().toISOString()
  });
});

// Usa o roteador principal para todas as rotas que começam com /api
app.use('/api', mainRouter);

// --- INICIALIZAÇÃO DO SERVIDOR ---
const PORT = process.env.PORT || 3000;

if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
    console.log(`🔗 URL do Frontend permitida (CORS): ${process.env.FRONTEND_URL}`);
  });
}

module.exports = app;
