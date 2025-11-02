const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const cors = require('cors');
const imageRoutes = require('./routes/landingPageImageRoutes')
require('dotenv').config();
const app = express();
// serve the shared folder
app.use('/shared', express.static(path.join(__dirname, 'shared'), {
	etag: false
}));
app.use('/api', imageRoutes)
//import routes here
const authRoutes = require('./routes/auth');
const vendorRoutes = require('./routes/vendors');
// import the categories route
const categoriesRoute = require('./routes/categories');
app.use(cors());
app.use(express.json());


//use routes
app.use('/api/vendors', vendorRoutes);
app.use('/api/categories', categoriesRoute);



// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/shaadi', {
	useNewUrlParser: true,
  	useUnifiedTopology: true,
}).then(() => console.log('MongoDB connected'))
  .catch((err) => console.error(err));

  app.use('/api/auth', authRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
