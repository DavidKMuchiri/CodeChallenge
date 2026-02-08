const express = require('express');
const cors = require('cors');
const uploadImage = require("./uploadImage");

const fetch = (...args) =>
    import('node-fetch').then(({default: fetch}) => fetch(...args));

 

const CLIENT_ID = process.env.CLIENT_ID;
const CLIENT_SECRET = process.env.CLIENT_SECRET;

const app = express();

app.use(cors());

app.use(express.urlencoded({extended: false, limit: "25mb"}));
app.use(express.json({limit: "25mb"}));

app.use((req, res, next) =>{
    res.setHeader("Access-Control-Allow-Origin", "*");
    next();
});

app.get('/', (req, res) =>{
    res.json("code challenge server");
})

// code being passed from frontend
app.get('/getAccessToken', async (req, res) =>{
    const params = `?client_id=${CLIENT_ID}&client_secret=${CLIENT_SECRET}&code=${req.query.code}`;
    // console.log("params", params);

    // console.log("req.query.code", req.query.code);
    await fetch(`https://github.com/login/oauth/access_token${params}`, {
        method: "POST",
        headers: {
            "Accept": "application/json"
        }
    }).then(response => response.json())
    .then(data =>{
        // console.log(data);
        res.json(data);
    })
});

// getUserData
// access token is going to be passed in as an Authorization header
app.get('/getUserData', async (req, res) =>{
    req.get("Authorization"); // bearer ACCESSTOKEN

    await fetch("https://api.github.com/user", {
        method: "GET",
        headers: {
            "Authorization" : req.get("Authorization") // bearer ACCESSTOKEN
        }
    }).then(response => response.json())
    .then(data =>{
        // console.log(data);
        res.json(data);
    })
});
 
  
app.post('/uploadImage', (req, res) =>{
    uploadImage(req.body.image)
    .then(url => res.json(url))
    .catch(err => res.status(500).send(err));
})
  


app.listen(process.env.PORT || 4000, () =>{
    console.log(`Server running on port ${process.env.PORT}`);
})
