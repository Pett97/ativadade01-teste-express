var express = require('express');
var router = express.Router();

let USUARIOS = require("../data/usuarios");

router.get('/', (req, res) => {
  res.json(USUARIOS);
});

router.get('/:id', (req, res) => {
  const usuario = USUARIOS.find(u => u.id === parseInt(req.params.id));
  if (!usuario) return res.status(404).json({ message: 'Usuário não encontrado' });
  res.json(usuario);
});

router.post('/', (req, res) => {
  const novoUsuario = {
    id: USUARIOS.length ? USUARIOS[USUARIOS.length - 1].id + 1 : 1,
    nome: req.body.nome,
    sobrenome: req.body.sobrenome,
    ano: req.body.ano
  };
  USUARIOS.push(novoUsuario);
  res.status(201).json(novoUsuario);
});

router.put('/:id', (req, res) => {
  const usuario = USUARIOS.find(u => u.id === parseInt(req.params.id));
  if (!usuario) return res.status(404).json({ message: 'Usuário não encontrado' });

  usuario.nome = req.body.nome;
  usuario.sobrenome = req.body.sobrenome;
  usuario.ano = req.body.ano;

  res.json(usuario);
});

router.delete('/:id', (req, res) => {
  USUARIOS = USUARIOS.filter(u => u.id !== parseInt(req.params.id));
  res.status(204).send();
});

module.exports = router;
