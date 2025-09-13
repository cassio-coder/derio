const express = require('express');
const path = require('path');
const app = express();
const fs = require('fs');
const mongoose = require("mongoose");

main().catch(erro => console.log(erro))

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/teste")
    const gatoSchema = new mongoose.Schema({
        nome: String
    });
    gatoSchema.methods.speak = function speak(){
        const saudacoes = this.nome ? "miauummm " + this.nome : "no name?";
        console.log(saudacoes)
    }
    const gato = mongoose.model("gatos", gatoSchema);
    const silence  = new gato({nome: "silence"})
    silence.save()
    silence.speak()
    console.log(silence.nome);
    
    // o codigo abaixo usa com muita frequencia o try catch para localizar e resolve erros conscistentes na hora da progamacao do codigo
    try {
    const ter = new mongoose.Schema({
        blog: String,
        titl : String,
        author : String,
        status : Boolean
    })
    //NB: Por ser um codigo que uso com muita frequencia o try catch e pelo facto de que todos os pequenos bloco de codigo precisa de um pai para funcionar correctamente colocou-se cada bloco dentro de outro.
        try{
            // Aqui criamos o modelo(obj) que iremos utilizar para criar criar uma instacia
            const newModel = mongoose.model("novoModelo", ter);
                try{
                    //Abaixo mostra a intancia do medelo/model criado a cima para criar um novo obejto
                    const newInfo = new newModel({
                        nome: "hector",
                        blog : "Era uma vez um gato chamaado hector, e ele vivia numa cidade chamada gatolandia e todos eram felizes",
                        titl: "Um gato sarrado",
                        author : "Cassio Cuinhane",
                        status : true
                    })
                    // a linha abaixo mostra um o codigo que faz com que a instacia acima seja salva
                    newInfo.save()
                    } catch(errohere){
                    console.error("erro ao adicionar um obj: " + errohere.message)
                    }
        } catch (err0){
            console.error("erro ao criar um modelo: " + err0.message)
        }
    } catch (err){
        console.error("erro no esquema ter: " + err.message)
    } 
}



app.get('/Grupos', (req, res) => {
    res.json({
        nome: "eu",
        desc: "hfkvtgcmfhxcgftxmdcm",
    })
})
const caminho = path.join(__dirname, 'index.html');
fs.readFile(caminho, 'utf-8', (err, data) => {
    if (err) {
        res.status(500).send('Erro ao ler o arquivo');
        return;
    }
    app.get('/', (req, res) => {
        res.send(data);
    });
})
const port = process.env.PORT || 3000;
app.listen(port,()=> console.log(`Server running on port ${port}`));