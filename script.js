/* =========================================================
   CAMPUS OS
   VANILLA JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   MOCK DATA
   Future APIs can replace these arrays.
========================================================= */

// Subjects are loaded from Flask. Do not add teacher/subject mock data here.
let subjects = [];
let timetableData = {};
let teachers = [];
let studentData = null;
let collegeData = null;
let selectedTimetableDay = new Date().toLocaleDateString("en-US", { weekday: "long" });


let attendanceData = [
    {
        subject: "Data Structures",
        code: "BCS 301",
        percentage: 86,
        present: 18,
        total: 21
    },
    {
        subject: "Computer Architecture",
        code: "BCS 302",
        percentage: 78,
        present: 14,
        total: 18
    },
    {
        subject: "Discrete Structures",
        code: "BCS 303",
        percentage: 91,
        present: 20,
        total: 22
    },
    {
        subject: "Departmental Elective",
        code: "BOE 310",
        percentage: 81,
        present: 16,
        total: 20
    }
];


let assignments = [
    {
        id: 1,
        subject: "Data Structures",
        title: "Binary Trees & Graphs",
        due: "5 September",
        category: "due",
        priority: "high",
        completed: false
    },
    {
        id: 2,
        subject: "Computer Architecture",
        title: "CPU Pipeline Report",
        due: "8 September",
        category: "upcoming",
        priority: "medium",
        completed: false
    },
    {
        id: 3,
        subject: "Discrete Structures",
        title: "Logic Problem Set",
        due: "12 September",
        category: "upcoming",
        priority: "low",
        completed: false
    },
    {
        id: 4,
        subject: "Data Structures",
        title: "Sorting Algorithms",
        due: "30 August",
        category: "completed",
        priority: "medium",
        completed: true
    },
    {
        id: 5,
        subject: "Computer Architecture",
        title: "Memory Hierarchy Notes",
        due: "28 August",
        category: "completed",
        priority: "low",
        completed: true
    }
];


let notices = [
    {
        id: 1,
        title: "Mid-semester examination schedule released",
        date: "4 September",
        category: "Important",
        description:
            "The academic office has published the mid-semester examination schedule for all departments.",
        author: "Academic Office"
    },
    {
        id: 2,
        title: "Annual Tech Fest registrations are now open",
        date: "3 September",
        category: "Event",
        description:
            "Register for hackathons, workshops, competitions and technology showcases.",
        author: "Student Council"
    },
    {
        id: 3,
        title: "Computer lab maintenance scheduled",
        date: "2 September",
        category: "General",
        description:
            "Computer Lab B will remain unavailable from 4 PM to 6 PM on Friday.",
        author: "IT Services"
    },
    {
        id: 4,
        title: "Internal assessment submission deadline",
        date: "1 September",
        category: "Academic",
        description:
            "All internal assessment records must be submitted before the upcoming deadline.",
        author: "Department Office"
    },
    {
        id: 5,
        title: "Mid-semester examination guidelines",
        date: "31 August",
        category: "Exam",
        description:
            "Students are requested to review the examination hall and identification guidelines.",
        author: "Examination Cell"
    },
    {
        id: 6,
        title: "Library hours extended during examinations",
        date: "30 August",
        category: "General",
        description:
            "The central library will remain open until 10 PM during the examination preparation period.",
        author: "Central Library"
    }
];


let events = [
    {
        title: "Campus Tech Fest 2026",
        date: "18",
        month: "SEP",
        category: "Hackathon",
        time: "10:00 AM",
        location: "Main Auditorium",
        description:
            "Three days of hackathons, workshops, technology showcases and student innovation."
    },
    {
        title: "AI & Future Technologies Workshop",
        date: "12",
        month: "SEP",
        category: "Workshop",
        time: "2:00 PM",
        location: "Seminar Hall",
        description:
            "An interactive workshop exploring AI, automation and emerging technologies."
    },
    {
        title: "Inter College Sports Meet",
        date: "20",
        month: "SEP",
        category: "Sports",
        time: "8:00 AM",
        location: "Sports Ground",
        description:
            "Annual inter-college sports competition featuring multiple disciplines."
    },
    {
        title: "Cultural Evening",
        date: "25",
        month: "SEP",
        category: "Cultural",
        time: "6:00 PM",
        location: "Open Air Theatre",
        description:
            "An evening of music, dance, art and student performances."
    },
    {
        title: "Developer Community Meetup",
        date: "28",
        month: "SEP",
        category: "Technology",
        time: "4:00 PM",
        location: "Innovation Lab",
        description:
            "Meet developers and student builders from across campus."
    },
    {
        title: "Photography Walk",
        date: "30",
        month: "SEP",
        category: "Club",
        time: "5:00 PM",
        location: "Central Plaza",
        description:
            "A relaxed campus photography walk organized by the photography club."
    }
];


let notifications = [
    {
        id: 1,
        title: "COA assignment due tomorrow.",
        time: "10 minutes ago",
        unread: true
    },
    {
        id: 2,
        title: "New campus notice posted.",
        time: "1 hour ago",
        unread: true
    },
    {
        id: 3,
        title: "Your next class starts in 20 minutes.",
        time: "2 hours ago",
        unread: false
    },
    {
        id: 4,
        title: "Tech Fest registrations are open.",
        time: "Yesterday",
        unread: false
    }
];


