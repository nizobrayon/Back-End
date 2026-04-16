import express from "express";

const router = express.Router();
router.get("/", (req, res) => {
  res.send("Lista de tipos");
});

router.post("/", (req, res) => {
  const dados = req.body;
  res.send(`Tipo criado: ${JSON.stringify(dados)}`);
});

export default router;