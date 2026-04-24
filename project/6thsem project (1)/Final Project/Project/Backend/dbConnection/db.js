const mongoose = require('mongoose');

module.exports = () => {
  //mongoose.connect('mongodb+srv://tajparaprincy:sdy2wQlvcGa9gmCB@clusterprincy.82jwv.mongodb.net//PropertyDB')
 mongoose.connect("mongodb://localhost:27017/PropertyDB")
  .then(() => console.log('database connected successfully')).catch(error => console.error('database connection error:', error));
};



