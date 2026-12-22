const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Employee = sequelize.define('Employee', {

    employeeCode: {
        type: DataTypes.STRING(50),
        primaryKey: true,
        allowNull: false,
        validate: {
            notEmpty: {
                msg: 'Employee Code is required'
            }
        }
    },

    firstName: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
            notEmpty: {
                msg: 'First Name is required'
            },
            len: [2, 100]
        }
    },

    lastName: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
            notEmpty: {
                msg: 'Last Name is required'
            }
        }
    },

    gender: {
        type: DataTypes.ENUM('Male', 'Female'),
        allowNull: false
    },

    dateOfBirth: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },

    email: {
        type: DataTypes.STRING(150),
        allowNull: false,
        unique: true,
        validate: {
            notEmpty: true,
            isEmail: {
                msg: 'Enter a valid email address'
            }
        }
    },

    phone: {
        type: DataTypes.STRING(10),
        allowNull: false,
        unique: true,
        validate: {
            notEmpty: true,
            is: {
                args: /^[0-9]{10}$/,
                msg: 'Phone number must contain exactly 10 digits'
            }
        }
    },

    department: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
            notEmpty: true,
            isIn: {
                args: [['ICT', 'IEE', 'Hospitality', 'Agriculture']],
                msg: 'Select a valid department'
            }
        }
    },

    position: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
            notEmpty: true
        }
    },

    salary: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: false,
        validate: {
            isDecimal: true,
            min: 0.01
        }
    },

    hiredDate: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },

    address: {
        type: DataTypes.STRING(255),
        allowNull: false,
        validate: {
            notEmpty: true
        }
    }

}, {
    tableName: 'employees',
    timestamps: true
});

module.exports = Employee;