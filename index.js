const express = require('express');
const app = express();
const PORT = process.env.PORT || 8080;
app.get('/', (req, res) => res.send('Hello'));
app.get('/healthz', (req, res) => res.send('OK'));
app.listen(PORT, () => console.log(`Listening on ${PORT}`));