/* =========================================================
   DOM HELPERS
========================================================= */

const $ = selector => document.querySelector(selector);

const $$ = selector => [...document.querySelectorAll(selector)];


/* =========================================================
   APPLICATION STATE
========================================================= */

const state = {
    currentPage: "home",
    currentAssignmentFilter: "all",
    currentNoticeFilter: "All"
};


/* =========================================================
   THEME SYSTEM
========================================================= */

function getSavedTheme() {
    return localStorage.getItem("campusOS-theme") || "light";
}


function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;

    localStorage.setItem("campusOS-theme", theme);

    $$(".theme-card").forEach(card => {
        card.classList.toggle(
            "selected",
            card.dataset.themeChoice === theme
        );
    });
}


function setupThemeSystem() {

    applyTheme(getSavedTheme());

    $$(".theme-card").forEach(card => {

        card.addEventListener("click", () => {

            const selectedTheme =
                card.dataset.themeChoice;

            applyTheme(selectedTheme);

        });

    });

}


/* =========================================================
   WELCOME SCREEN
========================================================= */

function openApplication() {

    const welcome = $("#welcomeScreen");
    const app = $("#app");

    welcome.style.opacity = "0";
    welcome.style.transition = "opacity .25s ease";

    setTimeout(() => {
        welcome.classList.add("hidden");
        app.classList.remove("hidden");
    }, 250);
}


function setupWelcome() {

    $("#getStartedBtn").addEventListener(
        "click",
        openApplication
    );

    $("#exploreBtn").addEventListener(
        "click",
        openApplication
    );

}


/* =========================================================
   NAVIGATION
========================================================= */

