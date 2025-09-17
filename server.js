const express = require('express');
const app = express();
const fs = require('fs');

app.get('/', (req, res) => {
  const createQuizPage = fs.readFileSync('createQuizPage.js', 'utf8');
  res.send(createQuizPage);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
