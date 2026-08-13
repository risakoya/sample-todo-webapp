const db = require('../db');

const PRIORITIES = ['low', 'medium', 'high'];

class TodoController {
  async list(req, res, next) {
    try {
      const priority = PRIORITIES.includes(req.query.priority) ? req.query.priority : '';
      const query = priority
        ? 'SELECT * FROM todos WHERE priority = ? ORDER BY id DESC'
        : 'SELECT * FROM todos ORDER BY id DESC';
      const todos = await db.all(query, priority ? [priority] : []);
      res.render('index', { todos, selectedPriority: priority });
    } catch (error) {
      next(error);
    }
  }

  newForm(req, res) {
    res.render('new', { todo: { title: '', content: '', due_date: '', priority: 'medium' }, error: null });
  }

  async create(req, res, next) {
    const { title, content, due_date, priority } = req.body;
    const normalizedPriority = PRIORITIES.includes(priority) ? priority : 'medium';
    if (!title || !title.trim()) {
      return res.status(400).render('new', { todo: { title, content, due_date, priority: normalizedPriority }, error: 'タイトルは必須です。' });
    }
    try {
      await db.run('INSERT INTO todos (title, content, due_date, priority, updated_at) VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP)', [title.trim(), content || '', due_date || '', normalizedPriority]);
      res.redirect('/todos');
    } catch (error) { next(error); }
  }

  async editForm(req, res, next) {
    try {
      const todo = await db.get('SELECT * FROM todos WHERE id = ?', [req.params.id]);
      if (!todo) return res.status(404).send('ToDoが見つかりません。');
      res.render('edit', { todo, error: null });
    } catch (error) { next(error); }
  }

  async update(req, res, next) {
    const { title, content, due_date, priority } = req.body;
    const normalizedPriority = PRIORITIES.includes(priority) ? priority : 'medium';
    if (!title || !title.trim()) {
      return res.status(400).render('edit', { todo: { id: req.params.id, title, content, due_date, priority: normalizedPriority }, error: 'タイトルは必須です。' });
    }
    try {
      const result = await db.run('UPDATE todos SET title = ?, content = ?, due_date = ?, priority = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?', [title.trim(), content || '', due_date || '', normalizedPriority, req.params.id]);
      if (result.changes === 0) return res.status(404).send('ToDoが見つかりません。');
      res.redirect('/todos');
    } catch (error) { next(error); }
  }

  async delete(req, res, next) {
    try {
      await db.run('DELETE FROM todos WHERE id = ?', [req.params.id]);
      res.redirect('/todos');
    } catch (error) { next(error); }
  }
}

module.exports = TodoController;