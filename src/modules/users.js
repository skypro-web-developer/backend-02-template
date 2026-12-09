const fs = require("fs");
const path = require("path");

const usersPath = path.join(__dirname, "../data/users.json");

const getUsers = () => {
  return fs.readFileSync(usersPath, "utf-8");
};

module.exports = getUsers;
