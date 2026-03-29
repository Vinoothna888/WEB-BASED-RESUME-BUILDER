// ======================= DATABASE =======================
function getDb() {
    let db = localStorage.getItem("resumeAppDb");
    if (!db) {
        db = { users: {} };
        localStorage.setItem("resumeAppDb", JSON.stringify(db));
    } else {
        db = JSON.parse(db);
    }
    return db;
}

function saveDb(db) {
    localStorage.setItem("resumeAppDb", JSON.stringify(db));
}

// ======================= FORM SWITCH =======================
function showForm(formId) {
    ["loginForm", "signupForm", "forgotForm", "otpForm", "resetForm"]
        .forEach(id => document.getElementById(id)?.classList.add("hidden"));

    document.getElementById(formId)?.classList.remove("hidden");
}

// ======================= SIGNUP =======================
function signup(event) {
    event.preventDefault();

    let name = document.getElementById("regName").value;
    let email = document.getElementById("regEmail").value;
    let pass = document.getElementById("regPass").value;
    let cpass = document.getElementById("regCPass").value;

    if (!name || !email || !pass || !cpass) {
        alert("Please fill all fields!");
        return;
    }

    if (pass !== cpass) {
        alert("Passwords do not match!");
        return;
    }

    let db = getDb();
    if (db.users[email]) {
        alert("User already exists! Please login instead.");
        return;
    }

    db.users[email] = { name: name, password: pass };
    saveDb(db);

    alert("Signup successful! Please login.");
    showForm("loginForm");
}

// ======================= LOGIN =======================
function login(event) {
    event.preventDefault();

    let email = document.getElementById("loginEmail").value;
    let pass = document.getElementById("loginPass").value;

    if (!email || !pass) {
        alert("Please fill all fields!");
        return;
    }

    let db = getDb();
    if (db.users && db.users[email]) {
        if (db.users[email].password === pass) {
            alert("Login successful!");
            localStorage.setItem("username", db.users[email].name);
            localStorage.setItem("useremail", email);
            localStorage.setItem("isLoggedIn", "true");
            window.location.href = "dashboard.html";
        } else {
            alert("Incorrect password!");
        }
    } else {
        alert("User not found!");
    }
}

// ======================= MOCK FUNCTIONS =======================
function sendOTP(event) {
    event.preventDefault();
    alert("OTP sent to your email!");
    showForm("otpForm");
}

function verifyOTP(event) {
    event.preventDefault();
    alert("OTP verified!");
    showForm("resetForm");
}

function resetPassword(event) {
    event.preventDefault();
    let newPass = document.getElementById("newPass").value;
    let newCPass = document.getElementById("newCPass").value;

    if (newPass !== newCPass) {
        alert("Passwords do not match!");
        return;
    }

    alert("Password reset successfully! Please log in with your new password.");
    showForm("loginForm");
}

