const express = require('express');
const router = express.Router();
const { registerSchema, loginSchema } = require('../validators/auth.validator');
const validate = require('../middlewares/validate.middleware');
const authController = require('../controllers/auth.controller');


router.post('/register', validate(registerSchema), authController.register);
router.post('/login', validate(loginSchema), authController.login);


module.exports = router;




















