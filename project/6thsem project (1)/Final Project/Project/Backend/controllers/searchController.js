const Property = require('../models/propertyModel');

const searchProperties = async (req, res) => {
  const { type, value1, value2 } = req.body;
  let query = {};

  switch (type) {
    case 'all':
      query = {};
      break;
    case 'rent':
      query = { rentAmount: { $lte: Number(value1) } };
      break;
    case 'sell':
      query = { sellAmount: { $lte: Number(value1) } };
      break;
    case 'location':
      query = { city: value1 };
      break;
    case 'propertyType':
      query = { propertyType: value1 };
      break;
    case 'rentSell':
      if (!value1 || !value2) {
        return res.status(400).send('Both rent amount and sell amount are required');
      }
      query = { rentAmount: { $lte: Number(value1) }, sellAmount: { $lte: Number(value2) } };
      break;
    default:
      return res.status(400).send('Invalid search type');
  }

  try {
    const results = await Property.find(query);
    res.json(results);
  } catch (err) {
    res.status(500).send('Server error');
  }
};

module.exports = {
  searchProperties,
};
