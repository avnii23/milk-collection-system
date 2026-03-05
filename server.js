const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const milkRoutes = require('./routes/milkRoutes');
require('./db');

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.use('/api', milkRoutes);

app.listen(3000, () => {
console.log("Server running on port 3000");
});