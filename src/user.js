function getDisplayName(user) {
  if (!user) return "guest";
  return user.name.trim();
}

module.exports = { getDisplayName };
