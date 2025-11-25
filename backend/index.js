const express = require('express');
const app = express();
const port = 3000;
const fs = require('fs');
const DB_PATH = './db.json';

app.use(express.json());

const readDB = () => {
    const db = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(db);
};

const writeDB = (db) => {
    fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
};

// Login endpoint
app.post("/login", (req, res, next) => {
    const { username, password } = req.body;
    if (username === "user" && password === "userpass") {
        res.json({ "success": true, "role": "user" });
    } else if (username === "admin" && password === "adminpass") {
        res.json({ "success": true, "role": "admin" });
    } else {
        res.status(401).json({ "error": "Invalid credentials" });
    }
});

// Submit form endpoint
app.post("/forms", (req, res, next) => {
    const db = readDB();
    const { ad_soyad, gorev_tarihleri } = req.body;
    const newForm = {
        id: db.nextId,
        ad_soyad,
        gorev_tarihleri,
        timestamp: new Date().toISOString()
    };
    db.forms.push(newForm);
    db.nextId++;
    writeDB(db);
    res.json({
        "message": "success",
        "data": newForm
    });
});

// Get all forms endpoint
app.get("/forms", (req, res, next) => {
    const db = readDB();
    res.json({
        "message":"success",
        "data": db.forms
    });
});

// Delete form endpoint
app.delete("/forms/:id", (req, res, next) => {
    const db = readDB();
    const id = parseInt(req.params.id);
    const formIndex = db.forms.findIndex(form => form.id === id);
    if (formIndex === -1) {
        return res.status(404).json({ "error": "Form not found" });
    }
    db.forms.splice(formIndex, 1);
    writeDB(db);
    res.json({"message":"deleted", "id": id});
});


app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
