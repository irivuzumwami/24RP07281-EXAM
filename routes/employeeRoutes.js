const express = require('express');
const router = express.Router();

const employeeController = require('../controllers/employeeController');

router.get('/', employeeController.index);

router.get('/search', employeeController.searchEmployees);

router.post('/', employeeController.createEmployee);

router.put('/:employeeCode', employeeController.updateEmployee);

router.delete('/:employeeCode', employeeController.deleteEmployee);

module.exports = router;