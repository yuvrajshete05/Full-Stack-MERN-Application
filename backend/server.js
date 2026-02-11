const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const routes = require('./routes/api');

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/assignmentDB')
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.use('/api', routes);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
