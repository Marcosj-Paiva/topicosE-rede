const express = require('express');
const app = express();
const port = 3002;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Olá! O microsserviço de Autenticação (Auth) está rodando na porta 3002');
});

app.listen(port, () => {
  console.log(`Servidor de Autenticação rodando na porta ${port}`);
});