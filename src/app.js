import express from "express"
import {engine}from "express-handlebars"
import path from "path"
import { fileURLToPath } from "url";
import axios from "axios";
import { log } from "console";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express()
const PORT = 3000
const API_URL = "https://officeapi.akashrajpurohit.com/quote/random"
// Exemplo em memória no Node.js / Express
let cacheDiario = {
  ultimaData: null,
  dados: null
};
// Configurações Padrões
//     Template Engine
    app.engine("handlebars",engine({defaultLayout: "main",
        layoutsDir: path.join(__dirname, "views/layout")
    }))
    app.set("view engine","handlebars")
    app.set("views",path.join(__dirname,"views"))

    app.use(express.static("public"))

async function buscarCitacaoDiaria() {
  const hoje = new Date().toISOString().split('T')[0];

  if (cacheDiario.ultimaData === hoje && cacheDiario.dados) {
    console.log('Retornando citação do dia...');
    return cacheDiario.dados;
  }
  try {
     const citacaoDiaria = await axios.get(API_URL);
     cacheDiario.ultimaData = hoje;
     cacheDiario.dados = citacaoDiaria.data;
     console.log(citacaoDiaria.data)
     return citacaoDiaria.data;
  }
  catch(e) {
    console.error(e)
  }

}


app.get("/home",async (req,res)=> {
    const dadosCitacao = await buscarCitacaoDiaria()
    res.render("index",{citacao:dadosCitacao})
})


app.listen(PORT,()=> {
    console.log(`Servidor rodando na porta ${PORT}`);
    
})