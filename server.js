import express from 'express'
import mysql from 'mysql'
import cors from 'cors'
const app = express()
const port = 3000

app.use(cors())
app.use(express.json())

const con = mysql.createConnection({
    host: "localhost",
    user: "root",
    password : '',
    database:"ora_vision_db"
});

app.get('/api/products', (req, res) => {
    const sql = "SELECT * FROM products";
    con.query(sql, (err, result) => {
        if (err) {
            console.error("Erreur SQL :", err);
            return res.status(500).json(err);
        }
        res.json(result);
    });
})

app.post('/api/user/create',(req,res) => {
    const {first_name,last_name,email,password} = req.body
    const sql = "Insert into users (first_name,last_name,email,password) values (?,?,?,?)"

    con.query(sql,[first_name,last_name,email,password],(err,result)=> {
        if (err) return res.status(500).json(err);
        res.status(201).json({message: "Utilisateur enregistré"})
    })
})

con.connect ((err) => {
    if (err) {
        console.error("Erreur de connection : " + err.stack)
    return;
    }
    console.log ("Connection a la bdd reussi")
})

app.listen(port,()=> {
    console.log("Serveur est en ligne ")
})