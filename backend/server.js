
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());

app.get('/student-details', (req, res) => {
    res.json({
        name: "Ritishaa Anand",
        rollNumber: "2023BEC0014",
        registerNumber: "14"
    });
});


app.listen(5000, () => console.log("Backend running"));