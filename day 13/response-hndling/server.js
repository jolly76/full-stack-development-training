//inmport express packaage
import express from "express";

//create app vaiable
const app = express();

//define poryt number
const port = 3000;

//define our request passsing
app.use(express.json());

//api section
app.get('/test',(req,res)=>{
    res.send('api is working')
})
//start server
app.listen(port, () => {
  console.log("server started at pport 3000 ${port}");
});
