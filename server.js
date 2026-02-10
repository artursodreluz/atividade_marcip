// Importa o Express
const express = require("express");

// Inicializa o app
const app = express();

// Define a porta do servidor
const PORT = 3000;

// Rota principal "/"
app.get("/", (req, res) => {
  res.json({
    mensagem: "Olá professor Márcio Marçal!",
    status: "Servidor funcionando corretamente",
    autor: "Artur",
  });
});

// Inicia o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
