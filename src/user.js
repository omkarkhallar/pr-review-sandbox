function getName(data) {
  // data added
  if (!data) return "guest";
  return data.name.trim();
}

module.exports = { getName };
