const express = require('express');
const router = express.Router();
const Document = require('../MongoFiles/models/Document'); 

router.get('/mongo-view', async (req, res) => {
  try {
    const documents = await Document.find();
    res.render('mongo-view', { documents });
  } catch (err) {
    console.error('❌ Error fetching documents:', err);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
