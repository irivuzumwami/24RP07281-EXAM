const express = require('express');

const sequelize = require('./config/database');
require('./models/Employee');

const employeeRoutes = require('./routes/employeeRoutes');

const app = express();


// Middleware
app.use(express.urlencoded({ extended: true }));

app.use(express.json());

app.use(express.static('public'));


// EJS configuration
app.set('view engine', 'ejs');


// Employee routes
app.use('/employees', employeeRoutes);


// Home page
app.get('/', (req, res) => {
    res.redirect('/employees');
});


// Start application
async function startServer() {

    try {

        await sequelize.authenticate();
        await sequelize.sync();

        console.log('Database connected successfully!');
        console.log('Database tables are ready.');

        app.listen(3000, () => {

            console.log('Server running on port 3000');

        });

    } catch (error) {

        console.log('Database connection failed:', error.message);

    }

}

startServer();
