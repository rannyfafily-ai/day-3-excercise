const prompt = require("prompt-sync")({ sigint: true });

const Name = prompt("Nama: ");
const Age = Number(prompt("Umur: "));
const status = String(prompt("Status: "));
const birthDate = String(prompt("Tanggal lahir:"))