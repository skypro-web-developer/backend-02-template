const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
require("dotenv").config({ quiet: true });
const mongoose = require("mongoose");
const app = require("./app");

const {
  HOST = "127.0.0.1",
  PORT = 3005,
  MONGO_URL = "mongodb://127.0.0.1:27017/library",
} = process.env;

const start = async () => {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("MongoDB подключена");

    app.listen(PORT, HOST, (error) => {
      if (error) {
        console.error("Ошибка запуска сервера:", error.message);
        process.exit(1);
      }
      console.log(`Сервер запущен: http://${HOST}:${PORT}`);
    });
  } catch (error) {
    console.error("Ошибка подключения к MongoDB:", error.message);
    process.exit(1);
  }
};

start();
