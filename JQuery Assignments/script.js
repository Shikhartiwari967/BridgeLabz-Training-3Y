$(document).ready(function () {

    alert("JavaScript is connected successfully!");

    $("#greeting").text("JavaScript is Working!");

});
$(document).ready(function () {

    // 1. Display personalized greeting based on current time
    let currentHour = new Date().getHours();

    let greeting;

    if (currentHour < 12) {
        greeting = "Good Morning! Have a wonderful day!";
    }
    else if (currentHour < 17) {
        greeting = "Good Afternoon! Welcome to our website!";
    }
    else {
        greeting = "Good Evening! Hope you had a great day!";
    }

    // Display greeting on page load
    $("#greeting").text(greeting);


    // 2. Change greeting to a motivational quote
    $("#changeGreeting").click(function () {

        let quotes = [
            "Believe in yourself!",
            "Never give up on your dreams!",
            "Success comes from hard work!",
            "Every day is a new opportunity!",
            "Keep learning and keep growing!"
        ];

        // Select a random motivational quote
        let randomIndex = Math.floor(Math.random() * quotes.length);

        $("#greeting").text(quotes[randomIndex]);

    });


    // 3. Toggle welcome message visibility
    $("#toggleMessage").click(function () {

        $("#welcomeMessage").toggle();

        // Update button text according to visibility
        if ($("#welcomeMessage").is(":visible")) {
            $(this).text("Hide Welcome Message");
        }
        else {
            $(this).text("Show Welcome Message");
        }

    });


    // 4. Show alert when greeting is clicked
    $("#greeting").click(function () {

        alert("Hello! Thank you for visiting our website.");

    });

});
