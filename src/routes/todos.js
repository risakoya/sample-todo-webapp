const express = require('express');
const TodoController = require('../controllers/TodoController');

const router = express.Router();
const controller = new TodoController();

router.get('/', controller.list.bind(controller));
router.get('/new', controller.newForm.bind(controller));
router.post('/', controller.create.bind(controller));
router.get('/:id/edit', controller.editForm.bind(controller));
router.post('/:id/edit', controller.update.bind(controller));
router.post('/:id/delete', controller.delete.bind(controller));

module.exports = router;
