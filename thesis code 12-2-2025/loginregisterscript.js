/* --- GLOBAL VARIABLES --- */
let currentQueue = 102;
let userTicket = null;

/* --- LOGIN PAGE LOGIC --- */
function doLogin(event) {
    event.preventDefault(); // Stop form from refreshing
    
    const id = document.getElementById('studentId').value;
    const name = document.getElementById('studentName').value;

    if(id && name) {
        // 1. Save data to browser storage
        localStorage.setItem('lpu_student_id', id);
        localStorage.setItem('lpu_student_name', name);
        
        // 2. Show "Authenticating..." on the button
        const btn = document.querySelector('.custom-btn');
        if(btn) btn.innerText = "Authenticating...";
        
        // 3. Redirect to STUDENT VIEW after 1 second
        setTimeout(() => {
            window.location.href = 'student_view.html'; // <--- THIS IS THE FIX
        }, 1000);

    } else {
        alert("Please enter Student ID and Name");
    }
}

/* --- OPTIONAL: GLOBAL NAVIGATION --- */
function navigate(url) {
    window.location.href = url;
}