require('dotenv').config();

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  database: process.env.DB_NAME || 'dreamonmatch',
  user: process.env.DB_USER || 'dreamonmatch_user',
  password: process.env.DB_PASSWORD || 'dreamonmatch_password',
};

module.exports = dbConfig;

