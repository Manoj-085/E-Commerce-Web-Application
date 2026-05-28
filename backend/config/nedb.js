const Datastore = require('nedb');
const path = require('path');
const fs = require('fs');

const dataDir = path.join(__dirname, '../data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Create datastores (like MongoDB collections)
const databases = {
  users: new Datastore({ filename: path.join(dataDir, 'users.db'), autoload: true }),
  products: new Datastore({ filename: path.join(dataDir, 'products.db'), autoload: true }),
  carts: new Datastore({ filename: path.join(dataDir, 'carts.db'), autoload: true }),
  orders: new Datastore({ filename: path.join(dataDir, 'orders.db'), autoload: true }),
  wishlists: new Datastore({ filename: path.join(dataDir, 'wishlists.db'), autoload: true }),
};

// Enable indices
databases.users.ensureIndex({ fieldName: 'email', unique: true });
databases.users.ensureIndex({ fieldName: 'createdAt' });
databases.products.ensureIndex({ fieldName: 'category' });
databases.orders.ensureIndex({ fieldName: 'userId' });

console.log('✅ NeDB Local Database Connected');

module.exports = databases;