// ======================= RESUME BUILDER =======================
function generateResume() {
    const name = document.getElementById('name').value || 'Your Name';
    const jobTitle = document.getElementById('jobTitle').value || 'Job Title';
    const location = document.getElementById('location').value || 'Location';
    const phone = document.getElementById('phone').value || 'Phone';
    const email = document.getElementById('email').value || 'Email';
    const linkedin = document.getElementById('linkedin').value || 'LinkedIn';

    const summary = document.getElementById('summary').value || 'Summary will appear here.';
    const skills = document.getElementById('skills').value || 'Skills will appear here.';
    const projects = document.getElementById('projects').value || 'Projects details here.';
    const certifications = document.getElementById('certifications').value || 'Certifications will appear here.';
    const experience = document.getElementById('experience').value || 'Experience details here.';
    const education = document.getElementById('education').value || 'Education details here.';

    const bgColor = document.getElementById('bgColor').value;
    const template = document.getElementById('templateSelect').value;

    const preview = document.getElementById('resumePreview');

    // Ensure the container doesn't force a white padding all around 
    // to allow full-width headers and colored backgrounds.
    preview.style.padding = '0px';
    preview.style.backgroundColor = 'white';
    preview.className = 'resume-preview'; // Reset class

    const themeColor = bgColor !== '#ffffff' ? bgColor : '#848B22'; // Use chosen color or olive green

    preview.innerHTML = `
        <div style="display: flex; flex-direction: column; width: 100%; min-height: 800px; font-family: Arial, sans-serif;">
            <!-- HEADER (Centered) -->
            <div style="background-color: ${themeColor}; color: white; padding: 40px 20px; text-align: center;">
                <h1 style="margin: 0; font-size: 32px; font-weight: bold; text-transform: uppercase; letter-spacing: 2px;">${name}</h1>
                <h3 style="margin: 8px 0 20px 0; font-size: 20px; font-weight: 300; font-style: italic;">${jobTitle}</h3>
                <div style="font-size: 14px; display: flex; justify-content: center; gap: 20px; flex-wrap: wrap; opacity: 0.9;">
                    ${email ? `<span>📧 ${email}</span>` : ''}
                    ${phone ? `<span>📞 ${phone}</span>` : ''}
                    ${location ? `<span>📍 ${location}</span>` : ''}
                    ${linkedin ? `<span>🔗 ${linkedin}</span>` : ''}
                </div>
            </div>
            
            <!-- BODY (Two Columns) -->
            <div style="display: flex; flex: 1;">
                <!-- LEFT COLUMN -->
                <div style="width: 35%; background-color: #f4f4f4; padding: 30px; box-sizing: border-box; color: #333;">
                    <div style="margin-bottom: 25px;">
                        <h3 style="border-bottom: 2px solid #ddd; padding-bottom: 5px; margin-top: 0; font-size: 16px; font-weight: bold; text-transform: uppercase;">Education</h3>
                        <p style="font-size: 14px; line-height: 1.6; margin-top: 10px;">${education.replace(/\n/g, '<br>')}</p>
                    </div>
                    
                    <div style="margin-bottom: 25px;">
                        <h3 style="border-bottom: 2px solid #ddd; padding-bottom: 5px; font-size: 16px; font-weight: bold; text-transform: uppercase;">Skills</h3>
                        <p style="font-size: 14px; line-height: 1.6; margin-top: 10px;">${skills.replace(/\n/g, '<br>')}</p>
                    </div>

                    <div style="margin-bottom: 25px;">
                        <h3 style="border-bottom: 2px solid #ddd; padding-bottom: 5px; font-size: 16px; font-weight: bold; text-transform: uppercase;">Certifications</h3>
                        <p style="font-size: 14px; line-height: 1.6; margin-top: 10px;">${certifications.replace(/\n/g, '<br>')}</p>
                    </div>
                </div>

                <!-- RIGHT COLUMN -->
                <div style="width: 65%; padding: 30px; box-sizing: border-box; background-color: white; color: #333;">
                    <div style="margin-bottom: 25px;">
                        <h3 style="border-bottom: none; font-size: 18px; font-weight: bold; text-transform: uppercase; margin-top: 0; color: #222;">Professional Summary</h3>
                        <p style="font-size: 14px; line-height: 1.6; margin-top: 10px;">${summary.replace(/\n/g, '<br>')}</p>
                    </div>

                    <div style="margin-bottom: 25px;">
                        <h3 style="border-bottom: none; font-size: 18px; font-weight: bold; text-transform: uppercase; color: #222;">Work Experience</h3>
                        <p style="font-size: 14px; line-height: 1.6; margin-top: 10px;">${experience.replace(/\n/g, '<br>')}</p>
                    </div>

                    <div style="margin-bottom: 25px;">
                        <h3 style="border-bottom: none; font-size: 18px; font-weight: bold; text-transform: uppercase; color: #222;">Projects</h3>
                        <p style="font-size: 14px; line-height: 1.6; margin-top: 10px;">${projects.replace(/\n/g, '<br>')}</p>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function saveResume() {
    let email = localStorage.getItem("useremail");
    if (!email) {
        alert("You must be logged in to save your resume!");
        window.location.href = "login.html";
        return;
    }

    let db = getDb();
    if (db.users[email]) {
        db.users[email].resume = {
            name: document.getElementById('name').value,
            jobTitle: document.getElementById('jobTitle').value,
            location: document.getElementById('location').value,
            phone: document.getElementById('phone').value,
            email: document.getElementById('email').value,
            linkedin: document.getElementById('linkedin').value,
            summary: document.getElementById('summary').value,
            skills: document.getElementById('skills').value,
            projects: document.getElementById('projects').value,
            certifications: document.getElementById('certifications').value,
            experience: document.getElementById('experience').value,
            education: document.getElementById('education').value,
            bgColor: document.getElementById('bgColor').value,
            templateSelect: document.getElementById('templateSelect').value
        };
        saveDb(db);
        alert("Resume saved successfully to your account!");
    }
}

function loadResume() {
    let email = localStorage.getItem("useremail");
    if (!email) return;

    let db = getDb();
    if (db.users[email] && db.users[email].resume) {
        let data = db.users[email].resume;
        for (let key in data) {
            let el = document.getElementById(key);
            if (el) el.value = data[key];
        }
        generateResume(); // Update preview
    }
}

document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("resumePreview")) {
        // slight delay to ensure the DOM elements are fully initialized
        setTimeout(loadResume, 100);
    }
});

async function downloadPDF() {
    if (!window.jspdf) {
        alert("PDF library is still loading, please click again in a moment!");
        return;
    }
    const { jsPDF } = window.jspdf;
    const element = document.getElementById('resumePreview');

    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');

    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('resume.pdf');
}