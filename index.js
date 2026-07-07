import express from 'express'
import dotenv from "dotenv"
import bootstrap from "./src/app.controller.js"
dotenv.config ({path:"./src/config/dev.env"})
const app = express()
const port = process.env.PORT ||80;



app.get('/', (req, res) => res.send('Hello World!'))
bootstrap(app,express)
console.log(process.env.PORT);
app.listen(port, () => console.log(`server is runing in app listening on port ${port}!`))