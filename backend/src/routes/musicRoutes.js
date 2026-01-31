const express = require('express');
const router = express.Router();
const controller = require('../controllers/musicController');

router.post('/', controller.createMusic);
router.get('/', controller.getAllMusic);
router.put('/:id', controller.updateMusic);
router.delete('/:id', controller.deleteMusic);

module.exports = router;
