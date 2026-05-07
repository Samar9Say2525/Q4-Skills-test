const user = "John Batumbahay";
const password = "12c4yber";

function verifyUser() {
    let userName = document.getElementById("Username").value;
    let passWord = document.getElementById("Passwd").value;
    let fb = document.getElementById("feedback");

    if (user === userName && password === passWord) {
        fb.innerText = "Access Granted";
        window.location.href = "notebook.html";
    } else {
        fb.innerText = "Access Denied";
    }
}