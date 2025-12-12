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
    So… here we are.<br/><br/>
    I know this day might not be your favourite, and that’s okay.<br/>
    This isn’t about birthdays — it’s about you.<br/><br/>
    And since you somehow allow me to exist in your life,<br/>
    I thought I should at least make you smile today.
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
            setTimeout(typeMessage, 5);
        } else {
            // Reveal sections after typing
            setTimeout(() => {
                document.getElementById("jokesSection").style.display = "block";
                setTimeout(() => {
                    document.getElementById("gameSection").style.display = "block";
                    setTimeout(() => {
                        document.getElementById("endSection").style.display = "block";
                    }, 150);
                }, 150);
            }, 80);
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
        
        conf.style.height = Math.random() * 100 +"px";
        conf.style.width = conf.style.height;
        conf.style.fontSize = conf.style.height;

        document.body.appendChild(conf);

        conf.addEventListener("animationend", () => conf.remove());
    }
};

});

