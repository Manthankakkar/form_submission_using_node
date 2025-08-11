const { Bus } = require("../models");

exports.createBus = async (req, res) => {
  try {
    const bus = await Bus.create(req.body);
    res.status(201).json(bus);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAvailableBuses = async (req, res) => {
  try {
    const minSeats = parseInt(req.params.seats, 10);
    const buses = await Bus.findAll({ where: { availableSeats: { [require("sequelize").Op.gt]: minSeats } } });
    res.json(buses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
