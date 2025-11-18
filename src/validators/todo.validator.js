const Joi = require('joi');
Joi.objectId = require('joi-objectid')(Joi);

const createTodoSchema = Joi.object({
  title: Joi.string().min(3).max(100).required(),
  description: Joi.string().max(500).optional(),
});

const getTodoSchema = Joi.object({
  id: Joi.objectId().required() // ✅ Gọi hàm Joi.objectId()
});

module.exports = {
  createTodoSchema,
  getTodoSchema
};
