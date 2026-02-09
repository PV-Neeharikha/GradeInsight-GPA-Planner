function resetp()
{
    const username = document.getElementById("user_name").value.trim();
    const password = document.getElementById("password").value.trim();
    const cpassword = document.getElementById("passwordc").value.trim();
    const unique = document.getElementById("id").value.trim();

    if (username === "" || password === "" || unique === ""|| cpassword === "") {
      alert("Please enter both username,password and unique id !!");
      return false; 
    }
    if (cpassword !== password) 
    {
      alert("Please make sure password and confirm password match !!");
      return false; 
    }
    
    alert("✅ Password reset successful!");
    window.location.href = "Login.html";
    return false;
}