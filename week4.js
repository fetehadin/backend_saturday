//Basic installation
const express = require('express');
const app = express();
const PORT = 3000;
//Basic Routes
app.get('/', (req,res)) => {
    res.send("Hello from fetehadin");
});

//JSON Routes
app.get('/api/user', (req,res) =>{
    res.json{
        {
            id:5,
            name:"Fetehadin"
        }
    };

});

app.listen(PORT,()=>{
    console.log('Express server running on port ${PORT}')
});