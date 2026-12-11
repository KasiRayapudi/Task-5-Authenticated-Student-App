
const API_URL = "https://task-5-authenticated-student-app.onrender.com/api/students";
const AUTH_URL = "https://task-5-authenticated-student-app.onrender.com/api/auth";
// Authentication elements
const authSection = document.getElementById("authSection");
const dashboardSection = document.getElementById("dashboardSection");
const loginSection = document.getElementById("loginSection");
const registerSection = document.getElementById("registerSection");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const showRegisterBtn = document.getElementById("showRegisterBtn");
const showLoginBtn = document.getElementById("showLoginBtn");
const logoutBtn = document.getElementById("logoutBtn");

const authMessage = document.getElementById("authMessage");
const loggedInUser = document.getElementById("loggedInUser");

// Student elements
const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const studentId = document.getElementById("studentId");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const courseInput = document.getElementById("course");

const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const formTitle = document.getElementById("formTitle");
const message = document.getElementById("message");

// Authentication state
let authToken = sessionStorage.getItem("authToken");
let currentUser = JSON.parse(
    sessionStorage.getItem("currentUser") || "null"
);

// Display authentication messages
function showAuthMessage(text, type) {
    authMessage.textContent = text;
    authMessage.className = type;
}

// Display student messages
function showMessage(text, type) {
    message.textContent = text;
    message.className = type;
}

// Common authenticated request helper
async function apiRequest(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers: {
            ...(options.headers || {}),
            Authorization: `Bearer ${authToken}`
        }
    });

    const data = await response.json();

    if (response.status === 401) {
        logout();
        throw new Error("Session expired. Please log in again.");
    }

    if (!response.ok) {
        throw new Error(data.message || "Request failed");
    }

    return data;
}

// Switch between login and registration
showRegisterBtn.addEventListener("click", () => {
    loginSection.hidden = true;
    registerSection.hidden = false;
    showAuthMessage("", "");
});

showLoginBtn.addEventListener("click", () => {
    registerSection.hidden = true;
    loginSection.hidden = false;
    showAuthMessage("", "");
});

// Registration
registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const user = {
        name: document.getElementById("registerName").value.trim(),
        email: document.getElementById("registerEmail").value.trim(),
        password: document.getElementById("registerPassword").value
    };

    try {
        const response = await fetch(`${AUTH_URL}/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(user)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Registration failed");
        }

        registerForm.reset();
        registerSection.hidden = true;
        loginSection.hidden = false;

        document.getElementById("loginEmail").value = user.email;

        showAuthMessage(
            "Registration successful! Please log in.",
            "success"
        );

    } catch (error) {
        showAuthMessage(error.message, "error");
    }
});

// Login
loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const credentials = {
        email: document.getElementById("loginEmail").value.trim(),
        password: document.getElementById("loginPassword").value
    };

    try {
        const response = await fetch(`${AUTH_URL}/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(credentials)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Login failed");
        }

        authToken = data.token;
        currentUser = data.user;

        sessionStorage.setItem("authToken", authToken);
        sessionStorage.setItem(
            "currentUser",
            JSON.stringify(currentUser)
        );

        loginForm.reset();
        showDashboard();

    } catch (error) {
        showAuthMessage(error.message, "error");
    }
});

// Show dashboard
function showDashboard() {
    authSection.hidden = true;
    dashboardSection.hidden = false;

    loggedInUser.textContent = currentUser.name;

    fetchStudents();
}

// Logout
function logout() {
    authToken = null;
    currentUser = null;

    sessionStorage.removeItem("authToken");
    sessionStorage.removeItem("currentUser");

    dashboardSection.hidden = true;
    authSection.hidden = false;

    loginSection.hidden = false;
    registerSection.hidden = true;

    studentList.innerHTML = "";
    resetForm();

    showAuthMessage("You have logged out successfully.", "success");
}

logoutBtn.addEventListener("click", logout);

// Fetch all students belonging to logged-in user
async function fetchStudents() {
    try {
        const students = await apiRequest(API_URL);

        studentList.innerHTML = "";

        if (students.length === 0) {
            studentList.innerHTML =
                '<tr><td colspan="4">No students found.</td></tr>';
            return;
        }

        students.forEach(student => {
            const row = document.createElement("tr");

            [student.name, student.email, student.course]
                .forEach(value => {
                    const cell = document.createElement("td");
                    cell.textContent = value;
                    row.appendChild(cell);
                });

            const actions = document.createElement("td");

            const editBtn = document.createElement("button");
            editBtn.textContent = "Edit";
            editBtn.className = "edit-btn";
            editBtn.addEventListener("click", () => editStudent(student));

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.className = "delete-btn";
            deleteBtn.addEventListener(
                "click",
                () => deleteStudent(student._id)
            );

            actions.append(editBtn, deleteBtn);
            row.appendChild(actions);
            studentList.appendChild(row);
        });

    } catch (error) {
        showMessage(error.message, "error");
    }
}

// Add or update student
studentForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const student = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        course: courseInput.value.trim()
    };

    if (student.name.length < 3) {
        showMessage("Name must contain at least 3 characters.", "error");
        return;
    }

    if (!student.name || !student.email || !student.course) {
        showMessage("Please fill in all fields.", "error");
        return;
    }

    const id = studentId.value;
    const url = id ? `${API_URL}/${id}` : API_URL;
    const method = id ? "PUT" : "POST";

    try {
        await apiRequest(url, {
            method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(student)
        });

        showMessage(
            id ? "Student updated successfully!" : "Student added successfully!",
            "success"
        );

        resetForm();
        await fetchStudents();

    } catch (error) {
        showMessage(error.message, "error");
    }
});

// Edit student
function editStudent(student) {
    studentId.value = student._id;
    nameInput.value = student.name;
    emailInput.value = student.email;
    courseInput.value = student.course;

    formTitle.textContent = "Edit Student";
    submitBtn.textContent = "Update Student";
    cancelBtn.hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Delete student
async function deleteStudent(id) {
    if (!confirm("Are you sure you want to delete this student?")) {
        return;
    }

    try {
        await apiRequest(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        showMessage("Student deleted successfully!", "success");
        await fetchStudents();

    } catch (error) {
        showMessage(error.message, "error");
    }
}

// Reset student form
function resetForm() {
    studentForm.reset();
    studentId.value = "";

    formTitle.textContent = "Add New Student";
    submitBtn.textContent = "Add Student";
    cancelBtn.hidden = true;
}

cancelBtn.addEventListener("click", resetForm);

// Restore session if token exists
if (authToken && currentUser) {
    showDashboard();
} else {
    authSection.hidden = false;
    dashboardSection.hidden = true;
}
