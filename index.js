import express from "express";
import axios from "axios";
import dotenv from "dotenv";

const app = express();
const port = 3000;
const URL = "https://api.openweathermap.org/data/2.5/forecast";

//Variabili di enviroment
dotenv.config();
const API_KEY = process.env.API_KEY;


app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

app.get("/", (req,res) => {
    res.render("index.ejs");
});

app.post("/weather", async (req,res) => {

    try {
        //Richiesta a OpenWeather app del meteo di domani date le cardinalità
        const result = await axios.get(URL,{ 
            params: {
                lat: req.body.lat,
                lon: req.body.lon,
                appid: API_KEY,
                units: "metric"
            }
        });

        //Impostare la data di domani 12:00
        const domani = new Date();
        domani.setDate(domani.getDate() + 1);
        const dataString = domani.toISOString().split('T')[0];
        const target = `${dataString} 12:00:00`;

        //Trovare le condizioni meteo della stringa di domani a 12:00
        const overcast = result.data.list.find(item => item.dt_txt === target);

        if (!overcast) {
            throw new Error("Overcast not Found");
        }

        const meteoDomani = overcast.weather[0].main;
        const descrizione = overcast.weather[0].description;
        

        res.render("index.ejs", {weather: meteoDomani, description: descrizione});

    } catch (error) {
        console.log(error);
        res.render("index.ejs", {error: "Oops! Coordinates not found or API issue. Try again!"});
    }
});



app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});