const { getName } = require("./user");

function greet(user) {
  return "Hello, " + getName(user);
}

module.exports = { greet };
