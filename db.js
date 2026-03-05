const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./milk.db');

db.serialize(() => {

db.run(`CREATE TABLE IF NOT EXISTS milk_collection (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    farmer_id TEXT,
    date TEXT,
    session TEXT,
    milk_type TEXT,
    quantity REAL,
    fat REAL,
    snf REAL,
    rate REAL,
    amount REAL
)`);

});

module.exports = db;