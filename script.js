// Course data (acts like database)
const courses = [
    {
        title: "Introduction to HTML",
        desc: "Learn HTML structure, tags and page building.",
        img: "https://cdn-icons-png.flaticon.com/512/732/732212.png",
        color: "#3fa9f5",
        link: "https://developer.mozilla.org/en-US/docs/Web/HTML"
    },
    {
        title: "Introduction to CSS",
        desc: "Style websites using layouts, colors and design.",
        img: "https://cdn-icons-png.flaticon.com/512/732/732190.png",
        color: "#1971c2",
        link: "https://developer.mozilla.org/en-US/docs/Web/CSS"
    },
    {
        title: "Introduction to JavaScript",
        desc: "Make websites interactive and dynamic.",
        img: "https://cdn-icons-png.flaticon.com/512/5968/5968292.png",
        color: "#0ca678",
        link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript"
    },
    {
        title: "Introduction to Bootstrap",
        desc: "Create responsive UI quickly using Bootstrap.",
        img: "https://cdn-icons-png.flaticon.com/512/5968/5968672.png",
        color: "#6f42c1",
        link: "https://getbootstrap.com/"
    }
];


// select container
const container = document.getElementById("cardContainer");


// generate cards dynamically
courses.forEach(course => {

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
        <img src="${course.img}" class="card-img"/>
        <h3>${course.title}</h3>
        <p>${course.desc}</p>
        <button>Read More</button>
    `;

    // set different top colors
    card.querySelector(".card-img").style.background =
        `linear-gradient(135deg, ${course.color}, #1c7ed6)`;

    // button action
    card.querySelector("button").addEventListener("click", () => {
        window.open(course.link, "_blank");
    });

    container.appendChild(card);
});
