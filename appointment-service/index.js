const express = require('express');
const app = express();
const port = 3003;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Olá! O microsserviço de Agendamento de Consultas está rodando na porta 3003');
});

app.listen(port, () => {
  console.log(`Servidor de Agendamentos rodando na porta ${port}`);
});