const express = require('express');
const cors = require('cors');
const app = express();
const apiRouter = require("./api.js")
const { quotes } = require('./data');
const { getRandomElement } = require('./utils');

app.use(cors());
app.use(express.static('public'));
app.use(express.json())
app.use("/api", apiRouter)

// export app for use in main.js and for testing
module.exports = {
  app
};

