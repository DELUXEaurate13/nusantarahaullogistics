/* =========================
   FAQ ACCORDION
========================= */

const faqItems =
document.querySelectorAll(
".faq-item"
);

faqItems.forEach(item=>{

    const question =
    item.querySelector(
    ".faq-question"
    );

    question.addEventListener(
    "click",
    ()=>{

        faqItems.forEach(other=>{

            if(other !== item){

                other.classList.remove(
                "active"
                );

            }

        });

        item.classList.toggle(
        "active"
        );

    }
    );

});


/* =========================
   QUOTATION FORM
========================= */

const quotationForm =
document.querySelector(".quotation-form");

if (quotationForm) {

    quotationForm.addEventListener("submit", (e) => {

        e.preventDefault();

        alert(
            "Thank you! Your quotation request has been submitted successfully."
        );

        quotationForm.reset();

    });

}

/* =========================
   CONTACT BUTTONS
========================= */

const contactButtons =
document.querySelectorAll(
".contact-btn"
);

contactButtons.forEach(btn=>{

    btn.addEventListener(
    "click",
    (e)=>{

        e.preventDefault();

        const text =
        btn.innerText;

        if(
        text.includes("Sales")
        ){

            window.open(
            "https://wa.me/6281234567890",
            "_blank"
            );

        }

        else if(
        text.includes("Support")
        ){

            window.open(
            "https://wa.me/6281398765432",
            "_blank"
            );

        }

        else if(
        text.includes("Partner")
        ){

            alert(
            "Partnership application portal coming soon."
            );

        }

        else{

            alert(
            "Emergency logistics center coming soon."
            );

        }

    }
    );

});


/* =========================
   CTA BUTTONS
========================= */

const primaryBtn =
document.querySelector(
".primary-btn"
);

const secondaryBtn =
document.querySelector(
".secondary-btn"
);

if(primaryBtn){

    primaryBtn.addEventListener(
    "click",
    (e)=>{

        e.preventDefault();

        document
        .querySelector(
        ".contact-methods"
        )
        .scrollIntoView({

            behavior:"smooth"

        });

    });

}

if(secondaryBtn){

    secondaryBtn.addEventListener(
    "click",
    (e)=>{

        e.preventDefault();

        document
        .querySelector(
        ".quotation-section"
        )
        .scrollIntoView({

            behavior:"smooth"

        });

    });

}


/* =========================
   GLOW FOLLOW EFFECT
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
        ${x * 40}px,
        ${y * 40}px
        )`;

    }

    if(glow2){

        glow2.style.transform =
        `translate(
        -${x * 30}px,
        -${y * 30}px
        )`;

    }

});
    

/* =========================
   SCROLL REVEAL
========================= */

const revealElements =
document.querySelectorAll(

".contact-card,\
.office-card,\
.faq-item,\
.cta-card,\
.quotation-wrapper"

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

revealElements.forEach(el=>{

el.style.opacity = "0";

el.style.transform =
"translateY(30px)";

el.style.transition =
".7s ease";

observer.observe(el);

});


/* =========================
   PAGE LOADED
========================= */

window.addEventListener(
"load",
()=>{

document.body.style.opacity =
"1";

});