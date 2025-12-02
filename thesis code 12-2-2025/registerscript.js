/* --- GLOBAL VARIABLES --- */
let currentQueue = 102;

/* --- LOGIN LOGIC --- */
function doLogin(event) {
    event.preventDefault(); 
    
    const id = document.getElementById('studentId').value;
    const name = document.getElementById('studentName').value;

    // Check against registered user (Simulated Backend)
    const storedId = localStorage.getItem('lpu_user_id');
    const storedName = localStorage.getItem('lpu_user_name');

    // Allow login if it matches registered data OR if it's a generic demo login
    if((id === storedId) || (id && name)) {
        
        // Save current session
        localStorage.setItem('lpu_current_id', id);
        localStorage.setItem('lpu_current_name', name || storedName);
        
        // UI Feedback
        const btn = document.querySelector('.custom-btn');
        if(btn) btn.innerText = "Authenticating...";
        
        // Redirect to Student View
        setTimeout(() => {
            window.location.href = 'student_view.html';
        }, 1000);

    } else {
        alert("Please enter valid credentials.");
    }
}

/* --- REGISTER LOGIC --- */
function doRegister(event) {
    event.preventDefault();

    const id = document.getElementById('regId').value;
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const pass = document.getElementById('regPass').value;

    if(id && name && email && pass) {
        // Save to LocalStorage (Simulating a Database Register)
        localStorage.setItem('lpu_user_id', id);
        localStorage.setItem('lpu_user_name', name);
        localStorage.setItem('lpu_user_email', email);
        
        alert("Account Successfully Created! Please Login.");
        window.location.href = 'login.html';
    } else {
        alert("Please fill in all fields.");
    }
}