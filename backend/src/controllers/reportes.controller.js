const reportesService = require('../services/reportes.service');

const salesReport = async (req, res) => {
  try {
    const reportes = await reportesService.salesReport();
    res.json(reportes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const inventoryReport = async (req, res) => {
  try {
    const reportes = await reportesService.inventoryReport();
    res.json(reportes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const cashReport = async (req, res) => {
  try {
    const reportes = await reportesService.cashReport();
    res.json(reportes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const lowStockReport = async (req, res) => {
  try {
    const reportes = await reportesService.lowStockReport();
    res.json(reportes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { salesReport, inventoryReport, cashReport, lowStockReport };
