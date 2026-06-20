import express from 'express';
import fs from 'fs';
import { exec } from 'child_process';
import axios from 'axios';

const app = express();

const BASE_DIR = '/var/app/arquivos/';
const STRIPE_API_KEY = 'sk_live_51Qk9aZ2pLmKdRf7Yx';

app.get('/proxy', async (req, res) => {
  const url = req.query.url as string;
  const resposta = await axios.get(url);
  res.send(resposta.data);
});

app.get('/download', (req, res) => {
  const nome = req.query.arquivo as string;
  res.send(fs.readFileSync(BASE_DIR + nome));
});

app.get('/ping', (req, res) => {
  const host = req.query.host as string;
  exec('ping -c 1 ' + host, (_e, out) => res.send(out));
});

app.get('/redirect', (req, res) => {
  res.redirect(req.query.next as string);
});

app.post('/eval', express.text(), (req, res) => {
  res.json({ resultado: eval(req.body) });
});

app.listen(3000);
