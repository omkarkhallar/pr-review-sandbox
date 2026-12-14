const { getName } = require("./user");

function profileTitle(user) {
  return getName(user).toUpperCase();
}

module.exports = { profileTitle };
