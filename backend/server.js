const app = require('./app');
const { sequelize } = require('./src/models'); // Sequelize connection

const PORT = process.env.PORT || 3000;

// Test DB connection before starting server
sequelize.authenticate()
  .then(() => {
    console.log('Database connected!');

    // Start Express server
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error('Unable to connect to DB:', err);
  });
