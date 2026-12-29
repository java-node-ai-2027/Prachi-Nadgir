
require('dotenv').config();

const path = require('path');

const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');

const errorController = require('./controllers/PagenotFound');
const User = require('./models/user');

const app = express();

app.set('view engine', 'ejs');
app.set('views', 'views');

const adminRoutes = require('./routes/admin');
const shopRoutes = require('./routes/shop');

app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

app.use((req, res, next) => {
  User.findOne()
    .then(user => {
      req.user = user;
      next();
    })
    .catch(err => {
      next(err);
    });
});

app.use('/admin', adminRoutes);
app.use(shopRoutes);

app.use(errorController.get404);

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    return User.findOne();
  })
  .then(user => {
    if (!user) {
      const newUser = new User({
        name: 'Max',
        email: 'max@test.com',
        cart: {
          items: []
        }
      });

      return newUser.save();
    }
  })
  .then(() => {
    console.log('MongoDB connected successfully!');
    app.listen(3000);
  })
  .catch(err => {
    console.log(err);
  });
