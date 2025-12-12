document.addEventListener("DOMContentLoaded", () => {

    // Section transitions
    document.getElementById("startBtn").onclick = () => {
        document.querySelector(".landing").style.display = "none";
        document.getElementById("letterSection").style.display = "block";
        typeMessage();

        document.getElementsByClassName("collage")[0].style.opacity = 0.7;
    };

    // Typing Effect
    const message = `
    So so so and here we are with the worst day of your life<br/>
    The day that started all the problems and is still creating more every year<br/>
    But this is also the day when a very very very special person was born. This person is someone I highly valued and admired since I was a child (Okay, I still am, geez). <br/> <br/>
    Achha this is not really a typical birthday wish (You know we both hate that!). It is me grabbing the opportunity of this being a special day to do something special since its always you doing something for me and I always want to give something in return but hardly get a chance to (I am not as good as you).<br/><br/>
    Now I know this is nothing as compared to your friendship and care but ab IITian dost banaya hai to jhelo :-).<br/><br/>
    Anyway, here is a small effort from your biggest fanboy ever.
    
    
    `;

    let index = 0;

    function typeMessage() {
        let textBox = document.getElementById("typedText");

        // ⭐ FIX: Handle <br> tags while typing
        if (message.substring(index).startsWith("<br/>")) {
            textBox.innerHTML += "<br/>";
            index += 5;
        } else if (message.substring(index).startsWith("<br>")) {
            textBox.innerHTML += "<br/>";
            index += 4;
        } else if (index < message.length) {
            textBox.innerHTML += message[index];
            index++;
        }

        if (index < message.length) {
            setTimeout(typeMessage, 75);
        } else {
            // Reveal sections after typing
            setTimeout(() => {
                document.getElementById("jokesSection").style.display = "block";
                setTimeout(() => {
                    document.getElementById("gameSection").style.display = "block";
                    setTimeout(() => {
                        document.getElementById("endSection").style.display = "block";
                    }, 1500);
                }, 1500);
            }, 800);
        }
    }

    // Game Choices
    window.choose = function(option) {
        let result = document.getElementById("result");

        switch (option) {
            case 1:
                result.innerText = "Hain? Mai nahi manta";
                break;
            case 2:
                result.innerText = "Mera Ashirvad tha maybe isliye";
                break;
            case 3:
                result.innerText = "Are mai itna bhi kuchh khas nahi";
                break;
            case 4:
                result.innerText = "Hmmmmmmmmmmmmmmmmmmmmm!";
                break;
        }
    };
    var flowers = false;
    document.getElementById("confettiBtn").onclick = () => {
    if (flowers == false) alert("Maine suna tummhe flowers pasand hain?");
    flowers=true;
    for (let i = 0; i < 100; i++) {
        // Outer container (vertical fall)
        const conf = document.createElement("div");
        conf.className = "conf";

        // Inner piece (rotation + appearance)
        const inner = document.createElement("div");
        inner.className = "conf-inner";

        // Random color
        const hue = 20 + Math.random() * 40;
        //inner.style.background = `hsl(${hue}, 70%, 60%)`;

        // Assemble
        conf.appendChild(inner);

        // Random x-position
        conf.style.left = Math.random() * window.innerWidth + "px";
        conf.style.top = Math.random() * -800 +"px";
        if(i<33) inner.innerHTML="🌸";
        else if(i<67) inner.innerHTML = "🌺";
        else inner.innerHTML = "🌼";
        
        conf.style.height = Math.random() * 90 +"px";
        conf.style.width = conf.style.height;
        conf.style.fontSize = conf.style.height;

        document.body.appendChild(conf);

        conf.addEventListener("animationend", () => conf.remove());
    }
       
    document.getElementById("feedbackSection").style.display="block";
};

// ⭐ Five-Star Rating System
const stars = document.querySelectorAll(".stars span");
const msgBox = document.getElementById("starMessage");
const waBtn = document.getElementById("whatsappBtn");

const messages = {
    1: "Hmm T_T",
    2: "At least Hmm nahi boli",
    3: "Not bad actually.",
    4: "I am surprised(by my skills)",
    5: "I didn't know it was possible to get 5 stars >.< ! Thank you soo much!"
};

let selectedRating = 0;

// Hover effect
stars.forEach(star => {
    star.addEventListener("mouseover", () => {
        const value = parseInt(star.dataset.star);

        stars.forEach(s => {
            s.classList.toggle("active", parseInt(s.dataset.star) <= value);
        });

        msgBox.classList.remove("hidden");
        msgBox.textContent = messages[value];
    });
});

// Remove temporary hover highlight when not clicked yet
document.querySelector(".stars").addEventListener("mouseleave", () => {
    if (selectedRating === 0) {
        stars.forEach(s => s.classList.remove("active"));
        msgBox.classList.add("hidden");
    }
});

// Click to lock rating
stars.forEach(star => {
    star.addEventListener("click", () => {
        selectedRating = parseInt(star.dataset.star);

        stars.forEach(s =>
            s.classList.toggle("active", parseInt(s.dataset.star) <= selectedRating)
        );

        msgBox.classList.remove("hidden");
        msgBox.textContent = messages[selectedRating];

        setTimeout(() => {
            waBtn.classList.remove("hidden");
        }, 700);
    });
});

// WhatsApp redirect
waBtn.onclick = () => {
    const number = "8299679397";  // e.g. "919876543210"
    const msg = encodeURIComponent(`Hey! I rated your website ${selectedRating} stars ⭐`);
    window.open(`https://wa.me/${number}?text=${msg}`, "_blank");
};



});

