const rolesService = require('../services/roles.service');

const list = async (req, res) => {
  try {
    const roles = await rolesService.listRoles();
    res.json(roles);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { list };
