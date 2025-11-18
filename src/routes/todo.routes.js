const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');
const { createTodoSchema, getTodoSchema } = require('../validators/todo.validator.js');
const todoController = require('../controllers/todo.controller');


router.use(auth);


router.post('/', validate(createTodoSchema), todoController.create);
router.get('/', todoController.list);
router.put('/:id', validate(getTodoSchema), todoController.update);
router.delete('/:id', todoController.remove);


module.exports = router;