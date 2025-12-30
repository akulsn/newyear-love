const scenes = {
  countdown: document.getElementById("countdown"),
  newyear: document.getElementById("newyear"),
  envelope: document.getElementById("envelopeScene"),
  final: document.getElementById("final")
};

function show(scene) {
  Object.values(scenes).forEach(s => s.classList.remove("active"));
  scene.classList.add("active");
}

/* HEARTS */
let heartInterval;
function startHearts(speed, minSize, maxSize) {
  clearInterval(heartInterval);
  heartInterval = setInterval(() => {
    const h = document.createElement("span");
    h.textContent = "💜";
    h.style.left = Math.random() * 100 + "vw";
    h.style.fontSize = minSize + Math.random() * (maxSize - minSize) + "px";
    h.style.animationDuration = 6 + Math.random() * 6 + "s";
    document.getElementById("hearts").appendChild(h);
    setTimeout(() => h.remove(), 12000);
  }, speed);
}

/* BIG HEARTS AT START */
startHearts(300, 42, 72);

/* COUNTDOWN */
const timer = document.getElementById("timer");

const now = new Date();

// 🎆 REAL NEW YEAR MIDNIGHT (Jan 1, 12:00 AM)
const newYearMidnight = new Date(
  now.getFullYear() + 1, // next year
  0,                     // January (0-based)
  1,                     // 1st
  0, 0, 0, 0
);

// 🕛 If already past New Year → skip countdown
if (now >= newYearMidnight) {
  show(scenes.newyear);
  setTimeout(() => {
    show(scenes.envelope);
  }, 3000);
} else {
  // ⏳ Run real countdown
  const countdownInterval = setInterval(() => {
    const current = new Date();
    const diff = newYearMidnight - current;

    if (diff <= 0) {
      clearInterval(countdownInterval);
      timer.textContent = "00:00:00";

      show(scenes.newyear);
      setTimeout(() => {
        show(scenes.envelope);
      }, 3000);
      return;
    }

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    timer.textContent =
      String(hours).padStart(2, "0") + ":" +
      String(minutes).padStart(2, "0") + ":" +
      String(seconds).padStart(2, "0");
  }, 1000);
}



/* LETTER */
const envelope = document.getElementById("envelope");
const letterText = document.getElementById("letterText");
const gifts = document.querySelectorAll(".gift");

/* ENGLISH LETTER */
const firstLine = "Dear Amruthaa,\n\n";

const message = `
It’s been a hell of a year.
And honestly, I loved this year the most —
because I got you in it.

Amruthaa, I know I’ve hurt you
more than you might realize.
And I’m truly sorry for that.
From my heart.

But I hope that,
somewhere along the way,
I also made you smile,
made you feel loved,
even if it was just a little.

I’m sorry I couldn’t be there for you today.
I really wanted to be.
If you were with me right now,
I would’ve hugged you tight
and loved you more than you can imagine.

I know I haven’t been the best,
at least from your point of view.
But I want us to be there —
even in the coming year,
so we can work through everything together,
slowly… and better.

I know this is a surprise.
I didn’t say all this that day,
so please don’t be angry with me,
my Chinamma.

If you’re reading this now,
just know this —
my resolution this year
is to never make you sad or cry.
I only want to see you happy,
at your happiest.

So let’s begin a new chapter,
starting with this New Year.

Chinammaaaa,
love you, babyyyy.
Missing you, bby.
`;

/* SOFT PAPER SOUND */
const paperSound = new Audio(
  "https://cdn.pixabay.com/download/audio/2022/03/15/audio_7c4d8db8e4.mp3?filename=paper-flip-2-104958.mp3"
);
paperSound.volume = 0.25;

let opened = false;

envelope.addEventListener("click", () => {
  if (opened) return;
  opened = true;

  envelope.classList.add("open");
  paperSound.play().catch(() => {});
  startHearts(900, 22, 36);

  /* Ink fade first line */
  const first = document.createElement("div");
  first.style.opacity = 0;
  first.style.transition = "opacity 2.5s ease";
  first.textContent = firstLine;
  letterText.appendChild(first);

  setTimeout(() => {
    first.style.opacity = 1;
  }, 200);

  /* Type rest slowly */
  let i = 0;
  function type() {
    if (i < message.length) {
      const char = message.charAt(i++);
      letterText.append(char);

      let delay = 65;
      if (char === "." || char === "\n") delay = 450;
      if (char === "—") delay = 700;

      setTimeout(type, delay);
    }
  }

  setTimeout(type, 3000);

  /* Show gifts */
  setTimeout(() => {
    gifts.forEach((g, idx) => {
      setTimeout(() => g.classList.add("show"), idx * 300);
    });
  }, 6000);
});

/* GIFT CLICK */
gifts.forEach(g => {
  g.addEventListener("click", () => {
    g.classList.add("shake");
    setTimeout(() => show(scenes.final), 600);
  });
});