function navigateTo(page) {

    if (!page) return;

    state.currentPage = page;

    $$(".page").forEach(section => {
        section.classList.remove("active-page");
    });

    const target = $(`#page-${page}`);

    if (target) {
        target.classList.add("active-page");
    }

    $$(".nav-item").forEach(item => {
        item.classList.toggle(
            "active",
            item.dataset.page === page
        );
    });

    $$(".mobile-nav button").forEach(item => {
        item.classList.toggle(
            "active",
            item.dataset.page === page
        );
    });

    document
        .querySelector(".sidebar")
        ?.classList.remove("mobile-open");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


function setupNavigation() {

    document.addEventListener("click", event => {

        const pageButton =
            event.target.closest("[data-page]");

        if (!pageButton) return;

        navigateTo(pageButton.dataset.page);

    });

}


/* =========================================================
   SIDEBAR
========================================================= */

function setupSidebar() {

    const collapseButton =
        $("#collapseSidebar");

    collapseButton.addEventListener(
        "click",
        () => {
            document.body.classList.toggle(
                "sidebar-collapsed"
            );
        }
    );


    $("#mobileMenu").addEventListener(
        "click",
        () => {
            $(".sidebar").classList.toggle(
                "mobile-open"
            );
        }
    );

}


/* =========================================================
   DATE / TIME
========================================================= */

function updateDateTime() {

    const now = new Date();

    const dateOptions = {
        weekday: "long",
        day: "numeric",
        month: "long"
    };

    const dateString =
        now.toLocaleDateString(
            "en-IN",
            dateOptions
        );

    const hour = now.getHours();

    let greeting = "Good Morning";

    if (hour >= 12 && hour < 17) {
        greeting = "Good Afternoon";
    }

    if (hour >= 17) {
        greeting = "Good Evening";
    }

    $("#greeting").textContent =
        `${greeting}, Aditya 👋`;

    $("#currentDate").textContent =
        dateString;

    $("#sidebarDate").textContent =
        now.toLocaleDateString(
            "en-IN",
            {
                weekday: "short",
                day: "numeric",
                month: "short"
            }
        );

    $("#sidebarTime").textContent =
        now.toLocaleTimeString(
            "en-IN",
            {
                hour: "2-digit",
                minute: "2-digit"
            }
        );

}


function setupDateTime() {

    updateDateTime();

    setInterval(updateDateTime, 30000);

}


/* =========================================================
   SUBJECT RENDER
========================================================= */

function renderSubjects() {

    const container = $("#subjectGrid");

    if (!container) return;

    if (!subjects.length) {
        container.innerHTML = `
            <p class="empty-state">
                Subjects are loading from CampusOS backend…
            </p>
        `;
        return;
    }

    container.innerHTML = subjects.map(
        (subject, index) => `
            <article class="subject-card">

                <div class="subject-top">

                    <div class="subject-icon">
                        <svg>
                            <use href="#i-book"></use>
                        </svg>
                    </div>

                    <span class="subject-code">
                        ${subject.code}
                    </span>

                </div>

                <h3>${subject.name}</h3>

                <p>${subject.teacher || "Faculty to be assigned"}</p>

                <div class="subject-meta">

                    <div>
                        <span>Teacher</span>
                        <strong>${(subject.teacher || "Faculty to be assigned").replace("Dr. ", "")}</strong>
                    </div>

                    <div>
                        <span>Credits</span>
                        <strong>${subject.credits ?? "—"}</strong>
                    </div>

                </div>

                <div class="subject-progress">

                    <div class="subject-progress-head">
                        <span>Course progress</span>
                        <strong>${subject.progress ?? 0}%</strong>
                    </div>

                    <div class="bar">
                        <i style="width:${subject.progress ?? 0}%"></i>
                    </div>

                </div>

            </article>
        `
    ).join("");

}


/* =========================================================
   ATTENDANCE RENDER
========================================================= */

function attendanceStatus(percent) {

    if (percent >= 80) {
        return "good";
    }

    if (percent >= 75) {
        return "warning";
    }

    return "low";
}


function renderAttendance() {

    const container =
        $("#attendanceSubjects");

    if (!container) return;

    container.innerHTML =
        attendanceData.map(item => {

            const status =
                attendanceStatus(item.percentage);

            const statusText =
                status === "good"
                    ? "Good"
                    : status === "warning"
                        ? "Warning"
                        : "Low";

            return `
                <article class="attendance-subject-card">

                    <div class="attendance-subject-head">

                        <div>
                            <strong>${item.subject}</strong>

                            <small>
                                ${item.code} ·
                                ${item.present}/${item.total} present
                            </small>
                        </div>

                        <span class="attendance-percent ${status}">
                            ${item.percentage}%
                        </span>

                    </div>

                    <div class="bar">
                        <i style="width:${item.percentage}%"></i>
                    </div>

                    <small>
                        Status: ${statusText}
                    </small>

                </article>
            `;

        }).join("");

}


/* =========================================================
   ASSIGNMENTS
========================================================= */

function renderAssignments(filter = "all") {

    const container =
        $("#assignmentList");

    if (!container) return;

    let filtered = assignments;

    if (filter === "completed") {

        filtered =
            assignments.filter(
                item => item.completed
            );

    } else if (filter === "upcoming") {

        filtered =
            assignments.filter(
                item =>
                    !item.completed &&
                    item.category === "upcoming"
            );

    } else if (filter === "due") {

        filtered =
            assignments.filter(
                item =>
                    !item.completed &&
                    item.category === "due"
            );

    } else {

        filtered = assignments;

    }


    if (!filtered.length) {

        container.innerHTML = `
            <div class="card" style="padding:30px;text-align:center">
                <strong>No assignments found.</strong>
            </div>
        `;

        return;
    }


    container.innerHTML =
        filtered.map(item => {

            const priorityLabel =
                item.priority.charAt(0).toUpperCase() +
                item.priority.slice(1);

            return `
                <article
                    class="assignment-card
                    ${item.completed ? "completed" : ""}"
                    data-assignment-id="${item.id}"
                >

                    <div class="assignment-card-icon">
                        <svg>
                            <use href="#i-book"></use>
                        </svg>
                    </div>

                    <div>

                        <span class="assignment-subject">
                            ${item.subject}
                        </span>

                        <strong class="assignment-title">
                            ${item.title}
                        </strong>

                        <div class="assignment-details">

                            <span>
                                Due ${item.due}
                            </span>

                            <span class="priority ${item.priority}">
                                ${priorityLabel} priority
                            </span>

                        </div>

                    </div>

                    <div class="assignment-actions">

                        ${
                            item.completed
                                ? `
                                    <button
                                        data-assignment-action="undo"
                                        data-id="${item.id}">
                                        Undo
                                    </button>
                                  `
                                : `
                                    <button
                                        data-assignment-action="complete"
                                        data-id="${item.id}">
                                        Mark Complete
                                    </button>
                                  `
                        }

                        <button
                            data-assignment-action="details"
                            data-id="${item.id}">
                            View Details
                        </button>

                    </div>

                </article>
            `;

        }).join("");

}


function setupAssignments() {

    $("#assignmentTabs").addEventListener(
        "click",
        event => {

            const button =
                event.target.closest("button");

            if (!button) return;

            state.currentAssignmentFilter =
                button.dataset.filter;

            $$("#assignmentTabs button")
                .forEach(item => {
                    item.classList.toggle(
                        "active",
                        item === button
                    );
                });

            renderAssignments(
                state.currentAssignmentFilter
            );

        }
    );


    $("#assignmentList").addEventListener(
        "click",
        async event => {

            const button =
                event.target.closest(
                    "[data-assignment-action]"
                );

            if (!button) return;

            const id =
                Number(button.dataset.id);

            const action =
                button.dataset.assignmentAction;

            const assignment =
                assignments.find(
                    item => item.id === id
                );

            if (!assignment) return;


            if (action === "complete" || action === "undo") {
                const completed = action === "complete";

                try {
                    const response = await fetch(
                        `${API_BASE_URL}/assignments/${id}`,
                        {
                            method: "PUT",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                                completed,
                                category: completed ? "completed" : "upcoming"
                            })
                        }
                    );

                    const result = await response.json();

                    if (!response.ok) {
                        throw new Error(result.message || "Assignment could not be updated");
                    }

                    const assignmentIndex = assignments.findIndex(item => item.id === id);
                    assignments[assignmentIndex] = result.assignment;
                    renderAssignments(state.currentAssignmentFilter || "all");
                    showToast(completed
                        ? "Assignment marked complete."
                        : "Assignment moved back to upcoming.");

                } catch (error) {
                    showToast(error.message || "Could not connect to the backend");
                }

                return;
            }


            if (action === "details") {

                openModal(`
                    <span class="eyebrow">
                        ASSIGNMENT
                    </span>

                    <h2 class="modal-title">
                        ${assignment.title}
                    </h2>

                    <p class="modal-subtitle">
                        ${assignment.subject}
                    </p>

                    <div class="modal-info-grid">

                        <div class="modal-info">
                            <span>Due date</span>
                            <strong>${assignment.due}</strong>
                        </div>

                        <div class="modal-info">
                            <span>Priority</span>
                            <strong>
                                ${assignment.priority}
                            </strong>
                        </div>

                        <div class="modal-info">
                            <span>Status</span>
                            <strong>
                                ${assignment.completed
                                    ? "Completed"
                                    : "Pending"}
                            </strong>
                        </div>

                        <div class="modal-info">
                            <span>Subject</span>
                            <strong>
                                ${assignment.subject}
                            </strong>
                        </div>

                    </div>

                    <div class="modal-body">
                        This is a prototype assignment detail
                        view. Later, this area can display the
                        complete assignment description,
                        resources and submission information.
                    </div>
                `);

            }

        }
    );


    $("#addAssignment").addEventListener(
        "click",
        () => {

            openModal(`
                <span class="eyebrow">
                    NEW TASK
                </span>

                <h2 class="modal-title">
                    Add Assignment
                </h2>

                <p class="modal-subtitle">
                    Add the task details below.
                </p>

                <form id="addAssignmentForm" class="modal-body">
                    <label>Subject
                        <input name="subject" required placeholder="Example: Data Structures">
                    </label>
                    <label>Assignment title
                        <input name="title" required placeholder="Example: Linked List Practice">
                    </label>
                    <label>Due date
                        <input name="due" required placeholder="Example: 15 September">
                    </label>
                    <label>Priority
                        <select name="priority" required>
                            <option value="high">High</option>
                            <option value="medium" selected>Medium</option>
                            <option value="low">Low</option>
                        </select>
                    </label>
                    <button class="primary-small" style="margin-top:20px" type="submit">
                        Save Assignment
                    </button>
                </form>
            `);

            const form = $("#addAssignmentForm");

            form.addEventListener("submit", async event => {
                event.preventDefault();

                const formData = new FormData(form);
                const payload = Object.fromEntries(formData.entries());

                try {
                    const response = await fetch(`${API_BASE_URL}/assignments`, {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(payload)
                    });

                    const result = await response.json();

                    if (!response.ok) {
                        throw new Error(result.message || "Assignment could not be saved");
                    }

                    assignments.push(result.assignment);
                    renderAssignments(state.currentAssignmentFilter || "all");
                    closeModal();
                    showToast("Assignment added successfully");

                } catch (error) {
                    showToast(error.message || "Could not connect to the backend");
                }
            });

        }
    );

}


