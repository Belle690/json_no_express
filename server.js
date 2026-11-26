//Exercício 3.2 — Integrando store.js nas Rotas do Express.

// Exercício 3.2

import express from "express";
import { lerMensagens, salvarMensagens } from "./store.js";

const app = express();

const PORT = 3000;

// Rota para visualizar as mensagens
app.get("/mensagens", async (req, res) => {
    try {
        res.json(await lerMensagens());

    } catch (erro) {
        res.status(500).json({ erro: "Erro na leitura" });
    }
});

// Rota para testar a gravação
app.get("/exemplo-salvar", async (req, res) => {
    try {
        const lista = await lerMensagens();

        lista.push({
            id: Date.now(),
            usuario: "Aluno",
            texto: "Mensagem gravada no disco!"
        });

        await salvarMensagens(lista);

        res.json({
            gravado: true,
            total: lista.length
        });

    } catch (erro) {
        res.status(500).json({ erro: "Falha ao gravar" });
    }
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});