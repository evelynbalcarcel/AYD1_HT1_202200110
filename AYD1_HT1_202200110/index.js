const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.json({
    nombre: 'Evelyn',
    cancion_favorita: 'Aprender a quererte'
  });
});

app.listen(3001, () => console.log('API en http://localhost:3001'));