/* =========================================================
   NOTICES
========================================================= */

function renderNotices(category = "All") {

    const container =
        $("#noticeList");

    if (!container) return;

    const filtered =
        category === "All"
            ? notices
            : notices.filter(
                item => item.category === category
            );


    container.innerHTML =
        filtered.map(notice => `
            <article class="notice-card">

                <div class="notice-card-top">

                    <span class="notice-card-category">
                        ${notice.category}
                    </span>

                    <span class="notice-date">
                        ${notice.date}
                    </span>

                </div>

                <h3>${notice.title}</h3>

                <p>
                    ${notice.description}
                </p>

                <div class="notice-card-footer">

                    <span class="notice-author">
                        ${notice.author}
                    </span>

                    <button
                        class="notice-read"
                        data-notice-id="${notice.id}">
                        Read more →
                    </button>

                </div>

            </article>
        `).join("");

}


function setupNotices() {

    $("#noticeFilters").addEventListener(
        "click",
        event => {

            const button =
                event.target.closest("button");

            if (!button) return;

            const category =
                button.dataset.category;

            state.currentNoticeFilter =
                category;

            $$("#noticeFilters button")
                .forEach(item => {
                    item.classList.toggle(
                        "active",
                        item === button
                    );
                });

            renderNotices(category);

        }
    );


    $("#noticeList").addEventListener(
        "click",
        event => {

            const button =
                event.target.closest(
                    "[data-notice-id]"
                );

            if (!button) return;

            const notice =
                notices.find(
                    item =>
                        item.id ===
                        Number(button.dataset.noticeId)
                );

            if (!notice) return;

            openModal(`
                <span class="eyebrow">
                    ${notice.category}
                </span>

                <h2 class="modal-title">
                    ${notice.title}
                </h2>

                <p class="modal-subtitle">
                    ${notice.date} · ${notice.author}
                </p>

                <div class="modal-body">
                    ${notice.description}

                    <br><br>

                    This notice detail screen can later
                    display attachments, official links,
                    department information and more.
                </div>
            `);

        }
    );

}


