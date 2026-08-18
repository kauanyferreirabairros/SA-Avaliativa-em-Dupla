import "dotenv/config";
import express from "express";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

const app = express();

app.use(express.json());

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL
});

const prisma = new PrismaClient({
    adapter
});

app.get("/", (req, res) => {
    res.json({
        mensagem: "API Sawiller funcionando"
    });
});

app.post("/equipes", async (req, res) => {
    try {
        const { nome, especialidade } = req.body;

        const equipe = await prisma.equipe.create({
            data: {
                nome,
                especialidade
            }
        });

        res.status(201).json(equipe);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            erro: "Erro ao criar equipe"
        });
    }
});

app.get("/equipes", async (req, res) => {
    try {
        const equipes = await prisma.equipe.findMany();

        res.json(equipes);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            erro: "Erro ao buscar equipes"
        });
    }
});

app.get("/equipes/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        const equipe = await prisma.equipe.findUnique({
            where: { id }
        });

        if (!equipe) {
            return res.status(404).json({
                erro: "Equipe não encontrada"
            });
        }

        res.json(equipe);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            erro: "Erro ao buscar equipe"
        });
    }
});

app.put("/equipes/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { nome, especialidade } = req.body;

        const equipe = await prisma.equipe.update({
            where: { id },
            data: {
                nome,
                especialidade
            }
        });

        res.json(equipe);
    } catch (erro) {
        console.error(erro);
        res.status(404).json({
            erro: "Equipe não encontrada"
        });
    }
});

app.delete("/equipes/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        await prisma.equipe.delete({
            where: { id }
        });

        res.json({
            mensagem: "Equipe deletada com sucesso"
        });
    } catch (erro) {
        console.error(erro);
        res.status(404).json({
            erro: "Equipe não encontrada"
        });
    }
});

app.post("/desenvolvedores", async (req, res) => {
    try {
        const { nome, email, equipeId } = req.body;

        const desenvolvedor = await prisma.desenvolvedor.create({
            data: {
                nome,
                email,
                equipeId
            }
        });

        res.status(201).json(desenvolvedor);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            erro: "Erro ao criar desenvolvedor"
        });
    }
});

app.get("/desenvolvedores", async (req, res) => {
    try {
        const desenvolvedores = await prisma.desenvolvedor.findMany({
            include: {
                equipe: true
            }
        });

        res.json(desenvolvedores);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            erro: "Erro ao buscar desenvolvedores"
        });
    }
});

app.get("/desenvolvedores/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        const desenvolvedor = await prisma.desenvolvedor.findUnique({
            where: { id },
            include: {
                equipe: true
            }
        });

        if (!desenvolvedor) {
            return res.status(404).json({
                erro: "Desenvolvedor não encontrado"
            });
        }

        res.json(desenvolvedor);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            erro: "Erro ao buscar desenvolvedor"
        });
    }
});

app.put("/desenvolvedores/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { nome, email, equipeId } = req.body;

        const desenvolvedor = await prisma.desenvolvedor.update({
            where: { id },
            data: {
                nome,
                email,
                equipeId
            }
        });

        res.json(desenvolvedor);
    } catch (erro) {
        console.error(erro);
        res.status(404).json({
            erro: "Desenvolvedor não encontrado"
        });
    }
});

app.delete("/desenvolvedores/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        await prisma.desenvolvedor.delete({
            where: { id }
        });

        res.json({
            mensagem: "Desenvolvedor deletado com sucesso"
        });
    } catch (erro) {
        console.error(erro);
        res.status(404).json({
            erro: "Desenvolvedor não encontrado"
        });
    }
});

app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});