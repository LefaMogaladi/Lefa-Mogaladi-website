const navLinks = document.querySelectorAll(".nav-links a");

const sections = document.querySelectorAll("section");


navLinks.forEach(function(link) {
  link.addEventListener("click", function(event) {
    const targetId = link.getAttribute("href");

    if (targetId && targetId.startsWith("#")) {
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        event.preventDefault();

        targetSection.scrollIntoView({
          behavior: "smooth"
        });
      }
    }
  });
});


const observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      navLinks.forEach(function(link) {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + entry.target.id) {
          link.classList.add("active");
        }
      });
    }
  });
}, {
  threshold: 0.5
});

sections.forEach(function(section) {
  observer.observe(section);
});




const serviceButtons = document.querySelectorAll(".read-btn");

const extraContent = {
    "App Development": `
        <h2>📱 App Development</h2>
        <p>
            I develop simple and useful applications designed to
            solve everyday problems. I use Java programming and
            object-oriented programming principles to create
            functional applications.
        </p>
        <h3>What I can do</h3>
        <ul>
            <li>Desktop application development</li>
            <li>Java programming</li>
            <li>Object-oriented programming</li>
            <li>Problem-solving applications</li>
        </ul>
        <h3>My Goal</h3>
        <p>
            To build reliable applications that make everyday
            tasks easier and improve user experiences.
        </p>
    `,

    "Web Development": `
        <h2>🌐 Web Development</h2>
        <p>
            I build responsive websites with attractive designs
            and easy navigation. My goal is to create websites
            that provide a good experience on different devices.
        </p>
        <h3>What I can do</h3>
        <ul>
            <li>HTML website structure</li>
            <li>CSS styling and layouts</li>
            <li>JavaScript functionality</li>
            <li>Responsive website design</li>
        </ul>
        <h3>My Goal</h3>
        <p>
            To create modern websites that work smoothly
            on mobile phones, tablets and computers.
        </p>
    `,

    "UI / UX Design": `
        <h2>🎨 UI / UX Design</h2>
        <p>
            I focus on creating interfaces that are attractive,
            easy to understand and simple to use.
        </p>
        <h3>What I can do</h3>
        <ul>
            <li>User-friendly layouts</li>
            <li>Website navigation</li>
            <li>Consistent colours and fonts</li>
            <li>Responsive interfaces</li>
        </ul>
        <h3>My Goal</h3>
        <p>
            To make applications and websites enjoyable
            and easy for people to use.
        </p>
    `,


"Database Management": `
    <h2>🗄️ Database Management</h2>
    <p>
        I design, develop and manage databases to store,
        organise and retrieve information efficiently.
        I use database technologies to keep information
        accurate, secure and well organised.
    </p>
    <h3>What I can do</h3>
    <ul>
        <li>Database design</li>
        <li>MySQL database management</li>
        <li>Writing SQL queries</li>
        <li>Creating tables and relationships</li>
        <li>CRUD operations</li>
        <li>Data organisation and management</li>
    </ul>
    <h3>My Goal</h3>
    <p>
        To build reliable database systems that help
        applications store, manage and retrieve data
        effectively.
    </p>
`
};



// CREATE POPUP

const modal = document.createElement("div");

modal.className = "service-modal";

modal.innerHTML = `
    <div class="modal-content">
        <button class="close-modal">&times;</button>
        <div class="modal-body"></div>
    </div>
`;

document.body.appendChild(modal);

const modalBody = modal.querySelector(".modal-body");

const closeButton = modal.querySelector(".close-modal");


// OPEN POPUP

serviceButtons.forEach(function(button) {

    button.addEventListener("click", function(event) {

        event.preventDefault();

        const serviceCard = button.closest(".service-card");

        const serviceName = serviceCard.querySelector("h3").textContent;

        modalBody.innerHTML = extraContent[serviceName] ||
            "<p>More information coming soon.</p>";

        modal.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});


// CLOSE POPUP

function closeModal() {

    modal.classList.remove("active");

    document.body.style.overflow = "";

}

closeButton.addEventListener("click", closeModal);


// CLOSE WHEN CLICKING OUTSIDE

modal.addEventListener("click", function(event) {

    if (event.target === modal) {
        closeModal();
    }

});


// CLOSE WITH ESCAPE KEY

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeModal();
    }

});
