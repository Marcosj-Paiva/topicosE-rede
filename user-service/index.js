const express = require('express');
const app = express();

const port = 3001;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Olá! O microsserviço de Usuários está funcionando');
});

app.listen(port, () => {
  console.log(`Servidor de Usuários rodando na porta ${port}`);
});