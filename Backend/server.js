const express = require("express");
const cors = require("cors");
const mysql = require("mysql");
const bodyParser = require("body-parser");

const app = express();
app.use(cors({ origin: ["http://localhost:5173"] }));
app.use(express.json()); // pour lire le JSON dans le corps des requêtes

// Connexion à MySQL
const db = mysql.createConnection({
    host: "localhost",
    user: "root",         
    password: "",         
    database: "appdoc"
});


db.connect((err) => {
    if (err) throw err;
    console.log("Connecté à la base MySQL");
});

//ajout
app.post("/api/medecins", (req, res) => {
    const { nom, nombreJour, tauxJournalier } = req.body;
    const sql = "INSERT INTO medecin (nom, nombreJour, tauxJournalier) VALUES (?, ?, ?)";
    db.query(sql, [nom, nombreJour, tauxJournalier], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: "Erreur lors de l'insertion" });
        }
        res.json({ message: "Médecin ajouté avec succès !" });
    });
});

//all
app.get("/api/medecins", (req, res) => {
    const sql = "SELECT * FROM medecin";
    db.query(sql, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: "Erreur lors de la récupération" });
        }
        res.json(results);
    });
});

//update
app.put('/api/medecins/:id', (req, res) => {
    const id = req.params.id;
    const { nom, nombreJour, tauxJournalier } = req.body;

    const sql = `
        UPDATE medecin 
        SET nom = ?, nombreJour = ?, tauxJournalier = ?
        WHERE numed = ?
    `;

    db.query(sql, [nom, nombreJour, tauxJournalier, id], (err, result) => {
        if (err) {
            console.error("Erreur lors de la mise à jour :", err);
            return res.status(500).json({ message: "Erreur lors de la mise à jour du médecin." });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Médecin non trouvé." });
        }

        return res.status(200).json({ message: "Médecin mis à jour avec succès." });
    });
});

//delete
app.delete("/api/medecins/:id", (req, res) => {
    const { id } = req.params;
    const sql = "DELETE FROM medecin WHERE numed = ?";
    db.query(sql, [id], (err, result) => {
        if (err) {
            console.error("Erreur suppression :", err);
            return res.status(500).json({ message: "Erreur serveur" });
        }
        res.json({ message: "Médecin supprimé avec succès" });
    });
});


app.listen(8080, () => {
    console.log("Serveur Express démarré sur le port 8080");
});
