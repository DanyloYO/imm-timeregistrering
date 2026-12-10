
function visKlokke() {//миллисекунд 
  const naa = new Date().toLocaleTimeString("no-NO", { hour: "2-digit", minute: "2-digit" })
  document.getElementById("klokke").textContent = naa
}
setInterval(visKlokke, 1000)


const registreringer = []

function visListe() {
  const liste = document.getElementById("liste");
  liste.innerHTML = "";
  for (let i = 0; i < registreringer.length; i++) {
    const li = document.createElement("li");
    li.textContent = registreringer[i];
    liste.appendChild(li);
  }
}

function registrer(type) {
  const tid = document.getElementById("klokke").textContent
  const tekst = "Ola " + type + " kl. " + tid;
  registreringer.push(tekst);
  document.getElementById("melding").textContent = "Takk! " + tekst;
  document.getElementById("valg").hidden = true;
  visListe();
}

document.getElementById("kortKnapp").addEventListener("click",  () => {
  document.getElementById("valg").hidden = false;
  document.getElementById("melding").textContent = "";
});

document.getElementById("innKnapp").addEventListener("click", () => {
  registrer("kom")
});

document.getElementById("utKnapp").addEventListener("click", () => {
  registrer("gikk")
})
