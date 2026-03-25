const params = new URLSearchParams(window.location.search);
const guest = params.get('to') || "Tamu Undangan";
document.getElementById("guestName").innerText = guest;

const couple = CONFIG.pengantinWanita + " & " + CONFIG.pengantinPria;
document.getElementById("couple").innerText = couple;
document.getElementById("coupleContent").innerText = couple;

document.getElementById("akad").innerText = CONFIG.akad;
document.getElementById("resepsi").innerText = CONFIG.resepsi;

let startY = 0;

const ribbon = document.getElementById("ribbon");

ribbon.addEventListener("mousedown", (e) => {
  startY = e.clientY;
});

ribbon.addEventListener("mousemove", (e) => {
  let move = startY - e.clientY;
  if (move > CONFIG.tarikMinimal) openInvite();
});

ribbon.addEventListener("touchstart", (e) => {
  startY = e.touches[0].clientY;
});

ribbon.addEventListener("touchmove", (e) => {
  let move = startY - e.touches[0].clientY;
  if (move > CONFIG.tarikMinimal) openInvite();
});

function openInvite() {
  document.getElementById("cover").style.display = "none";
  document.getElementById("content").style.display = "block";
}
