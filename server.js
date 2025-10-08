import express from "express";
const app = express();

app.use(express.static("static")); 
app.listen(10000, () => console.log("Rodando na porta 10000"));
