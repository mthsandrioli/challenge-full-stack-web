require("reflect-metadata");
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const AppDataSource = require('./config/data-source');

const app = express();
app.use(cors());
app.use(express.json());

const studentRoutes = require('./src/routes/student.routes');
app.use('/api/students', studentRoutes);

const port = process.env.PORT || 3001;

AppDataSource.initialize()
    .then(() => {
        console.log("Data Source has been initialized!");
        app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
        });
    })
    .catch((err) => {
        console.error("Error during Data Source initialization", err);
    });

app.get('/', (req, res) => {
  res.send('API is running!');
});