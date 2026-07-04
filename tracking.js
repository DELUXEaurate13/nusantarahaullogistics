/* =========================
   ELEMENTS
========================= */

const trackBtn =
document.getElementById("trackBtn");

const trackingInput =
document.getElementById("trackingInput");

const resultSection =
document.getElementById("trackingResult");

const progressFill =
document.querySelector(".progress-fill");

const statusBadge =
document.querySelector(".status-badge");

/* =========================
   INITIAL STATE
========================= */

resultSection.style.opacity = "0";
resultSection.style.transform =
"translateY(30px)";

resultSection.style.transition =
".6s ease";

/* =========================
   TRACK BUTTON
========================= */

trackBtn.addEventListener(
"click",
trackShipment
);

trackingInput.addEventListener(
"keypress",
(e)=>{

    if(e.key === "Enter"){

        trackShipment();
    }

});

/* =========================
   MAIN TRACK FUNCTION
========================= */

function trackShipment(){

    const trackingNumber =
    trackingInput.value.trim();

    if(trackingNumber === ""){

        showToast(
        "Please enter tracking number"
        );

        return;
    }

    startLoading();

}

/* =========================
   LOADING STATE
========================= */

function startLoading(){

    const originalText =
    trackBtn.innerHTML;

    trackBtn.disabled = true;

    trackBtn.innerHTML =

    `
    <i class="fa-solid fa-spinner fa-spin"></i>
    Tracking...
    `;

    setTimeout(()=>{

        finishTracking();

        trackBtn.disabled = false;

        trackBtn.innerHTML =
        originalText;

    },1800);

}

/* =========================
   FINISH TRACKING
========================= */

function finishTracking(){

    resultSection.style.opacity =
    "1";

    resultSection.style.transform =
    "translateY(0)";

    animateProgress();

    animateNumbers();

    showToast(
    "Shipment Found Successfully"
    );

}

/* =========================
   PROGRESS ANIMATION
========================= */

function animateProgress(){

    let width = 0;

    progressFill.style.width = "0%";

    const interval = setInterval(()=>{

        width++;

        progressFill.style.width =
        width + "%";

        if(width >= 78){

            clearInterval(interval);
        }

    },15);

}

/* =========================
   METRIC COUNTER
========================= */

function animateNumbers(){

    const metrics =
    document.querySelectorAll(
    ".metric h2"
    );

    metrics.forEach(metric=>{

        metric.style.opacity = "0";

        setTimeout(()=>{

            metric.style.opacity = "1";

        },300);

    });

}

/* =========================
   TOAST SYSTEM
========================= */

function showToast(message){

    const toast =
    document.createElement("div");

    toast.className =
    "cargo-toast";

    toast.innerText =
    message;

    document.body.appendChild(toast);

    setTimeout(()=>{

        toast.classList.add("show");

    },50);

    setTimeout(()=>{

        toast.classList.remove("show");

        setTimeout(()=>{

            toast.remove();

        },400);

    },2500);

}

/* =========================
   HERO PARALLAX
========================= */

const hero =
document.querySelector(".hero");

document.addEventListener(
"mousemove",
(e)=>{

    const x =
    (window.innerWidth / 2 - e.clientX)
    / 80;

    const y =
    (window.innerHeight / 2 - e.clientY)
    / 80;

    hero.style.transform =

    `translateY(0px)
     rotateY(${-x}deg)
     rotateX(${y}deg)`;

});

/* =========================
   TIMELINE ANIMATION
========================= */

const timelineItems =
document.querySelectorAll(
".timeline-item"
);

const observer =
new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity =
"1";

entry.target.style.transform =
"translateX(0)";

}

});

},
{
threshold:0.15
}

);

timelineItems.forEach(item=>{

item.style.opacity = "0";

item.style.transform =
"translateX(-30px)";

item.style.transition =
".6s ease";

observer.observe(item);

});

/* =========================
   FLOATING GLOW
========================= */

const glow1 =
document.querySelector(".glow-1");

const glow2 =
document.querySelector(".glow-2");

setInterval(()=>{

    glow1.style.transform =

    `translate(
    ${Math.random()*20}px,
    ${Math.random()*20}px
    )`;

    glow2.style.transform =

    `translate(
    -${Math.random()*20}px,
    -${Math.random()*20}px
    )`;

},4000);

/* =========================
   AUTO DEMO NUMBER
========================= */

window.addEventListener(
"load",
()=>{

trackingInput.value =

"CGX-2026-874591";

}
);