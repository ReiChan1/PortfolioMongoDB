const express = require('express');
const path = require('path');
const app = express();
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/USG', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => {
    console.log('✅ Connected to MongoDB');
    app.listen(8080, () => {
      console.log('🚀 Server running at http://localhost:8080');
    });
  })
  .catch(err => console.error('❌ MongoDB connection error:', err));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'MongoFiles/views'));
app.use(express.static(__dirname));

const page1Routes = require('./multiRoutes/webpage1');
const page2Routes = require('./multiRoutes/webpage2');
const page3Routes = require('./multiRoutes/webpage3');
const page4Routes = require('./multiRoutes/webpage4');

app.use('/page1', page1Routes);
app.use('/page2', page2Routes);
app.use('/acilo', page3Routes); 
app.use('/page4', page4Routes);

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'home.html'));
});
