const Employee = require('../models/Employee');
const { Op } = require('sequelize');


exports.index = async (req, res) => {
    try {
        const employees = await Employee.findAll({
            order: [['createdAt', 'DESC']]
        });

        res.render('employees/create', { employees });

    } catch (error) {
        res.status(500).send(error.message);
    }
};



exports.createEmployee = async (req, res) => {
    try {
        await Employee.create(req.body);

        res.status(201).json({
            message: 'Employee saved successfully!'
        });

    } catch (error) {
        res.status(400).json({
            message: error.errors
                ? error.errors.map(e => e.message).join('\n')
                : error.message
        });
    }
};



exports.searchEmployees = async (req, res) => {
    try {
        const q = (req.query.q || '').trim();

        const employees = await Employee.findAll({
            where: {
                [Op.or]: [
                    { employeeCode: { [Op.like]: `%${q}%` } },
                    { firstName: { [Op.like]: `%${q}%` } },
                    { lastName: { [Op.like]: `%${q}%` } },
                    { email: { [Op.like]: `%${q}%` } },
                    { phone: { [Op.like]: `%${q}%` } },
                    { department: { [Op.like]: `%${q}%` } },
                    { position: { [Op.like]: `%${q}%` } }
                ]
            },
            order: [['createdAt', 'DESC']]
        });

        res.json(employees);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};



exports.updateEmployee = async (req, res) => {
    try {
        const employee = await Employee.findByPk(
            req.params.employeeCode
        );

        if (!employee) {
            return res.status(404).json({
                message: 'Employee not found!'
            });
        }

        // Employee code is the primary key and cannot be changed here.
        const {
            employeeCode,
            ...data
        } = req.body;

        await employee.update(data);

        res.json({
            message: 'Employee updated successfully!'
        });

    } catch (error) {
        res.status(400).json({
            message: error.errors
                ? error.errors.map(e => e.message).join('\n')
                : error.message
        });
    }
};



exports.deleteEmployee = async (req, res) => {
    try {
        const employee = await Employee.findByPk(
            req.params.employeeCode
        );

        if (!employee) {
            return res.status(404).json({
                message: 'Employee not found!'
            });
        }

        await employee.destroy();

        res.json({
            message: 'Employee deleted successfully!'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};