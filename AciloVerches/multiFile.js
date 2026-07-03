const express = require('express');
const path = require('path');

const webpage1 = require('./multiRoutes/webpage1');
const webpage2 = require('./multiRoutes/webpage2');
const webpage3 = require('./multiRoutes/webpage3');
const webpage4 = require('./multiRoutes/webpage4');

const app = express();
const port = 8000;

app.use(express.static(path.join(__dirname)));

app.get('/', webpage1.handleRequest); 
app.get('/webpage1', webpage1.handleRequest);
app.get('/webpage2', webpage2.handleRequest);
app.get('/webpage3', webpage3.handleRequest);
app.get('/webpage4', webpage4.handleRequest);

app.get('/menu', (req, res) => {
  res.send(`
    <html>
    <body>
      <h1>Page Menu</h1>
      <ul>
        <li><a href="/webpage1">Home Page</a></li>
        <li><a href="/webpage2">Verches Page</a></li>
        <li><a href="/webpage3">Acilo Page</a></li>
        <li><a href="/webpage4">Forms Page</a></li>
      </ul>
    </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
