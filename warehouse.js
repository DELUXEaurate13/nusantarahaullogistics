/* =========================
   COUNTER ANIMATION
========================= */

const counters =
document.querySelectorAll(
".overview-card h2"
);

function animateCounter(){

    counters.forEach(counter=>{

        const target =
        counter.innerText
        .replace(/,/g,'')
        .replace('M','');

        if(isNaN(target))
        return;

        let current = 0;

        const increment =
        target / 80;

        const update = ()=>{

            current += increment;

            if(current < target){

                counter.innerText =
                Math.floor(current);

                requestAnimationFrame(
                update
                );

            }else{

                counter.innerText =
                target;
            }

        };

        update();

    });

}

animateCounter();

/* =========================
   CAPACITY BAR ANIMATION
========================= */

const bars =
document.querySelectorAll(
".capacity-fill"
);

const barObserver =
new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const width =

entry.target.classList.contains(
"fill-85"
)
? "85%"

:

entry.target.classList.contains(
"fill-62"
)
? "62%"

:

entry.target.classList.contains(
"fill-48"
)
? "48%"

:

"71%";

entry.target.style.width =
"0";

setTimeout(()=>{

entry.target.style.transition =
"1.4s ease";

entry.target.style.width =
width;

},100);

}

});

},
{
threshold:.3
}

);

bars.forEach(bar=>{

barObserver.observe(bar);

});

/* =========================
   FLOATING GLOW EFFECT
========================= */

const glow1 =
document.querySelector(
".glow-1"
);

const glow2 =
document.querySelector(
".glow-2"
);

document.addEventListener(
"mousemove",
(e)=>{

const x =
e.clientX / window.innerWidth;

const y =
e.clientY / window.innerHeight;

glow1.style.transform =

`translate(
${x*40}px,
${y*40}px
)`;

glow2.style.transform =

`translate(
-${x*30}px,
-${y*30}px
)`;

});

/* =========================
   CARD REVEAL
========================= */

const cards =
document.querySelectorAll(

".warehouse-card,\
.analytics-card,\
.operations-card,\
.performance-card"

);

const observer =
new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity =
"1";

entry.target.style.transform =
"translateY(0)";

}

});

},
{
threshold:.15
}

);

cards.forEach(card=>{

card.style.opacity = "0";

card.style.transform =
"translateY(30px)";

card.style.transition =
".7s ease";

observer.observe(card);

});

/* =========================
   LIVE ACTIVITY FEED
========================= */

const activities = [

"New shipment arrived",

"Container unloaded",

"Inventory synchronized",

"Warehouse scan completed",

"Cargo dispatched",

"Storage updated",

"Fleet loading completed",

"Security inspection passed"

];

const activityText =

document.querySelectorAll(
".activity-item p"
);

setInterval(()=>{

activityText.forEach(item=>{

const random =

activities[
Math.floor(
Math.random() *
activities.length
)
];

item.textContent =
random;

});

},7000);

/* =========================
   CTA BUTTON
========================= */

const ctaBtn =
document.querySelector(
".cta-card button"
);

if(ctaBtn){

ctaBtn.addEventListener(
"click",
()=>{

alert(
"Warehouse expansion program coming soon."
);

});
}