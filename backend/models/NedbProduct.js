const databases = require('../config/nedb');

class Product {
  constructor(data) {
    this._id = data._id || null;
    this.name = data.name;
    this.description = data.description;
    this.price = data.price;
    this.category = data.category;
    this.image = data.image;
    this.images = data.images || [];
    this.stock = data.stock || 0;
    this.reviews = data.reviews || [];
    this.rating = data.rating || 0;
    this.numReviews = data.numReviews || 0;
    this.brand = data.brand || '';
    this.isFeatured = data.isFeatured || false;
    this.discount = data.discount || 0;
    this.createdAt = data.createdAt || new Date();
    this.updatedAt = data.updatedAt || new Date();
  }

  async save() {
    this.updatedAt = new Date();
    return new Promise((resolve, reject) => {
      if (this._id) {
        databases.products.update({ _id: this._id }, this, {}, (err) => {
          if (err) reject(err);
          else resolve(this);
        });
      } else {
        databases.products.insert(this, (err, doc) => {
          if (err) reject(err);
          else {
            this._id = doc._id;
            resolve(this);
          }
        });
      }
    });
  }

  async deleteOne() {
    return new Promise((resolve, reject) => {
      databases.products.remove({ _id: this._id }, {}, (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }

  static create(data) {
    const product = new Product(data);
    return product.save();
  }

  static findOne(query) {
    return new Promise((resolve, reject) => {
      databases.products.findOne(query, (err, doc) => {
        if (err) reject(err);
        else resolve(doc ? new Product(doc) : null);
      });
    });
  }

  static findById(id) {
    return new Promise((resolve, reject) => {
      databases.products.findOne({ _id: id }, (err, doc) => {
        if (err) reject(err);
        else resolve(doc ? new Product(doc) : null);
      });
    });
  }

  static find(query = {}, sort = {}) {
    return new Promise((resolve, reject) => {
      let cursor = databases.products.find(query);
      
      if (Object.keys(sort).length > 0) {
        Object.entries(sort).forEach(([field, order]) => {
          cursor = cursor.sort({ [field]: order });
        });
      }
      
      cursor.exec((err, docs) => {
        if (err) reject(err);
        else resolve(docs.map(doc => new Product(doc)));
      });
    });
  }

  static countDocuments(query = {}) {
    return new Promise((resolve, reject) => {
      databases.products.count(query, (err, count) => {
        if (err) reject(err);
        else resolve(count);
      });
    });
  }
}

module.exports = Product;
