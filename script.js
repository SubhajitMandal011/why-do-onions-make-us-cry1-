document.documentElement.classList.add("js");
const $ = id => document.getElementById(id);

$("exploreBtn").addEventListener("click", () => {
    $("science").scrollIntoView();
});

const cutBtn = $("cutBtn");

let chops = 0;
$("onion").addEventListener("click", () => cutBtn.click());

cutBtn.addEventListener("click", () => {
    chops = chops === 5 ? 1 : chops + 1;
    $("meter").value = chops;
    $("meter").classList.remove("pulse"); void $("meter").offsetWidth; $("meter").classList.add("pulse");
    cutBtn.disabled = true;
    cutBtn.textContent = "Cutting…";
    $("onion").classList.add("active");
    $("resultTitle").textContent = "The cells are damaged!";
    $("resultText").textContent = "Cutting damages onion cells. Enzymes now help trigger chemical reactions.";

    setTimeout(() => {
    for (let i = 0; i < 14; i++) {
        const particle = document.createElement("span");
        particle.className = "particle";
        particle.textContent = i % 2 ? "💧" : "✦";
        particle.style.setProperty("--x", `${Math.random() * 200 - 100}px`);
        $("particles").appendChild(particle);
        setTimeout(() => particle.remove(), 2000);
    }
        for (let i = 0; i < 5; i++) {
            const vapor = document.createElement("span");
            vapor.className = "vapor";
            vapor.style.setProperty("--x", `${Math.random() * 120 - 60}px`);
            vapor.style.animationDelay = `${i * 0.25}s`;
            $("particles").appendChild(vapor);
            setTimeout(() => vapor.remove(), 3200);
        }
    }, 800); // spray juice and vapour at the moment the knife lands

    setTimeout(() => {
        $("resultTitle").textContent = "Meet the chemical culprit!";
        $("resultText").textContent = "The reaction produces syn-propanethial-S-oxide, a volatile compound that can travel through the air and irritate your eyes.";
        $("onion").classList.remove("active");
        cutBtn.textContent = chops === 5 ? "Start Over" : `Chop Again (${chops}/5)`;
        cutBtn.disabled = false;
    }, 2200);
});

const eyeBtn = $("eyeBtn");

eyeBtn.addEventListener("click", () => {
    document.querySelector(".eye-icon").classList.add("active");
    $("eyeTitle").textContent = "Your eyes detect irritation!";
    $("eyeText").textContent = "The compound irritates the surface of your eyes. Your nervous system responds by activating tear production to help wash it away.";
    eyeBtn.textContent = "Discovery Complete";
    eyeBtn.disabled = true;
});

addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    $("progress").style.width = `${(scrollY / max) * 100}%`;
});

$("tricks").addEventListener("click", e => {
    if (e.target.dataset.msg) $("trickText").textContent = e.target.dataset.msg;
});

// Each question: text, answers, index of the correct answer
const quiz = [
    ["What starts the reaction?", ["Cutting cells", "Peeling the dry skin", "Sunlight"], 0],
    ["Which element is key?", ["Iron", "Sulfur", "Gold"], 1],
    ["Why do tears appear?", ["To cool your eyes", "To wash out the irritant", "To smell better"], 1]
];
let current = 0, score = 0;

function showQuestion() {
    $("answers").innerHTML = "";
    if (current === quiz.length) {
        $("question").textContent = `You scored ${score} out of ${quiz.length}!`;
        addButton("Play Again", () => { current = score = 0; $("feedback").textContent = ""; showQuestion(); });
        return;
    }
    const [text, options, correct] = quiz[current];
    $("question").textContent = text;
    options.forEach((option, i) => addButton(option, () => {
        if (i === correct) score++;
        $("feedback").textContent = i === correct ? "Correct! ✅" : `Not quite. It’s “${options[correct]}”.`;
        current++;
        showQuestion();
    }));
}

function addButton(label, onClick) {
    const button = document.createElement("button");
    button.textContent = label;
    button.addEventListener("click", onClick);
    $("answers").appendChild(button);
}

showQuestion();

// Reveal sections as they scroll into view
const reveals = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("in");
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });
reveals.forEach(el => revealObserver.observe(el));

// Count up the numbers once they are visible
const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target, target = +el.dataset.count, start = performance.now();
        const tick = now => {
            const t = Math.min((now - start) / 1500, 1);
            el.textContent = Math.round(target * t) + (t === 1 ? el.dataset.suffix : "");
            if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        counterObserver.unobserve(el);
    });
}, { threshold: 0.6 });
document.querySelectorAll("[data-count]").forEach(el => counterObserver.observe(el));

// Parallax floating shapes and the peeling onion
const floats = document.querySelectorAll(".float");
const rings = document.querySelectorAll(".ring");
const caps = document.querySelectorAll(".cap");
const peel = $("peel");

addEventListener("scroll", () => {
    floats.forEach((el, i) => {
        el.style.transform = `translateY(${scrollY * (0.1 + i * 0.07)}px) rotate(${scrollY * 0.05}deg)`;
    });
    const box = peel.getBoundingClientRect();
    const progress = Math.min(Math.max(-box.top / (box.height - innerHeight), 0), 0.999);
    const step = Math.floor(progress * 4);
    rings.forEach((ring, i) => ring.classList.toggle("gone", i < step));
    caps.forEach((cap, i) => cap.classList.toggle("on", i === step));
});

// Gentle 3D tilt on the onion family cards
document.querySelectorAll(".grid figure").forEach(card => {
    card.addEventListener("mousemove", e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(500px) rotateY(${x * 18}deg) rotateX(${-y * 18}deg) translateY(-6px)`;
    });
    card.addEventListener("mouseleave", () => card.style.transform = "");
});
