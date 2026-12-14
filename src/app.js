const express = require("express");
const logger = require("./middlewares/logger");
const cors = require("./middlewares/cors");
const { notFound, errorHandler } = require("./middlewares/errors");
const routes = require("./routes");

const app = express();

app.use(logger);
app.use(cors);
app.use(express.json());
app.use(routes);
app.use(notFound);
app.use(errorHandler);

module.exports = app;
