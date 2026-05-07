const express = require('express');
const sql = require('mysql2');
const cors=require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const details = {
    "host": "localhost",
    "port": 3306,
    "database": "day14",
    "user": "root",
    "password": "shivam12345"
}

app.get("/emp", (req, res) => {
    const connection = sql.createConnection(details);
    connection.connect();
    const textQuery = "select * from users";
    connection.query(textQuery, (err, result) => {
        if (err == null) {
            res.json(result);
        } else {
            res.json(err);
        }
    })
    connection.end();
})

app.get("/emp/:id", (req, res) => {
    const connection = sql.createConnection(details);
    connection.connect();
    const textQuery = `select * from users where id=${req.params.id}`;
    connection.query(textQuery, (err, result) => {
        if (err == null) {
            res.json(result[0]);
        } else {
            res.json(err);
        }
    })
    connection.end();
})

app.post("/emp", (req, res) => {
    const connection = sql.createConnection(details);
    connection.connect();

    const textQuery = `insert into users(name,address) values('${req.body.name}','${req.body.address}')`;
    connection.query(textQuery, (err, result) => {
        if (err == null) {
            res.json(result);
        } else {
            res.json(err);
        }
    })
    connection.end();
})

app.put("/emp/:id", (req, res) => {
    const connection = sql.createConnection(details);
    connection.connect();

    const iid=req.params.id;
    const textQuery = `update users set name='${req.body.name}',address='${req.body.address}' where id=${iid}`;
    connection.query(textQuery, (err, result) => {
        if (err == null) {
            res.json(result);
        } else {
            res.json(err);
        }
    })
    connection.end();
})


app.delete("/emp/:id", (req, res) => {
    const connection = sql.createConnection(details);
    connection.connect();

    const iid=req.params.id;
    const textQuery = `delete from users where id=${iid}`;
    connection.query(textQuery, (err, result) => {
        if (err == null) {
            res.json(result);
        } else {
            res.json(err);
        }
    })
    connection.end();
})

const port = 9999;
app.listen(port, () => {
    console.log(`http://127.0.0.1:${port}/emp`);
});