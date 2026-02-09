const params = new URLSearchParams(window.location.search);
const subject = params.get("subject");
const index = params.get("index");

document.getElementById("subjectHeading").textContent =
    subject ? subject : "No Subject Selected";

function goToMark() {
    const mark = Number(document.getElementById("subjectinternal").value);
    const total = Number(document.getElementById("subjectinternaloutof").value);
    const output = document.getElementById("output");

    if (isNaN(mark) || isNaN(total) || mark < 0 || mark > total) {
        alert("Please enter valid marks");
        return;
    }

    const markslost = total - mark;
    let gradebest = "";
    let message = "";
    if (total==60)
    {
        if (markslost < 10) {
            gradebest = "S";
            message = "If you perform well in FAT, S grade is possible.\n Worst case: B.";
        } else if (markslost <= 20) {
            gradebest = "A";
            message = "If you perform well in FAT, A grade is possible.\n Worst case: C.";
        } else if (markslost <= 30) {
            gradebest = "B";
            message = "If you perform well in FAT, B grade is possible. \n Worst case: D.\n Make sure to Get above 25 in FAT to pass.";
        } else if (markslost <= 40) {
            gradebest = "C";
            message = "If you perform well in FAT, C grade is possible. Worst case: E.\n Make sure to Get above 35 in FAT to pass.";
        } else {
            gradebest = "D";
            message = "You are in danger! You really need to Focus!";
        }
    }
    else
    {
        if (markslost < 10) {
            gradebest = "S";
            message = "If you perform like this S grade is possible.\n Worst case: B.";
        } else if (markslost <= 20) {
            gradebest = "A";
            message = "If you perform like this A grade is possible.\n Worst case: C.";
        } else if (markslost <= 30) {
            gradebest = "B";
            message = "If you perform like this B grade is possible. \n Worst case: D.\n Make sure to do better.";
        } else if (markslost <= 40) {
            gradebest = "C";
            message = "If you perform like this C grade is possible.\n Worst case: E.\n Make sure to Get above 35 in FAT to pass.";
        } else {
            gradebest = "D";
            message = "You are in danger!";
        }
    }

    localStorage.setItem("bestGrade_" + index, gradebest);
    output.textContent = message;
}

function goToOriginal() {
    window.history.back();
}