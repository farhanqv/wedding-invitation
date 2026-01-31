require('dotenv').config(); // load .env variables
const { Sequelize } = require('sequelize');
const initModels = require('./init-models');

// Initialize Sequelize with proper config
// Check if DATABASE_URL exists (Railway/Heroku style)
const sequelize = process.env.DATABASE_URL
  ? new Sequelize(process.env.DATABASE_URL, {
      dialect: 'postgres',
      dialectOptions: {
        ssl: process.env.NODE_ENV === 'production' ? {
          require: true,
          rejectUnauthorized: false
        } : false
      },
      logging: false,
    })
  : new Sequelize(
      process.env.DB_NAME,
      process.env.DB_USER,
      process.env.DB_PASSWORD,
      {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        dialect: 'postgres',
        logging: false,
      }
    );

// Import models and setup associations
const models = initModels(sequelize);

// Test connection (optional)
sequelize.authenticate()
  .then(() => console.log('Database connected!'))
  .catch(err => console.error('Unable to connect to DB:', err));

module.exports = { 
  sequelize, 
  ...models  // <-- spread all models so you can do: const { invitations } = require('../models');
};