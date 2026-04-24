const express = require('express');
const bodyparser = require('body-parser');
const cors = require('cors');
const dbConnect = require('./dbConnection/db');
const signupRoute = require('./routes/signupRoute');
const loginRoute = require('./routes/loginRoute');
const profileRoute = require('./routes/profileRoute');
const cookieParser = require('cookie-parser')
const path = require('path');
const propertyRoute = require('./routes/propertyRoute');
const propDisplayRoute = require('./routes/propDisplayRoute');
const propDisplayAllRoute = require('./routes/propListRoute');
const propSearchRoute = require('./routes/propSearchRoute');
const appointmentRoute = require('./routes/appointmentRoute')
const rescheduleRoute = require('./routes/ResheduleRoute');
const adminRoute = require('./routes/adminRoute');
const feedback = require('./routes/feedbackRoute');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }))
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

dbConnect();

app.use('/signup', signupRoute);
app.use('/login', loginRoute);
app.use('/profile', profileRoute);
app.use('/property', propertyRoute);
app.use('/properties', propDisplayRoute);
app.use('/propertyList', propDisplayAllRoute);
app.use('/search', propSearchRoute);
app.use('/appointment', appointmentRoute);
app.use('/appointments', rescheduleRoute);
app.use('/admin', adminRoute);
app.use('/feedback', feedback);


app.listen(PORT, () => {
  console.log('server is running on port:', { PORT });
})
