
let activities = [
    {
        title: "Food Ordering System",
        subject: "Computer Programming",
        description: "A food ordering application created using Python and JavaScript.",
        image: "",
        link: ""
    },
    {
        title: "Morse Code Lexical Analyzer",
        subject: "Advanced Computer Programming",
        description: "A Java project that analyzes Morse code using lexical analysis concepts.",
        image: "",
        link: ""
    },
    {
        title: "Student Dashboard",
        subject: "React Native",
        description: "A multi-tab student dashboard that shares information using Context API.",
        image: "",
        link: ""
    },
    {
        title: "Persistent To-Do App",
        subject: "React Native",
        description: "A task management application with persistent data storage.",
        image: "",
        link: ""
    }
];


function displayActivities() {
    const container = document.getElementById("activityContainer");
    container.innerHTML = "";

    activities.forEach((activity, index) => {
        const card = document.createElement("div");
        card.className = "activity-card";

        card.innerHTML = `
            ${activity.image ? `<img src="${escapeHTML(activity.image)}" alt="Activity screenshot">` : ""}
            <h3>${escapeHTML(activity.title)}</h3>
            <p>${escapeHTML(activity.subject)}</p>
            <span>${escapeHTML(activity.description)}</span>

            <div class="activity-buttons">
                <button class="btn" onclick="viewActivity(${index})">
                    View Activity →
                </button>

                <button class="delete-btn" onclick="deleteActivity(${index})">
                    Delete
                </button>
            </div>
        `;

        container.appendChild(card);
    });
}

function deleteActivity(index) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this activity?"
    );

    if (confirmDelete) {
        activities.splice(index, 1);
        displayActivities();
        alert("Activity deleted successfully!");
    }
}


function clearAllActivities() {

    if (activities.length === 0) {
        alert("There are no activities to clear.");
        return;
    }

    const confirmClear = confirm(
        "Are you sure you want to delete ALL activities? This action cannot be undone."
    );

    if (confirmClear) {
        activities = [];
        displayActivities();
        alert("All activities have been cleared!");
    }
}


function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function viewActivity(index) {
    const activity = activities[index];

    const details = document.createElement("div");
    details.className = "activity-form";
    details.innerHTML = `
        <h2>${escapeHTML(activity.title)}</h2>
        <h4>${escapeHTML(activity.subject)}</h4>
        <p>${escapeHTML(activity.description)}</p>
        ${activity.image ? `<img src="${escapeHTML(activity.image)}" alt="Activity screenshot" style="width:100%; margin:15px 0; border-radius:12px;">` : ""}
        ${activity.link ? `<p><a href="${escapeHTML(activity.link)}" target="_blank" rel="noopener noreferrer">View Project / GitHub</a></p>` : ""}
        <button class="btn" onclick="this.parentElement.remove()">Close</button>
    `;

    document.getElementById("activityContainer").appendChild(details);
}

function showForm() {
    document.getElementById("activityForm").classList.toggle("hidden");
}

function addActivity() {
    const title = document.getElementById("title").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const description = document.getElementById("description").value.trim();
    const image = document.getElementById("image").value.trim();
    const link = document.getElementById("link").value.trim();

    if (!title || !subject || !description) {
        alert("Please fill in the title, subject, and description.");
        return;
    }

    activities.push({ title, subject, description, image, link });

    displayActivities();

    document.getElementById("activityForm").classList.add("hidden");

    document.querySelectorAll("#activityForm input, #activityForm textarea")
        .forEach(input => input.value = "");

    alert("Activity added successfully!");
}

displayActivities();

// CHANGE AND SAVE PROFILE PICTURE

const imageInput = document.getElementById("imageInput");
const profileImage = document.getElementById("profileImage");
const imagePlaceholder = document.getElementById("imagePlaceholder");

// Load saved picture
const savedPhoto = localStorage.getItem("portfolioProfileImage");

if (savedPhoto) {
    profileImage.src = savedPhoto;
    profileImage.hidden = false;
    imagePlaceholder.hidden = true;
}

// Change picture
imageInput.addEventListener("change", function () {

    const file = this.files[0];

    if (file && file.type.startsWith("image/")) {

        const reader = new FileReader();

        reader.onload = function (event) {

            const imageData = event.target.result;

            profileImage.src = imageData;
            profileImage.hidden = false;
            imagePlaceholder.hidden = true;

            localStorage.setItem(
                "portfolioProfileImage",
                imageData
            );
        };

        reader.readAsDataURL(file);
    }

});