const text =
"Harshita Betu…\n\n" +
"Mujhse galti ho gayi.\n" +
"Par ek baat sach hai — maine kabhi tumhe lightly nahi liya.\n\n" +
"Shah Rukh Khan ne kaha tha:\n\n" +
"“Mohabbat mein galti ho sakti hai…\npar mohabbat kam nahi hoti.”\n\n" +
"Aur meri mohabbat tumhare liye kabhi kam nahi hui.\n\n" +
"Bas… thoda sa express karna bhool gaya.";

let i = 0;
const speed = 35;
const typing = document.getElementById("typing");

function typeEffect() {
  if (i < text.length) {
    typing.innerHTML += text.charAt(i) === "\n" ? "<br>" : text.charAt(i);
    i++;
    setTimeout(typeEffect, speed);
  }
}

typeEffect();

function goNext() {
  window.location.href = "sorry.html";
}

/* floating emojis */
const emojis = ["❤️","💔","🥺","✨","🫶"];
const bg = document.querySelector(".bg-emojis");

setInterval(() => {
  const e = document.createElement("span");
  e.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
  e.style.left = Math.random() * 100 + "vw";
  e.style.animationDuration = Math.random() * 3 + 5 + "s";
  bg.appendChild(e);
  setTimeout(() => e.remove(), 8000);
}, 250);
const sparkles = document.querySelector(".sparkles");
if (sparkles) {
  const dots = ["✨","🌙","⭐"];

  setInterval(() => {
    const s = document.createElement("span");
    s.innerHTML = dots[Math.floor(Math.random() * dots.length)];
    s.style.left = Math.random() * 100 + "vw";
    s.style.animationDuration = Math.random() * 4 + 6 + "s";
    sparkles.appendChild(s);

    setTimeout(() => s.remove(), 10000);
  }, 400);
}
