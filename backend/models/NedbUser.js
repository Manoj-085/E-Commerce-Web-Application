const bcrypt = require('bcryptjs');
const databases = require('../config/nedb');

class User {
  constructor(data) {
    this._id = data._id || null;
    this.name = data.name;
    this.email = data.email;
    this.password = data.password;
    this.role = data.role || 'user';
    this.avatar = data.avatar || '';
    this.address = data.address || {};
    this.phone = data.phone || '';
    this.isActive = data.isActive !== false;
    this.createdAt = data.createdAt || new Date();
    this.updatedAt = data.updatedAt || new Date();
  }

  async save() {
    // Hash password if modified
    if (this.password && !this.password.startsWith('$2')) {
      this.password = await bcrypt.hash(this.password, 12);
    }
    this.updatedAt = new Date();

    return new Promise((resolve, reject) => {
      if (this._id) {
        databases.users.update({ _id: this._id }, this, {}, (err, numReplaced) => {
          if (err) reject(err);
          else resolve(this);
        });
      } else {
        databases.users.insert(this, (err, doc) => {
          if (err) reject(err);
          else {
            this._id = doc._id;
            resolve(this);
          }
        });
      }
    });
  }

  async matchPassword(enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
  }

  static findOne(query) {
    return new Promise((resolve, reject) => {
      databases.users.findOne(query, (err, doc) => {
        if (err) reject(err);
        else resolve(doc ? new User(doc) : null);
      });
    });
  }

  static findById(id) {
    return new Promise((resolve, reject) => {
      databases.users.findOne({ _id: id }, (err, doc) => {
        if (err) reject(err);
        else resolve(doc ? new User(doc) : null);
      });
    });
  }

  static find(query = {}) {
    return new Promise((resolve, reject) => {
      databases.users.find(query, (err, docs) => {
        if (err) reject(err);
        else resolve(docs.map(doc => new User(doc)));
      });
    });
  }
}

module.exports = User;
