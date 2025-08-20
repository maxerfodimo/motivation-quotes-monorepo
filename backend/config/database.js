const { MongoClient } = require('mongodb');

// Database configuration
const DB_CONFIG = {
  mongodb: {
    url: process.env.MONGODB_URI || 'mongodb://localhost:27017',
    dbName: process.env.MONGODB_DB_NAME || 'maxerfodimo',
    options: {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    }
  },
  // Mock database for development
  mock: {
    quotes: [
      {
        id: 1,
        text: "The only way to do great work is to love what you do.",
        author: "Steve Jobs",
        category: "passion",
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 2,
        text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
        author: "Winston Churchill",
        category: "perseverance",
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 3,
        text: "The future belongs to those who believe in the beauty of their dreams.",
        author: "Eleanor Roosevelt",
        category: "dreams",
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 4,
        text: "Don't watch the clock; do what it does. Keep going.",
        author: "Sam Levenson",
        category: "perseverance",
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 5,
        text: "The only limit to our realization of tomorrow is our doubts of today.",
        author: "Franklin D. Roosevelt",
        category: "optimism",
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 6,
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt",
        category: "belief",
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 7,
        text: "It does not matter how slowly you go as long as you do not stop.",
        author: "Confucius",
        category: "perseverance",
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 8,
        text: "The journey of a thousand miles begins with one step.",
        author: "Lao Tzu",
        category: "journey",
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ],
    users: []
  },
  // Future database configurations can be added here
  // postgresql: { ... },
  // mysql: { ... },
  // redis: { ... }
};

// Database type selection
const DB_TYPE = process.env.DB_TYPE || 'mock'; // Default to mock for easy development

class DatabaseManager {
  constructor() {
    this.connection = null;
    this.db = null;
    this.config = DB_CONFIG[DB_TYPE];
    this.mockData = DB_TYPE === 'mock' ? DB_CONFIG.mock : null;
  }

  async connect() {
    try {
      if (DB_TYPE === 'mongodb') {
        return await this.connectMongoDB();
      } else if (DB_TYPE === 'mock') {
        return await this.connectMockDB();
      }
      // Future database connections can be added here
      // else if (DB_TYPE === 'postgresql') {
      //   return await this.connectPostgreSQL();
      // }
      
      throw new Error(`Unsupported database type: ${DB_TYPE}`);
    } catch (error) {
      console.error('Database connection error:', error);
      throw error;
    }
  }

  async connectMongoDB() {
    try {
      this.connection = new MongoClient(this.config.url, this.config.options);
      await this.connection.connect();
      this.db = this.connection.db(this.config.dbName);
      
      console.log(`✅ Connected to MongoDB: ${this.config.dbName}`);
      return this.db;
    } catch (error) {
      console.error('MongoDB connection error:', error);
      throw error;
    }
  }

  async connectMockDB() {
    try {
      // Create a mock database object that mimics MongoDB collections
      this.db = {
        collection: (collectionName) => {
          const data = this.mockData[collectionName] || [];
          return {
            find: (query = {}) => ({
              toArray: async () => data,
              limit: (limit) => ({
                toArray: async () => data.slice(0, limit)
              })
            }),
            findOne: async (query = {}) => {
              if (query.id) {
                return data.find(item => item.id === query.id);
              }
              return data[0];
            },
            countDocuments: async (query = {}) => data.length,
            insertMany: async (documents) => {
              data.push(...documents);
              return { insertedCount: documents.length };
            },
            insertOne: async (document) => {
              data.push(document);
              return { insertedId: document.id };
            },
            updateOne: async (query, update) => {
              const index = data.findIndex(item => item.id === query.id);
              if (index !== -1) {
                data[index] = { ...data[index], ...update.$set };
              }
              return { modifiedCount: index !== -1 ? 1 : 0 };
            },
            deleteOne: async (query) => {
              const index = data.findIndex(item => item.id === query.id);
              if (index !== -1) {
                data.splice(index, 1);
                return { deletedCount: 1 };
              }
              return { deletedCount: 0 };
            }
          };
        }
      };
      
      console.log(`✅ Connected to Mock Database (${Object.keys(this.mockData).length} collections)`);
      return this.db;
    } catch (error) {
      console.error('Mock database connection error:', error);
      throw error;
    }
  }

  async disconnect() {
    try {
      if (this.connection) {
        await this.connection.close();
        console.log('✅ Database connection closed');
      }
    } catch (error) {
      console.error('Database disconnection error:', error);
      throw error;
    }
  }

  getDatabase() {
    return this.db;
  }

  getConnection() {
    return this.connection;
  }

  getDatabaseType() {
    return DB_TYPE;
  }
}

// Singleton instance
const databaseManager = new DatabaseManager();

module.exports = databaseManager; 