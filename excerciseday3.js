const prompt = require("prompt-sync")({ sigint: true });

const Name = prompt("Nama: ");
const Age = Number(prompt("Umur: "));
const status = String(prompt("Status: "));
const birthDate = String(prompt("Tanggal lahir:"))
const Pensiun = 65
const lamapensiun = Pensiun - Age
if (sisaTahun > 0) {console.log('Sisa waktu menuju pensiun:} else {console.log(Anda sudah memasuki usia pensiun')}
