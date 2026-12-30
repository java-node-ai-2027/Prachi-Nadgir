
require('dotenv').config();

const path = require('path');

const session = require('express-session')
const MongoDbStore = require('connect-mongodb-session')(session)

const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');

const errorController = require('./controllers/PagenotFound');
const User = require('./models/user');

const app = express();
const store = new MongoDbStore({
  uri : process.env.MONGODB_URI,
  collections : 'sessions'
});

app.set('view engine', 'ejs');
app.set('views', 'views');

// app.use((req, res, next) => {
//   const cookie = req.get('Cookie') || '';
//   req.isLoggedIn = cookie.split(';').some(
//     part => part.trim() === 'isLoggedIn=true'
//   );
//   next();
// });

const adminRoutes = require('./routes/admin');
const shopRoutes = require('./routes/shop');
const authRoutes = require('./routes/auth');



app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({secret:'my secret', resave:false,saveUninitialized:false,store:store}))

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
app.use(authRoutes);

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
