if (!sessionStorage.getItem("pageLoaded")) {
    localStorage.clear();
    sessionStorage.setItem("pageLoaded", "true");
}
function goToLab(index) {
    const subject = document.getElementById("subject" + index).value.trim();
    if (subject === "") {
        alert("Please enter a subject name");
        return;
    }
    window.location.href =
        "Labposs.html?subject=" + encodeURIComponent(subject) + "&index=" + index;
}

for (let i = 1; i <= 6; i++) {
    const grade = localStorage.getItem("bestGrade_" + i);
    if (grade) {
        document.getElementById("gradeResult" + i).textContent ="Best possible grade: " + grade;
    }
}
function refreshPage() {
    localStorage.clear();
    sessionStorage.clear();
    location.reload();
}

function homePage() 
{
    window.location.href = "HomePage.html";
}