/* =========================================================
   EVENTS
========================================================= */

function renderEvents() {

    const container =
        $("#eventGrid");

    if (!container) return;

    container.innerHTML =
        events.slice(1).map(event => `
            <article class="event-card">

                <div class="event-date-box">
                    <strong>${event.date}</strong>
                    <span>${event.month}</span>
                </div>

                <h3>${event.title}</h3>

                <p>${event.category}</p>

                <div class="event-card-meta">
                    <span>
                        ${event.time}
                    </span>

                    <span>
                        ${event.location}
                    </span>
                </div>

                <button
                    data-event="${event.title}">
                    View Details
                </button>

            </article>
        `).join("");

}


function setupEvents() {

    document.addEventListener(
        "click",
        event => {

            const eventButton =
                event.target.closest(
                    "[data-event]"
                );

            if (!eventButton) return;

            const title =
                eventButton.dataset.event;

            const eventData =
                events.find(
                    item => item.title === title
                );

            if (!eventData) return;

            openModal(`
                <span class="eyebrow">
                    ${eventData.category}
                </span>

                <h2 class="modal-title">
                    ${eventData.title}
                </h2>

                <p class="modal-subtitle">
                    ${eventData.date} ${eventData.month}
                    · ${eventData.time}
                </p>

                <div class="modal-info-grid">

                    <div class="modal-info">
                        <span>Time</span>
                        <strong>${eventData.time}</strong>
                    </div>

                    <div class="modal-info">
                        <span>Location</span>
                        <strong>${eventData.location}</strong>
                    </div>

                </div>

                <div class="modal-body">
                    ${eventData.description}
                </div>

                <button
                    class="primary-small"
                    style="margin-top:20px"
                    onclick="closeModal()">
                    Add to my calendar
                </button>
            `);

        }
    );

}


/* =========================================================
   CAMPUS
========================================================= */

function setupCampus() {

    document.addEventListener(
        "click",
        event => {

            const button =
                event.target.closest(
                    "[data-location]"
                );

            if (!button) return;

            const location =
                button.dataset.location;

            openModal(`
                <span class="eyebrow">
                    CAMPUS LOCATION
                </span>

                <h2 class="modal-title">
                    ${location}
                </h2>

                <div class="modal-body">
                    <strong>
                        ${location}
                    </strong>
                    <br><br>
                    This is a stylized campus map placeholder.
                    A real campus map or navigation API can be
                    connected here in the future.
                </div>
            `);

        }
    );

}


/* =========================================================
   NOTIFICATIONS
========================================================= */

function renderNotifications() {

    const container =
        $("#notificationList");

    if (!container) return;

    container.innerHTML =
        notifications.map(notification => `
            <div
                class="notification-item
                ${notification.unread ? "unread" : ""}"
                data-notification-id="${notification.id}">

                <div class="notification-icon">
                    <svg>
                        <use href="#i-bell"></use>
                    </svg>
                </div>

                <div>
                    <strong>
                        ${notification.title}
                    </strong>

                    <small>
                        ${notification.time}
                    </small>
                </div>

            </div>
        `).join("");

}


function setupNotifications() {

    const panel =
        $("#notificationPanel");

    const overlay =
        $("#notificationOverlay");


    function openNotifications() {

        panel.classList.add("open");
        overlay.classList.add("open");

    }


    function closeNotifications() {

        panel.classList.remove("open");
        overlay.classList.remove("open");

    }


    $("#notificationBtn").addEventListener(
        "click",
        openNotifications
    );

    $("#closeNotifications").addEventListener(
        "click",
        closeNotifications
    );

    overlay.addEventListener(
        "click",
        closeNotifications
    );


    $("#notificationList").addEventListener(
        "click",
        event => {

            const item =
                event.target.closest(
                    "[data-notification-id]"
                );

            if (!item) return;

            const id =
                Number(item.dataset.notificationId);

            const notification =
                notifications.find(
                    item => item.id === id
                );

            if (notification) {
                notification.unread = false;
            }

            renderNotifications();

        }
    );


    $("#markAllRead").addEventListener(
        "click",
        () => {

            notifications =
                notifications.map(item => ({
                    ...item,
                    unread: false
                }));

            renderNotifications();

            showToast(
                "All notifications marked as read."
            );

        }
    );

}


/* =========================================================
   GLOBAL SEARCH
========================================================= */

function getSearchItems() {

    return [
        ...subjects.map(item => ({
            type: "Subject",
            title: item.name,
            subtitle:
                `${item.code} · ${item.teacher}`
        })),

        ...assignments.map(item => ({
            type: "Assignment",
            title: item.title,
            subtitle:
                `${item.subject} · Due ${item.due}`
        })),

        ...notices.map(item => ({
            type: "Notice",
            title: item.title,
            subtitle:
                `${item.category} · ${item.date}`
        })),

        ...events.map(item => ({
            type: "Event",
            title: item.title,
            subtitle:
                `${item.category} · ${item.location}`
        }))
    ];

}


