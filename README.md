# Employee Management App

A small Express and EJS employee management app using Sequelize and MySQL.

## Requirements

- Node.js and npm
- MySQL Server

## Setup

1. Install the project dependencies:

   ```powershell
   npm install
   ```

2. Create the database and employee table by importing `database/schema.sql` in MySQL, or run:

   ```sql
   CREATE DATABASE employee_db;
   ```

3. Set the database connection values in your shell. The defaults are `localhost`, port `3306`, database `employee_db`, user `root`, and an empty password. For a custom account, set the variables before starting the app, for example in PowerShell:

   ```powershell
   $env:DB_HOST = 'localhost'
   $env:DB_PORT = '3306'
   $env:DB_NAME = 'employee_db'
   $env:DB_USER = 'root'
   $env:DB_PASSWORD = 'your-local-mysql-password'
   ```

4. Start the app:

   ```powershell
   npm run dev
   ```

   Then open <http://localhost:3000/>.

The database account must be able to create and modify tables. Keep real passwords out of GitHub; `.env.example` contains placeholders only.
