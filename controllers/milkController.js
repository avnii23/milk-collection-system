const db = require('../db');
const rateConfig = require('../config/rateConfig');

exports.addMilkEntry = (req, res) => {

const { farmer_id, date, session, milk_type, quantity, fat, snf } = req.body;

if (!farmer_id || !date || !session || !milk_type || !quantity || !fat || !snf) {
    return res.status(400).json({ message: "All fields required" });
}

if (quantity <= 0) {
    return res.status(400).json({ message: "Quantity must be greater than zero" });
}

const config = rateConfig[milk_type.toLowerCase()];

if (!config) {
    return res.status(400).json({ message: "Invalid milk type" });
}

if (fat < config.fatMin || fat > config.fatMax) {
    return res.status(400).json({ message: "FAT out of allowed range" });
}

if (snf < config.snfMin || snf > config.snfMax) {
    return res.status(400).json({ message: "SNF out of allowed range" });
}

db.get(
`SELECT * FROM milk_collection WHERE farmer_id=? AND date=? AND session=?`,
[farmer_id, date, session],
(err, row) => { 

if (row) {
return res.status(400).json({ message: "Duplicate entry not allowed" });
}

let rate = config.baseRate + (fat * 2) + (snf * 1);

let amount = rate * quantity;

db.run(
`INSERT INTO milk_collection 
(farmer_id,date,session,milk_type,quantity,fat,snf,rate,amount)
VALUES (?,?,?,?,?,?,?,?,?)`,
[farmer_id,date,session,milk_type,quantity,fat,snf,rate,amount],
function(err){

if(err){
return res.status(500).json({message:"Database error"});
}

res.json({
message:"Milk entry saved successfully",
rate,
amount
});

});

});

};


/* ---------- REPORT API ---------- */

exports.getMilkReport = (req, res) => {

db.all("SELECT * FROM milk_collection", [], (err, rows) => {

if(err){
return res.status(500).json({message:"Database error"});
}

res.json(rows);

});

};