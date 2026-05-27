(function () {

  const canvas = document.getElementById("stars-canvas");
  const ctx = canvas.getContext("2d");

  let stars = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createStars() {

    stars = [];

    const total = Math.floor(
      (canvas.width * canvas.height) / 3000
    );

    for (let i = 0; i < total; i++) {

      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.6 + 0.3,
        a: Math.random(),
        speed: Math.random() * 0.008 + 0.003,
        phase: Math.random() * Math.PI * 2
      });

    }

  }

  function drawStars(time) {

    ctx.clearRect(
      0,
      0,
      canvas.width,
      canvas.height
    );

    stars.forEach(star => {

      const alpha =
        0.3 +
        0.7 *
        (
          0.5 +
          0.5 *
          Math.sin(
            time * star.speed + star.phase
          )
        );

      ctx.beginPath();

      ctx.arc(
        star.x,
        star.y,
        star.r,
        0,
        Math.PI * 2
      );

      ctx.fillStyle =
        `rgba(255,250,220,${alpha})`;

      ctx.fill();

    });

    requestAnimationFrame(drawStars);

  }

  resizeCanvas();

  createStars();

  window.addEventListener("resize", () => {

    resizeCanvas();

    createStars();

  });

  requestAnimationFrame(drawStars);

})();

document
  .getElementById("nameInput")
  .addEventListener("keydown", function (e) {

    if (e.key === "Enter") {
      showWish();
    }

  });

function showWish() {

  const rawName =
    document
      .getElementById("nameInput")
      .value
      .trim();

  const finalName =
    rawName || "Mere Pyare Dost";

  document.getElementById(
    "wishName"
  ).textContent =
    finalName + " ko";

  document.getElementById(
    "name-screen"
  ).style.display = "none";

  const wishScreen =
    document.getElementById(
      "wish-screen"
    );

  wishScreen.style.display = "flex";

  wishScreen.style.animation = "none";

  void wishScreen.offsetWidth;

  wishScreen.style.animation =
    "zoomIn 0.8s cubic-bezier(.16,1,.3,1) both";

  createPetals();

}

function resetPage() {

  document.getElementById(
    "nameInput"
  ).value = "";

  document.getElementById(
    "wish-screen"
  ).style.display = "none";

  document.getElementById(
    "name-screen"
  ).style.display = "flex";

}

function createPetals() {

  const items = [
    "🌙",
    "⭐",
    "✨",
    "🌟",
    "☪️",
    "🌺",
    "✦"
  ];

  for (let i = 0; i < 35; i++) {

    setTimeout(() => {

      const el =
        document.createElement("span");

      el.className = "petal";

      el.textContent =
        items[
          Math.floor(
            Math.random() * items.length
          )
        ];

      el.style.left =
        Math.random() * 100 + "vw";

      el.style.top = "-30px";

      const duration =
        3 + Math.random() * 3;

      el.style.animationDuration =
        duration + "s";

      el.style.fontSize =
        (
          0.8 +
          Math.random() * 1.2
        ) + "rem";

      document.body.appendChild(el);

      setTimeout(() => {

        el.remove();

      }, duration * 1000 + 100);

    }, i * 80);

  }

}