function renderSearchResults(query) {

    const container =
        $("#searchResults");

    const trimmed =
        query.trim().toLowerCase();


    if (!trimmed) {

        container.classList.add("hidden");

        return;

    }


    const results =
        getSearchItems()
            .filter(item =>
                `${item.title} ${item.subtitle}`
                    .toLowerCase()
                    .includes(trimmed)
            )
            .slice(0, 8);


    if (!results.length) {

        container.innerHTML = `
            <div style="
                padding:20px;
                text-align:center;
                color:var(--muted);
                font-size:10px;
            ">
                No results found.
            </div>
        `;

    } else {

        container.innerHTML =
            results.map(item => `
                <button
                    class="search-result"
                    data-search-type="${item.type}">

                    <span class="search-result-icon">
                        <svg>
                            <use href="#i-search"></use>
                        </svg>
                    </span>

                    <span>
                        <strong>
                            ${item.title}
                        </strong>

                        <small>
                            ${item.type} · ${item.subtitle}
                        </small>
                    </span>

                </button>
            `).join("");

    }


    container.classList.remove("hidden");

}


function setupSearch() {

    const input =
        $("#globalSearch");

    const results =
        $("#searchResults");


    input.addEventListener(
        "input",
        event => {
            renderSearchResults(
                event.target.value
            );
        }
    );


    input.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape"
            ) {

                input.value = "";
                results.classList.add(
                    "hidden"
                );

                input.blur();

            }

        }
    );


    results.addEventListener(
        "click",
        event => {

            const result =
                event.target.closest(
                    ".search-result"
                );

            if (!result) return;

            const type =
                result.dataset.searchType;

            const pageMap = {
                Subject: "subjects",
                Assignment: "assignments",
                Notice: "notices",
                Event: "events"
            };

            navigateTo(
                pageMap[type] || "home"
            );

            results.classList.add("hidden");

            input.value = "";

        }
    );


    document.addEventListener(
        "click",
        event => {

            if (
                !event.target.closest(
                    ".global-search"
                )
            ) {
                results.classList.add(
                    "hidden"
                );
            }

        }
    );


    document.addEventListener(
        "keydown",
        event => {

            if (
                (event.ctrlKey || event.metaKey) &&
                event.key.toLowerCase() === "k"
            ) {

                event.preventDefault();

                input.focus();

            }

        }
    );

}


/* =========================================================
   MODAL
========================================================= */

function openModal(content) {

    $("#modalContent").innerHTML = content;

    $("#modalOverlay").classList.add("open");

}


function closeModal() {

    $("#modalOverlay")
        .classList.remove("open");

}


function setupModal() {

    $("#modalClose").addEventListener(
        "click",
        closeModal
    );


    $("#modalOverlay").addEventListener(
        "click",
        event => {

            if (
                event.target ===
                $("#modalOverlay")
            ) {
                closeModal();
            }

        }
    );


    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape"
            ) {
                closeModal();
            }

        }
    );

}


/* =========================================================
   TOAST
========================================================= */

function showToast(message) {

    const existing =
        document.querySelector(".toast");

    if (existing) {
        existing.remove();
    }

    const toast =
        document.createElement("div");

    toast.className = "toast";

    toast.innerHTML = `
        <span>✓</span>
        ${message}
    `;

    Object.assign(
        toast.style,
        {
            position: "fixed",
            left: "50%",
            bottom: "85px",
            transform: "translateX(-50%) translateY(10px)",
            zIndex: "200",
            padding: "10px 14px",
            background: "var(--text)",
            color: "var(--card)",
            borderRadius: "10px",
            fontSize: "9px",
            fontWeight: "700",
            boxShadow: "var(--shadow)",
            opacity: "0",
            transition: ".2s ease",
            display: "flex",
            alignItems: "center",
            gap: "7px"
        }
    );

    document.body.appendChild(toast);

    requestAnimationFrame(() => {

        toast.style.opacity = "1";
        toast.style.transform =
            "translateX(-50%) translateY(0)";

    });


    setTimeout(() => {

        toast.style.opacity = "0";
        toast.style.transform =
            "translateX(-50%) translateY(10px)";

        setTimeout(
            () => toast.remove(),
            220
        );

    }, 2200);

}


/* =========================================================
   CURRENT DAY
========================================================= */

function setupWeekSelector() {
    const selector = $("#weekSelector");
    if (!selector) return;

    selector.addEventListener("click", event => {
        const button = event.target.closest("button[data-day]");
        if (!button) return;

        selectedTimetableDay = button.dataset.day;
        renderTimetable();
    });

}


/* =========================================================
   BACKEND TIMETABLE RENDER
========================================================= */

function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>'"]/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "'": "&#39;",
        '"': "&quot;"
    }[character]));
}


