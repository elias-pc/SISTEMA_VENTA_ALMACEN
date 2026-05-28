const bcrypt = require('bcryptjs');

const users = [];

const findUserByEmail = (email) => {
  return users.find((user) => user.email === email);
};

const createUser = async ({ email, password }) => {
  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = { id: users.length + 1, email, password: hashedPassword };
  users.push(newUser);
  return newUser;
};

const validateUser = async ({ email, password }) => {
  const user = findUserByEmail(email);
  if (!user) {
    return null;
  }

  const isMatch = await bcrypt.compare(password, user.password);
  return isMatch ? user : null;
};

module.exports = { findUserByEmail, createUser, validateUser };
