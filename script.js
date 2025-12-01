// GATE / PASSWORD SYSTEM
document.addEventListener("DOMContentLoaded", function () {
    const gate = document.getElementById("gateScreen");
    const input = document.getElementById("gatePass");
    const btn = document.getElementById("gateBtn");
    const errorText = document.getElementById("gateError");

    if (!gate) return;

    const correctPassword = "Iloveyou"; 

    btn.addEventListener("click", () => {
        if (input.value === correctPassword) {
            gate.classList.add("hide"); 
        } else {
            errorText.style.display = "block";
        }
    });
});





function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "💗";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.animationDuration = (3 + Math.random() * 3) + "s";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 4000);
}
setInterval(createHeart, 300);



function toggleMute() {
    const music = document.getElementById("bgMusic");
    music.muted = !music.muted;
}

// TYPING EFFECT FOR LETTER PAGE
document.addEventListener("DOMContentLoaded", function () {

    const typedElement = document.getElementById("typedText");
    if (!typedElement) return; // only runs on letter.html

    const text = `Hiii Babyyy HAPPY MONTHSARY hehe sorryy if di masyadong maganda aayusin ko pa tohh it'll be your website hanggang magkita us :>>, Alam mo ba nalagpasan natin yung worst month for me and super grateful and thankful kasii sinamahan mo ako here and naintindihan kahit super hirap na and nakakapagod na naiintindihan mo yung ugali ko kaya I'm super grateful sayo and tamoo malalagpasan natin yung 2025 kasama pa rin natin yung isa't isa. Let's hope na yung 2026 is full of hapiness and good luck.I never stopped loving you kahit I'm having a hard time sa sarili ko, and i know you're doing the same thing. I will always love you and I'll do everything para mabago yung mga ugali na nagpapahirap satin huhu. And Thank you for staying for 5 months and i hope until ikasal na tayoo that's my wish for this month.Ohh and also i put my top 3 music in here hehe i like the cry of cas as bg music cuz it's so calm, Bawat Piyesa because i like it and also it expresses love, fear of loss, and the desire to hold onto the beloved and sa gallery is mundo well duh you're my world:>>. Thank youuu And I LOVE YOU SO SO MUCHHH. Let's Hope na this month is a great one hehe wala masyadong awayy. <3`;

    let i = 0;
    const speed = 25; // typing speed

    function typeEffect() {
        if (i < text.length) {
            typedElement.textContent += text.charAt(i);
            i++;
            setTimeout(typeEffect, speed);
        }
    }

    typeEffect();
});
