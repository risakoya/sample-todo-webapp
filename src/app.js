const path = require('path');
const express = require('express');
const todoRoutes = require('./routes/todos');

const app = express();
const port = 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.redirect('/todos');
});

app.use('/todos', todoRoutes);

app.use((err, req, res, next) => {
  // eslint-disable-next-line no-console
  console.error(err);
  res.status(500).send('サーバーエラーが発生しました。');
});

app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`ToDo app listening on port ${port}`);
});