function renderTimetable() {
    const page = $("#page-timetable");
    const selector = $("#weekSelector");
    const timeline = page?.querySelector(".timeline");
    const dayHeader = page?.querySelector(".timetable-day-header");
    const sidePanel = page?.querySelector(".timetable-side");

    if (!page || !selector || !timeline || !dayHeader || !sidePanel) return;

    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const today = new Date().toLocaleDateString("en-US", { weekday: "long" });

    if (!days.includes(selectedTimetableDay)) selectedTimetableDay = days[0];

    selector.innerHTML = days.map((day, index) => `
        <button class="${day === selectedTimetableDay ? "selected" : ""}" data-day="${day}">
            ${day.slice(0, 3)} <span>${index + 1}</span>
        </button>
    `).join("");

    const classes = Array.isArray(timetableData[selectedTimetableDay])
        ? timetableData[selectedTimetableDay]
        : [];

    dayHeader.innerHTML = `
        <div>
            <span class="eyebrow">${escapeHtml(selectedTimetableDay.toUpperCase())}</span>
            <h2>${selectedTimetableDay === today ? "Today's Classes" : `${escapeHtml(selectedTimetableDay)} Classes`}</h2>
        </div>
        <span class="today-pill">${selectedTimetableDay === today ? "Today" : "Selected"}</span>
    `;

    timeline.innerHTML = classes.length
        ? classes.map((item, index) => `
            <div class="timeline-item ${index === 0 && selectedTimetableDay === today ? "active-class" : ""}">
                <div class="timeline-time">
                    <strong>${escapeHtml(String(item.time || "").split("-")[0].trim())}</strong>
                    <span>${escapeHtml(item.time || "Time not set")}</span>
                </div>
                <div class="timeline-track"><span></span></div>
                <div class="timeline-card ${["purple-card", "blue-card", "green-card"][index % 3]}">
                    <div>
                        <span>${escapeHtml(item.code || "")}${item.type ? ` · ${escapeHtml(item.type)}` : ""}</span>
                        <h3>${escapeHtml(item.subject || "Class")}</h3>
                        <p>${escapeHtml(item.teacher || "Faculty to be assigned")} · Room ${escapeHtml(item.room || "—")}</p>
                    </div>
                    ${index === 0 && selectedTimetableDay === today ? '<span class="class-status">Current</span>' : ""}
                </div>
            </div>
        `).join("")
        : '<p class="empty-state">No timetable classes are available for this day.</p>';

    const totalClasses = Object.values(timetableData)
        .reduce((total, dayClasses) => total + (Array.isArray(dayClasses) ? dayClasses.length : 0), 0);
    const nextClass = classes[0];

    sidePanel.innerHTML = `
        <span class="eyebrow">THIS WEEK</span>
        <h3>Weekly Overview</h3>
        <div class="week-stat"><strong>${totalClasses}</strong><span>Total classes</span></div>
        <div class="week-stat"><strong>84%</strong><span>Average attendance</span></div>
        <div class="next-class-box">
            <span>NEXT CLASS</span>
            <strong>${escapeHtml(nextClass?.subject || "No class scheduled")}</strong>
            <small>${escapeHtml(nextClass?.time || "")}</small>
            <button data-page="subjects">View subject <svg><use href="#i-arrow"></use></svg></button>
        </div>
    `;
}


/* =========================================================
   KEYBOARD SHORTCUT
========================================================= */

function setupKeyboardShortcuts() {

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "/" &&
                document.activeElement.tagName !==
                    "INPUT"
            ) {

                event.preventDefault();

                $("#globalSearch").focus();

            }

        }
    );

}


/* =========================================================
   INITIALIZATION
========================================================= */

function init() {

    setupThemeSystem();

    setupWelcome();

    setupNavigation();

    setupSidebar();

    setupDateTime();

    renderSubjects();

    renderAttendance();

    renderAssignments();

    setupAssignments();

    renderNotices();

    setupNotices();

    renderEvents();

    setupEvents();

    setupCampus();

    renderNotifications();

    setupNotifications();

    setupSearch();

    setupModal();

    setupWeekSelector();

    setupKeyboardShortcuts();

}


/* =========================================================
   START
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    init
);
// Tera existing code
// ...
// ...

// Backend connection test
fetch("http://127.0.0.1:5000/api/health")
    .then(response => response.json())
    .then(data => {
        console.log("CampusOS Backend:", data);
    })
    .catch(error => {
        console.error("Backend connection failed:", error);
    });
    fetch("http://127.0.0.1:5000/api/student")
    .then(response => response.json())
    .then(data => {
        console.log("Student Data:", data);
    })
    .catch(error => {
        console.error("Student API failed:", error);
    });
    // ==========================================
// CAMPUSOS BACKEND DATA
// ==========================================

const API_BASE_URL = "http://127.0.0.1:5000/api";


// Get Subjects
async function loadSubjects() {
    try {
        const response = await fetch(`${API_BASE_URL}/subjects`);

        if (!response.ok) {
            throw new Error("Failed to load subjects");
        }

        const subjects = await response.json();

        console.log("CampusOS Subjects:", subjects);

        return subjects;

    } catch (error) {
        console.error("Subjects API Error:", error);
    }
}


// Get Timetable
async function loadTimetable() {
    try {
        const response = await fetch(`${API_BASE_URL}/timetable`);

        if (!response.ok) {
            throw new Error("Failed to load timetable");
        }

        const timetable = await response.json();

        console.log("CampusOS Timetable:", timetable);

        return timetable;

    } catch (error) {
        console.error("Timetable API Error:", error);
    }
}


// Get Teachers
async function loadTeachers() {
    try {
        const response = await fetch(`${API_BASE_URL}/teachers`);

        if (!response.ok) {
            throw new Error("Failed to load teachers");
        }

        const teachers = await response.json();

        console.log("CampusOS Teachers:", teachers);

        return teachers;

    } catch (error) {
        console.error("Teachers API Error:", error);
    }
}


// The functions above are retained for compatibility with the original file.
// loadCampusData() below performs the single, UI-connected API request.


/* =========================================================
   REAL API DATA → EXISTING UI
========================================================= */

