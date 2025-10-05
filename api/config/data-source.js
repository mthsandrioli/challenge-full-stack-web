require('dotenv').config();
const { DataSource } = require("typeorm");

const AppDataSource = new DataSource({
    type: "postgres",
    url: process.env.DATABASE_URL,
    entities: [
        __dirname + "/../src/entities/*.js"
    ],
    synchronize: true,
});

module.exports = AppDataSource;
