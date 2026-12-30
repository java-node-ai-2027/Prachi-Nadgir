const express = require('express');
const router = express.Router();
const loginController = require('../controllers/authController');

router.get('/login',loginController.getLogin)
router.post('/login',loginController.postLogin)


module.exports = router;