async function getApiData(path) {
    const response = await fetch(`${API_BASE_URL}${path}`);

    if (!response.ok) {
        throw new Error(`Failed to load ${path}`);
    }

    return response.json();
}


function updateStudentDetails() {
    if (!studentData) return;

    const name = studentData.name || "CampusOS Student";
    const initials = name.split(" ").map(part => part[0]).join("").slice(0, 2).toUpperCase();
    const course = [
        studentData.department || collegeData?.department,
        studentData.semester ? `Semester ${studentData.semester}` : ""
    ].filter(Boolean).join(" · ");

    $$(".avatar, .top-avatar, .profile-avatar-large").forEach(element => {
        element.textContent = initials;
    });

    $$(".profile-mini-info strong").forEach(element => {
        element.textContent = name;
    });

    $$(".profile-mini-info span").forEach(element => {
        element.textContent = course;
    });
}


function renderDashboardSchedule() {
    const container = document.querySelector(".schedule-list");
    if (!container) return;

    const today = new Date().toLocaleDateString("en-US", { weekday: "long" });
    const classes = timetableData[today] || timetableData[selectedTimetableDay] || [];

    if (!classes.length) return;

    container.innerHTML = classes.slice(0, 3).map((item, index) => `
        <div class="schedule-item ${index === 0 ? "current" : ""}">
            <div class="schedule-time">
                <strong>${escapeHtml(String(item.time || "").split("-")[0].trim())}</strong>
                <span>${escapeHtml(item.time || "")}</span>
            </div>
            <div class="schedule-line"><span></span></div>
            <div class="schedule-content">
                <span class="subject-code">${escapeHtml(item.code || "")}</span>
                <h4>${escapeHtml(item.subject || "Class")}</h4>
                <p>${escapeHtml(item.teacher || "Faculty to be assigned")} · Room ${escapeHtml(item.room || "—")}</p>
            </div>
        </div>
    `).join("");
}


async function loadCampusData() {
    const results = await Promise.allSettled([
        getApiData("/subjects"),
        getApiData("/timetable"),
        getApiData("/teachers"),
        getApiData("/student"),
        getApiData("/college"),
        getApiData("/attendance"),
        getApiData("/assignments"),
        getApiData("/notices"),
        getApiData("/events")
    ]);

    const [subjectResult, timetableResult, teacherResult, studentResult, collegeResult, attendanceResult, assignmentResult, noticeResult, eventResult] = results;

    if (subjectResult.status === "fulfilled") {
        subjects = Array.isArray(subjectResult.value) ? subjectResult.value : [];
        renderSubjects();
    } else {
        console.error("Subjects API Error:", subjectResult.reason);
    }

    if (timetableResult.status === "fulfilled") {
        timetableData = timetableResult.value || {};
        renderTimetable();
        renderDashboardSchedule();
    } else {
        console.error("Timetable API Error:", timetableResult.reason);
    }

    if (teacherResult.status === "fulfilled") teachers = teacherResult.value || [];
    if (studentResult.status === "fulfilled") studentData = studentResult.value;
    if (collegeResult.status === "fulfilled") collegeData = collegeResult.value;

    if (attendanceResult.status === "fulfilled") {
        attendanceData = Array.isArray(attendanceResult.value)
            ? attendanceResult.value
            : [];
        renderAttendance();
    } else {
        console.error("Attendance API Error:", attendanceResult.reason);
    }

    if (assignmentResult.status === "fulfilled") {
        assignments = Array.isArray(assignmentResult.value)
            ? assignmentResult.value
            : [];
        renderAssignments(state.currentAssignmentFilter || "all");
    } else {
        console.error("Assignments API Error:", assignmentResult.reason);
    }

    if (noticeResult.status === "fulfilled") {
        notices = Array.isArray(noticeResult.value)
            ? noticeResult.value
            : [];
        renderNotices(state.currentNoticeFilter || "All");
        renderNotifications();
    } else {
        console.error("Notices API Error:", noticeResult.reason);
    }

    if (eventResult.status === "fulfilled") {
        events = Array.isArray(eventResult.value)
            ? eventResult.value
            : [];
        renderEvents();
    } else {
        console.error("Events API Error:", eventResult.reason);
    }

    updateStudentDetails();
}


// Existing UI initializes first; then the real Flask data replaces its mock values.
document.addEventListener("DOMContentLoaded", loadCampusData);
