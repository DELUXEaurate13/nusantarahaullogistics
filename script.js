// =========================
// COUNTER ANIMATION
// =========================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const target =
        Number(counter.dataset.target);

    const speed = target / 100;

    let current = 0;

    const updateCounter = () => {

        current += speed;

        if(current < target){

            counter.innerText =
            Math.floor(current).toLocaleString();

            requestAnimationFrame(
                updateCounter
            );

        }else{

            counter.innerText =
            target.toLocaleString();
        }
    };

    updateCounter();

});

// =========================
// DELIVERY CHART
// =========================

const canvas =
document.getElementById(
    "deliveryChart"
);

if(canvas){

    const ctx =
    canvas.getContext("2d");

    canvas.width =
    canvas.offsetWidth;

    canvas.height = 320;

    const points = [
        110,
        180,
        140,
        230,
        190,
        280,
        240,
        300
    ];

    function drawChart(){

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

        // grid

        ctx.strokeStyle =
        "rgba(255,255,255,.05)";

        for(let i=0;i<6;i++){

            const y =
            i * 60;

            ctx.beginPath();

            ctx.moveTo(0,y);

            ctx.lineTo(
                canvas.width,
                y
            );

            ctx.stroke();
        }

        // gradient

        const gradient =
        ctx.createLinearGradient(
            0,
            0,
            0,
            320
        );

        gradient.addColorStop(
            0,
            "rgba(120,87,255,.6)"
        );

        gradient.addColorStop(
            1,
            "rgba(120,87,255,0)"
        );

        // area

        ctx.beginPath();

        ctx.moveTo(
            50,
            320-points[0]
        );

        points.forEach(
        (point,index)=>{

            const x =
            50 + index * 90;

            const y =
            320 - point;

            ctx.lineTo(x,y);

        });

        ctx.lineTo(
            680,
            320
        );

        ctx.lineTo(
            50,
            320
        );

        ctx.closePath();

        ctx.fillStyle =
        gradient;

        ctx.fill();

        // line

        ctx.beginPath();

        ctx.strokeStyle =
        "#7d5fff";

        ctx.lineWidth = 4;

        points.forEach(
        (point,index)=>{

            const x =
            50 + index * 90;

            const y =
            320 - point;

            if(index === 0){

                ctx.moveTo(x,y);

            }else{

                ctx.lineTo(x,y);

            }

        });

        ctx.stroke();

        // dots

        points.forEach(
        (point,index)=>{

            const x =
            50 + index * 90;

            const y =
            320 - point;

            ctx.beginPath();

            ctx.arc(
                x,
                y,
                6,
                0,
                Math.PI * 2
            );

            ctx.fillStyle =
            "#00c8ff";

            ctx.fill();

        });

    }

    drawChart();

}

// =========================
// CARD HOVER
// =========================

document
.querySelectorAll(
".glass"
)
.forEach(card=>{

    card.addEventListener(
    "mousemove",
    e=>{

        const rect =
        card.getBoundingClientRect();

        const x =
        e.clientX - rect.left;

        const y =
        e.clientY - rect.top;

        card.style.setProperty(
        "--mouse-x",
        x + "px"
        );

        card.style.setProperty(
        "--mouse-y",
        y + "px"
        );

    });

});

// =========================
// HERO PARALLAX
// =========================

const hero =
document.querySelector(
".hero-card"
);

if(hero){

document.addEventListener(
"mousemove",
e=>{

    const x =
    (window.innerWidth / 2 -
    e.clientX) / 50;

    const y =
    (window.innerHeight / 2 -
    e.clientY) / 50;

    hero.style.transform =
    `rotateY(${x}deg)
     rotateX(${-y}deg)`;

});

document.addEventListener(
"mouseleave",
()=>{

    hero.style.transform =
    "rotateY(0deg) rotateX(0deg)";
});

}

// =========================
// FLOATING PARTICLES
// =========================

const particleContainer =
document.createElement("div");

particleContainer.style.position =
"fixed";

particleContainer.style.inset =
"0";

particleContainer.style.pointerEvents =
"none";

particleContainer.style.zIndex =
"-1";

document.body.appendChild(
particleContainer
);

for(let i=0;i<40;i++){

    const particle =
    document.createElement("span");

    const size =
    Math.random() * 4 + 2;

    particle.style.position =
    "absolute";

    particle.style.width =
    size + "px";

    particle.style.height =
    size + "px";

    particle.style.borderRadius =
    "50%";

    particle.style.background =
    "rgba(255,255,255,.2)";

    particle.style.left =
    Math.random() * 100 + "%";

    particle.style.top =
    Math.random() * 100 + "%";

    particle.style.animation =
    `floatParticle ${
    Math.random()*10+8
    }s linear infinite`;

    particleContainer.appendChild(
    particle
    );

}

// =========================
// PARTICLE KEYFRAME
// =========================

const style =
document.createElement(
"style"
);

style.innerHTML = `

@keyframes floatParticle{

    0%{

        transform:
        translateY(0px);

        opacity:0;
    }

    20%{

        opacity:1;
    }

    100%{

        transform:
        translateY(-250px);

        opacity:0;
    }

}
`;

document.head.appendChild(
style
);

// =========================
// RANDOM GLOW PULSE
// =========================

setInterval(()=>{

    const glow =
    document.querySelector(
    ".orb"
    );

    if(!glow) return;

    glow.style.filter =
    "blur(" +
    (40 + Math.random()*20)
    + "px)";

},1500);

// =========================
// PAGE LOAD EFFECT
// =========================

window.addEventListener(
"load",
()=>{

document.body.style.opacity =
"0";

document.body.style.transition =
"opacity .8s ease";

requestAnimationFrame(()=>{

document.body.style.opacity =
"1";

});

});