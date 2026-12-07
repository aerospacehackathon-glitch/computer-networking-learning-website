// JavaScript Fundamentals & DOM Manipulation for Computer Networking Website

// Feature 1: Load and display structured data from networking.xml
function loadXMLTopics() {
    var output = document.getElementById("xml-output");
    output.innerHTML = "<p>Loading XML data...</p>";

    fetch("networking.xml")
        .then(function (response) {
            if (!response.ok) {
                throw new Error("Could not load networking.xml");
            }
            return response.text();
        })
        .then(function (xmlText) {
            var parser = new DOMParser();
            var xmlDoc = parser.parseFromString(xmlText, "text/xml");
            var modules = xmlDoc.getElementsByTagName("module");

            var html = "<table><thead><tr><th>ID</th><th>Module</th><th>Key Concepts</th><th>Level</th></tr></thead><tbody>";

            for (var i = 0; i < modules.length; i++) {
                var id = modules[i].getAttribute("id");
                var title = modules[i].getElementsByTagName("title")[0].textContent;
                var concepts = modules[i].getElementsByTagName("key_concepts")[0].textContent;
                var level = modules[i].getElementsByTagName("difficulty")[0].textContent;

                html += "<tr>";
                html += "<td>" + id + "</td>";
                html += "<td>" + title + "</td>";
                html += "<td>" + concepts + "</td>";
                html += "<td>" + level + "</td>";
                html += "</tr>";
            }

            html += "</tbody></table>";
            output.innerHTML = html;
        })
        .catch(function (error) {
            output.innerHTML = "<p style='color: red;'>Unable to load XML via fetch (if opening via file://, please run using a local server or GitHub Pages). You can still view <a href='networking.xml' target='_blank'>networking.xml</a> directly.</p>";
        });
}

// Feature 2: Live filter for Network Devices Table (devices.html)
function filterDevices() {
    var input = document.getElementById("deviceSearch");
    var filter = input.value.toUpperCase();
    var table = document.getElementById("deviceTable");
    var rows = table.getElementsByTagName("tr");

    for (var i = 1; i < rows.length; i++) {
        var rowText = rows[i].textContent || rows[i].innerText;
        if (rowText.toUpperCase().indexOf(filter) > -1) {
            rows[i].style.display = "";
        } else {
            rows[i].style.display = "none";
        }
    }
}

// Feature 3: Show/Hide Box Toggle (topologies.html and diagrams.html)
function toggleBox(boxId, btnId) {
    var box = document.getElementById(boxId);
    var btn = document.getElementById(btnId);

    if (box.style.display === "block") {
        box.style.display = "none";
        btn.innerHTML = btn.innerHTML.replace("Hide", "Show");
    } else {
        box.style.display = "block";
        btn.innerHTML = btn.innerHTML.replace("Show", "Hide");
    }
}

// Feature 4: Interactive Networking Quiz Evaluator (quiz.html)
function checkQuiz() {
    var correctAnswers = {
        q1: "b",
        q2: "b",
        q3: "a",
        q4: "c",
        q5: "b"
    };

    var score = 0;
    var total = 5;
    var answered = 0;

    for (var i = 1; i <= total; i++) {
        var qName = "q" + i;
        var options = document.getElementsByName(qName);

        for (var j = 0; j < options.length; j++) {
            if (options[j].checked) {
                answered++;
                if (options[j].value === correctAnswers[qName]) {
                    score++;
                }
            }
        }
    }

    var resultBox = document.getElementById("quizResult");

    if (answered < total) {
        resultBox.innerHTML = "<p style='color: orange;'><strong>Please answer all 5 questions before submitting!</strong></p>";
        return;
    }

    var message = "";
    if (score >= 4) {
        message = "Great job! You have a strong understanding of Computer Networking.";
        resultBox.style.borderColor = "green";
    } else if (score >= 2) {
        message = "Good effort! Review the topics and try again.";
        resultBox.style.borderColor = "orange";
    } else {
        message = "Keep practicing! Go through the Devices, Topologies, and Diagrams pages.";
        resultBox.style.borderColor = "red";
    }

    resultBox.innerHTML = "<p><strong>Your Score: " + score + " / " + total + "</strong></p><p>" + message + "</p>";
}

function resetQuiz() {
    var resultBox = document.getElementById("quizResult");
    resultBox.style.borderColor = "#999999";
    resultBox.innerHTML = "<p class='muted-text'>Select your answers and click \"Submit Quiz\" to see your score.</p>";
}

// Feature 5: Form Validation for Feedback Form (quiz.html)
function validateForm() {
    var name = document.getElementById("studentName").value.trim();
    var rollNo = document.getElementById("rollNo").value.trim();
    var email = document.getElementById("email").value.trim();
    var topic = document.getElementById("topic").value;
    var message = document.getElementById("message").value.trim();
    var formMessage = document.getElementById("formMessage");

    if (name.length < 3) {
        formMessage.innerHTML = "<p style='color: red;'><strong>Error:</strong> Please enter a valid name (at least 3 characters).</p>";
        return false;
    }

    if (rollNo === "") {
        formMessage.innerHTML = "<p style='color: red;'><strong>Error:</strong> Roll Number cannot be empty.</p>";
        return false;
    }

    if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
        formMessage.innerHTML = "<p style='color: red;'><strong>Error:</strong> Please enter a valid email address.</p>";
        return false;
    }

    if (message.length < 5) {
        formMessage.innerHTML = "<p style='color: red;'><strong>Error:</strong> Please write your doubt or feedback (at least 5 characters).</p>";
        return false;
    }

    formMessage.innerHTML = "<p style='color: green;'><strong>Thank you, " + name + "!</strong> Your feedback on <em>" + topic + "</em> has been recorded successfully.</p>";
    document.getElementById("feedbackForm").reset();
    return false;
}
