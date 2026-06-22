const express = require("express");
const { Pool } = require("pg");
cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "sgsi_server",
    password: "1234",
    port: 5432
});

app.post("/guardar", async (req, res) => {
    const { titulo } = req.body;
    const { descripcion } = req.body;

    await pool.query(
        'INSERT INTO "Articulo" ("Titulo", "descripcion") VALUES ($1, $2)',
        [titulo, descripcion]
    );

    res.send("Guardado");
    
});

app.listen(3000, () => {
    console.log("Servidor iniciado");
});