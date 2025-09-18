const express = require('express');
const app = express();
require('dotenv').config()
const port = process.env.port || 2100

app.listen(port, () => {
    console.log('server started', port)
})