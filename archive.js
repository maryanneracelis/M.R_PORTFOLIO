/* DETERMINE CURRENT CATEGORY */
const currentPage =
    window.location.pathname
        .split("/")
        .pop();

let currentCategory = "activities";

if (currentPage === "quizzes.html") {
    currentCategory = "quizzes";
}

if (currentPage === "examinations.html") {
    currentCategory = "examinations";
}

if (currentPage === "projects.html") {
    currentCategory = "projects";
}

if (currentPage === "certificates.html") {
    currentCategory = "certificates";
}


/* PORTFOLIO FILES */

/*ACTIVITIES*/
"activities/RACELIS_COMPREHENSIVE REPORT_DCIT26.pdf"
"activities/RACELIS_COMPREHENSIVE INTERVIEW GUIDE.pdf"

/*EXAMINATIONS*/
"examinations/Midterm Examination.jpg"

/*CERTIFICATES*/
"certificates/Topic 1 Human-Computer Interaction Fundamentals.pdf"
"certificates/Topic 2 Design Thinking Designing for People.pdf"
"certificates/Topic 3 Evaluating User Satisfaction Through Usability Testing.pdf"
"certificates/Topic 3 Performance Real-World Applications of Algorithms in Everyday Technology.pdf"
"certificates/Topic 4 Graph Algorithms for Network Optimization Theory and Applications.pdf"
"certificates/Topic 4 Neuroinclusive HCI in Higher Education.pdf"
"certificates/Topic 2 Data Security Starts Here The Power of Encapsulation.pdf"

/*QUIZZES*/
"quizzes/Long Quiz.png"
"quizzes/Quiz 1.png"
"quizzes/Quiz 2.png"
"quizzes/Quiz 3.png"
"quizzes/Quiz 4.png"
"quizzes/Quiz 5.png"

/*PROJECTS*/
"projects/G6_COMPILED FINAL PROJECT MODULE ACTIVITIES.pdf"
"projects/GROUP-6_FINAL-PROJECT-EVALUATION.pdf"

const portfolioFiles = {

    /* ACTIVITIES */
    activities: [

        {
        name: "Activity 1: Comprehensive Report",
        type: "pdf",
        date: "September 13, 2026",
        path: "activities/RACELIS_COMPREHENSIVE REPORT_DCIT26.pdf"
        },

        {
        name: "Activity 2: Comprehensive Interview Guide",
        type: "pdf",
        date: "September 13, 2026",
        path: "activities/RACELIS_COMPREHENSIVE INTERVIEW GUIDE.pdf"
        }
        
    ],


    /* QUIZZES */
    quizzes: [

    {
        name: "First Semester: Quiz 1",
        type: "image",
        date: "October 8, 2026",
        path: "quizzes/Quiz 1.png"
    },

    {
        name: "First Semester: Quiz 2",
        type: "image",
        date: "October 9, 2026",
        path: "quizzes/Quiz 2.png"
    },

    {
        name: "First Semester: Quiz 3",
        type: "image",
        date: "October 9, 2026",
        path: "quizzes/Quiz 3.png"
    },

    {
        name: "First Semester: Long Quiz",
        type: "image",
        date: "October 11, 2026",
        path: "quizzes/Long Quiz.png"
    },

    {
        name: "First Semester: Quiz 4",
        type: "image",
        date: "November 29, 2026",
        path: "quizzes/Quiz 4.png"
    },

    {
        name: "First Semester: Quiz 5",
        type: "image",
        date: "November 29, 2026",
        path: "quizzes/Quiz 5.png"
    }

    ],
    

    /* EXAMINATIONS */
    examinations: [

        {
        name: "DCIT 26 Midterm Examination",
        type: "image",
        date: "October 10, 2026",
        path: "examinations/Midterm Examination.jpg"
        }

    ],


    /* PROJECTS */
    projects: [

        {
        name: "GROUP#6 COMPILED FINAL PROJECT MODULE ACTIVITIES",
        type: "pdf",
        date: "December 9, 2026",
        path: "projects/G6_COMPILED FINAL PROJECT MODULE ACTIVITIES.pdf"
        },

        {
        name: "GROUP#6 FINAL-PROJECT EVALUATION",
        type: "pdf",
        date: "December 9, 2026",
        path: "projects/GROUP-6_FINAL-PROJECT-EVALUATION.pdf"
        }
        
    ],


    /* CERTIFICATES */
    certificates: [

        {
        name: "COIL26-Bridge: Topic 1: Human-Computer Interaction Fundamentals",
        type: "pdf",
        date: "November 13, 2026",
        path: "certificates/Topic 1 Human-Computer Interaction Fundamentals.pdf"
        },

        {
        name: "COIL26-Bridge: Topic 2: Design Thinking Designing for People",
        type: "pdf",
        date: "November 13, 2026",
        path: "certificates/Topic 2 Design Thinking Designing for People.pdf"
        },

        {
        name: "COIL26-Bridge: Topic 3: Evaluating User Satisfaction Through Usability Testing",
        type: "pdf",
        date: "November 13, 2026",
        path: "certificates/Topic 3 Evaluating User Satisfaction Through Usability Testing.pdf"
        },

        {
        name: "COIL26-Bridge: Topic 2: Data Security Starts Here: The Power of Encapsulation",
        type: "pdf",
        date: "November 27, 2026",
        path: "certificates/Topic 2 Data Security Starts Here The Power of Encapsulation.pdf"
        },

        {
        name: "COIL26-Bridge: Topic 3: Performance Real-World Applications of Algorithms in Everyday Technology",
        type: "pdf",
        date: "December 2, 2026",
        path: "certificates/Topic 3 Performance Real-World Applications of Algorithms in Everyday Technology.pdf"
        },

        {
        name: "COIL26-Bridge: Topic 4: Graph Algorithms for Network Optimization Theory and Applications",
        type: "pdf",
        date: "December 2, 2026",
        path: "certificates/Topic 4 Graph Algorithms for Network Optimization Theory and Applications.pdf"
        },

        {
        name: "COIL26-Bridge: Topic 4: Graph Algorithms for Network Optimization Theory and Applications",
        type: "pdf",
        date: "December 2, 2026",
        path: "certificates/Topic 4 Graph Algorithms for Network Optimization Theory and Applications.pdf"
        }        
        
    ]
};


