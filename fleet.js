/* =========================
   COUNTER ANIMATION
========================= */

const counters =
document.querySelectorAll(
".overview-card h2"
);

function animateCounters(){

    counters.forEach(counter=>{

        const original =
        counter.innerText;

        const cleanValue =
        original
        .replace(/,/g,'')
        .replace('+','')
        .replace('%','');

        const target =
        parseFloat(cleanValue);

        if(isNaN(target))
        return;

        let current = 0;

        const increment =
        target / 80;

        const update = ()=>{

            current += increment;

            if(current < target){

                let value =
                Math.floor(current);

                if(original.includes('%')){
                    counter.innerText =
                    value + '%';
                }
                else if(original.includes('K+')){
                    counter.innerText =
                    value + 'K+';
                }
                else{
                    counter.innerText =
                    value.toLocaleString();
                }

                requestAnimationFrame(
                update
                );

            }else{

                counter.innerText =
                original;

            }

        };

        update();

    });

}

animateCounters();

/* =========================
   PROGRESS BAR
========================= */

const bars =
document.querySelectorAll(
".progress-fill"
);

const barObserver =
new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const width =
window.getComputedStyle(
entry.target
).width;

entry.target.style.width =
"0px";

setTimeout(()=>{

entry.target.style.width =
width;

},200);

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
   FLOATING GLOW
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
e.clientX /
window.innerWidth;

const y =
e.clientY /
window.innerHeight;

if(glow1){

glow1.style.transform =
`translate(
${x*40}px,
${y*40}px
)`;

}

if(glow2){

glow2.style.transform =
`translate(
-${x*30}px,
-${y*30}px
)`;

}

});

/* =========================
   CARD REVEAL
========================= */

const cards =
document.querySelectorAll(

".fleet-card,\
.analytics-card,\
.operations-card,\
.performance-card,\
.maintenance-card"

);

const revealObserver =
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

revealObserver.observe(card);

});

/* =========================
   LIVE ACTIVITY FEED
========================= */

const activities = [

"Departed Singapore Hub",

"Arrived Dubai Cargo Center",

"Entered Maintenance Zone",

"Completed Fleet Inspection",

"Crossed Regional Border",

"Loaded Cargo Shipment",

"Docked At Hamburg Port",

"Refueled Successfully",

"Route Updated By Control Center",

"Arrived Distribution Warehouse"

];

const activityTexts =
document.querySelectorAll(
".activity-item p"
);

setInterval(()=>{

activityTexts.forEach(item=>{

const randomActivity =

activities[
Math.floor(
Math.random() *
activities.length
)
];

item.textContent =
randomActivity;

});

},7000);

/* =========================
   CTA BUTTON
========================= */

const fleetBtn =
document.querySelector(
".cta-card button"
);

if(fleetBtn){

fleetBtn.addEventListener(
"click",
()=>{

alert(
"Global Fleet Network Explorer Coming Soon."
);

});

}

/* =========================
   PAGE LOADED
========================= */

window.addEventListener(
"load",
()=>{

document.body.style.opacity =
"1";

});