const path = require('path');

module.exports = {
  development: {
    client: 'sqlite3',
    connection: {
      filename: path.join(__dirname, 'data', 'community_help.db3')
    },
    useNullAsDefault: true,
    migrations: {
      directory: './migrations'
    },
    seeds: {
      directory: './seeds'
    }
  },
  
  production: {
    client: 'sqlite3',
    connection: {
      filename: path.join(__dirname, 'data', 'community_help.db3')
    },
    useNullAsDefault: true,
    migrations: {
      directory: './migrations'
    }
  }
};