/* LOAD FILES */
document.addEventListener("DOMContentLoaded", function () {

    const files =
        portfolioFiles[currentCategory] || [];

    displayFiles(files);

});


/* DISPLAY FILES */
function displayFiles(files) {

    const fileList =
        document.getElementById("fileList");

    const emptyState =
        document.getElementById("emptyState");

    if (!fileList) return;

    fileList.innerHTML = "";

    /* NO FILES */
    if (files.length === 0) {

        if (emptyState) {
            emptyState.style.display = "flex";
        }

        return;
    }

    /* FILES EXIST */
    if (emptyState) {
        emptyState.style.display = "none";
    }

    /* CREATE FILE CARDS */
    files.forEach(function (item) {

        const card = createFileCard(item);

        fileList.appendChild(card);

    });

    /* REFRESH AOS ANIMATION */
    setTimeout(function () {

        if (typeof AOS !== "undefined") {
            AOS.refreshHard();
        }

    }, 100);

}


/* CREATE FILE CARD */
function createFileCard(item) {

    const card = document.createElement("div");

    /* CARD CLASS */
    card.className = "file-card";

    /* AOS ANIMATION */
    card.setAttribute(
        "data-aos",
        "fade-up"
    );

    card.setAttribute(
        "data-aos-duration",
        "1500"
    );

    card.setAttribute(
        "data-aos-anchor-placement",
        "top-bottom"
    );

    /* FILE ICON */
    let icon = "images/document.png";

    let typeText = "PDF File";

    if (item.type === "image") {

        icon = "images/img.png";

        typeText = "Image";

    }

    /* FILE CARD HTML */
    card.innerHTML = `

        <div class="file-card-top">

            <div class="file-icon">

                <img
                    src="${icon}"
                    alt="${typeText}"
                >

            </div>

        </div>

        <h3>${escapeHTML(item.name)}</h3>

        <p class="file-type">
            ${typeText}
        </p>

        <p class="file-date">
            ${escapeHTML(item.date)}
        </p>

        <div class="file-actions">

            <button class="view-button"type="button">VIEW</button>

        </div>

    `;


    /* VIEW BUTTON */
    const viewButton = card.querySelector(".view-button");

    viewButton.addEventListener("click", function () {

            viewFile(item);

        }
    );

    return card;
}


/* VIEW FILE */
function viewFile(item) {

    if (!item.path) {

        alert("File path is missing.");

        return;
    }


    /* OPEN FILE */
    window.open(
        item.path,
        "_blank"
    );
}


/* HTML SECURITY */
function escapeHTML(text) {

    const div = document.createElement("div");

    div.textContent = text;

    return div.innerHTML;
}
