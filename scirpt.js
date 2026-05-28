let menuBtn = document.querySelector(".menuBtn");
let menu = document.querySelector(".menu");

menuBtn.onclick = function () {
    menu.classList.toggle("show");
};

let pageLinks = document.querySelectorAll(".menu a, .footMenu a");

pageLinks.forEach(function (link) {
    link.onclick = function () {
        pageLinks.forEach(function (oneLink) {
            oneLink.classList.remove("active");
        });

        link.classList.add("active");
        menu.classList.remove("show");
    };
});

let topItems = document.querySelectorAll(".social i, .contact span, .icons i");

topItems.forEach(function (item) {
    item.onclick = function () {
        topItems.forEach(function (oneItem) {
            oneItem.classList.remove("tap");
        });

        item.classList.add("tap");

        setTimeout(function () {
            item.classList.remove("tap");
        }, 600);
    };
});

let heroHeading = document.querySelector(".hero h1");
let heroText = document.querySelector(".heroText p:nth-child(3)");

let slides = [
    {
        title: "We Build Simple And Beautiful Websites",
        text: "We help small businesses create clean websites, strong branding, and better online experiences."
    },
    {
        title: "Your Website Can Look Modern",
        text: "A clean design makes your business look trusted, fresh, and easy to understand."
    },
    {
        title: "Responsive Design For Every Screen",
        text: "Your website will look good on mobile, tablet, laptop, and desktop screens."
    }
];

let slideNumber = 0;

function changeSlide() {
    heroHeading.innerText = slides[slideNumber].title;
    heroText.innerText = slides[slideNumber].text;

    slideNumber++;

    if (slideNumber == slides.length) {
        slideNumber = 0;
    }
}

setInterval(changeSlide, 3000);

let numbers = document.querySelectorAll(".stats h2");

numbers.forEach(function (number) {
    let finalNumber = parseInt(number.innerText);
    let count = 0;
    let speed = Math.ceil(finalNumber / 50);

    let counter = setInterval(function () {
        count = count + speed;

        if (count > finalNumber) {
            count = finalNumber;
        }

        number.innerText = count + "+";

        if (count == finalNumber) {
            clearInterval(counter);
        }
    }, 20);
});
