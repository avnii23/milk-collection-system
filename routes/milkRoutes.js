const express = require('express');
const router = express.Router();
const milkController = require('../controllers/milkController');

router.post('/add-milk', milkController.addMilkEntry);
router.get('/milk-report', milkController.getMilkReport);

module.exports = router;