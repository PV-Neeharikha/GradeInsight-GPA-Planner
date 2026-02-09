function signupfunc()
{
    const name = document.getElementById("name").value.trim();
    const age = document.getElementById("age").value.trim();
    const username = document.getElementById("user_name").value.trim();
    const password = document.getElementById("password").value.trim();
    const cpassword = document.getElementById("passwordc").value.trim();

    if (name === "" || age ==="" || username === "" || password === "" || cpassword === "") 
    {
        alert("Please all credentials !!");
        return false; 
    }
    if (age>100)
    {
        alert("Enter valid credentials !!");
        return false; 
    }
    if (cpassword !== password) 
    {
      alert("Please make sure password and confirm password match !!");
      return false; 
    }
    
    alert("✅ Signed up successfully!");
    window.location.href = "HomePage.html";
    return false;
}