const {Pool}= require('pg');
require('dotenv').config();
const pool = new Pool({
    user:'postgres',
    host:'localhost',
    database:'blogdb',
    password:'srl@98!',
    port:5432,
});
module.exports = pool;