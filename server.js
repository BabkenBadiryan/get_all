const fs = require("fs");
const path = require("path");
const PORT = process.env.PORT || 3000;
const express = require("express");
const app = express();

// Ստատիկ Ֆայլեր > HTML, Css, Js;
app.use(express.static(path.join(__dirname, "public")));

// quotes.json > JSON_ին կարդալ Ստանալաով Ֆայլ Սիստեմից > Տեղադրել Զանգվածում;
let quotes = [];

const JSON_Name = "./quotes.json";

// fs.existsSync(JSON_Name) ? console.log("includes") : console.log("nothing");
const json_quotes = path.join(__dirname, "quotes.json");

function work () {
    try {
        const resultat_object = fs.readFileSync(json_quotes, { encoding : "utf-8", flag : "r" });

        quotes = JSON.parse(resultat_object);

        console.log(quotes); // Եթե Ուղղարկենք FrontEnd > Կստանանք quotes_ի ներսից Բոլոր Տվյալններին;

        if(!Array.isArray(quotes)) { // Եթե Զանգված Չե;
            console.log("quoutes.json must ve an array");
            quotes = [];
        }

    }
    catch (err) {
        console.log(err + ' ' + "Չունենք Տվյալններ JSON_ում");
        quotes = [];
    }
}
work();

// Վերջնական Ուղղարկում առժեքններին Դեպի FrontEnd;
app.get("/api/horinac", (req, res) => {
    if(!quotes || quotes.length === 0) {
        return res.status(500).json({ error : "Զանգվածը Դատարկ է, Կամ Այն Զանգված Չի" });
    }

    const random_quotes = Math.floor(Math.random() * quotes.length);
    res.json(quotes[random_quotes]);
});

app.listen(PORT, () => {
    console.log("Server Running at http://localhost:3000");
});

// quotes_ում է Գտնվում Արդեն իսկ Պատրաստ Object_ը,
// Ուղղարկել FrontEnd quotes_ին;


