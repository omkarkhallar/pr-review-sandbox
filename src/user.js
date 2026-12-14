function getName(user) {
  if (!user) return "guest";
  const name = user.name;
  return name.trim();
}

module.exports = { getName };
