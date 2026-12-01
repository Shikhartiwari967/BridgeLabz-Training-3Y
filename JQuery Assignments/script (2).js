
$(document).ready(function () {

    // Initially hide all answers
    $(".answer").hide();


    // 1. Click on question to toggle answer visibility
    $(".question").click(function () {

        // Toggle the answer of the clicked question
        $(this).next(".answer").toggle();

    });


    // 2. Hover over question to change its color
    $(".question").hover(

        function () {
            // Mouse enters question
            $(this).css("color", "blue");
        },

        function () {
            // Mouse leaves question
            $(this).css("color", "black");
        }

    );


    // 3. Double-click question to collapse all answers
    $(".question").dblclick(function () {

        // Hide all FAQ answers
        $(".answer").hide();

    });


    // 4. Focus on answer input to highlight parent question
    $(".answer input").focus(function () {

        // Find the parent FAQ item
        let parentFAQ = $(this).closest(".faq-item");

        // Change question background color
        parentFAQ.find(".question").css("background-color", "yellow");

    });


    // 5. Blur from input to reset background color
    $(".answer input").blur(function () {

        // Find the parent FAQ item
        let parentFAQ = $(this).closest(".faq-item");

        // Reset question background color
        parentFAQ.find(".question").css("background-color", "");

    });

});
