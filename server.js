import express from "express";
const app = express();

app.use(express.static("static"));

const PORT = process.env.PORT || 3000; 
app.listen(PORT, () => console.log(`Rodando na porta ${PORT}`));
