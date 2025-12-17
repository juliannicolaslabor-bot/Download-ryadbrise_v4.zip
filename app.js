const WHATSAPP_NUMBER = "33662072950";
let selectedSide = "Gauche";
let selectedGlass = "Pare-brise avant";

const bottomGlass = document.getElementById("bottomGlass");
const segLeft = document.getElementById("segLeft");
const segRight = document.getElementById("segRight");

function normalize(kind){
  if(kind==="Vitre avant") return selectedSide==="Gauche"?"Vitre avant gauche":"Vitre avant droite";
  if(kind==="Vitre arrière") return selectedSide==="Gauche"?"Vitre arrière gauche":"Vitre arrière droite";
  if(kind==="Custode") return selectedSide==="Gauche"?"Custode gauche":"Custode droite";
  return kind;
}

function setGlass(g){
  selectedGlass = g;
  bottomGlass.textContent = g;
  document.querySelectorAll(".glass-card").forEach(b=>{
    b.classList.toggle("active",
      b.dataset.glass===g || normalize(b.dataset.glassKind)===g
    );
  });
}

segLeft.onclick=()=>{selectedSide="Gauche";setGlass(normalize(selectedGlass.split(" ").slice(0,2).join(" ")))};
segRight.onclick=()=>{selectedSide="Droite";setGlass(normalize(selectedGlass.split(" ").slice(0,2).join(" ")))};

document.querySelectorAll("[data-glass]").forEach(b=>b.onclick=()=>setGlass(b.dataset.glass));
document.querySelectorAll("[data-glass-kind]").forEach(b=>b.onclick=()=>setGlass(normalize(b.dataset.glassKind)));

function formatDateFR(d){
  if(!d) return "-";
  const [y,m,da]=d.split("-");
  return da+"/"+m+"/"+y;
}

function send(){
  const name=document.getElementById("name").value;
  const phone=document.getElementById("phone").value;
  const address=document.getElementById("address").value;
  const date=formatDateFR(document.getElementById("date").value);
  const slot=document.getElementById("slot").value;
  const notes=document.getElementById("notes").value;

  const msg=`Bonjour Ryadbrise,

Changement de vitrage (déplacement).

Vitrage : ${selectedGlass}
Nom : ${name}
Téléphone : ${phone}
Adresse : ${address}
Date : ${date} / ${slot}

Notes : ${notes}

Je joins sur WhatsApp : attestation d’assurance + carte grise.`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`);
}

document.getElementById("ctaTop").onclick=send;
document.getElementById("ctaForm").onclick=send;
document.getElementById("ctaBottom").onclick=send;

setGlass(selectedGlass);
