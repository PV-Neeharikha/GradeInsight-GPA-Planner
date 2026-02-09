function validateLogin() 
{
    const username = document.getElementById("user_name").value.trim();
    const password = document.getElementById("password").value.trim();

    if (username === "" || password === "") {
      alert("Please enter both username and password !!");
      return false; 
    }
    
    window.location.href = "HomePage.html";
    return false;
}
function openForgotPassword() {
  window.location.href = "ForgotPassword.html";
}

function openSignup() {
  window.location.href = "SignupPage.html";
}

