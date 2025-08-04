const { Sequelize } = require('sequelize');
require('dotenv').config();

// First connect without database to create it if needed
const sequelizeWithoutDB = new Sequelize(
  'mysql',
  'root',
  'root',
  {
    host: 'localhost',
    port: 3306,
    dialect: 'mysql',
    logging: false
  }
);

const sequelize = new Sequelize(
  'timely',
  'root',
  'root',
  {
    host: 'localhost',
    port: 3306,
    dialect: 'mysql',
    logging: false, // Hide SQL queries in console
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
);

const connectDB = async () => {
  try {
    // First, create database if it doesn't exist
    await sequelizeWithoutDB.authenticate();
    await sequelizeWithoutDB.query('CREATE DATABASE IF NOT EXISTS timely;');
    await sequelizeWithoutDB.close();
    
    // Now connect to the specific database
    await sequelize.authenticate();
    console.log('MySQL Connected successfully.');
    
    // Sync all models with database
    await sequelize.sync({ alter: true });
    console.log('Database synchronized.');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB }; 