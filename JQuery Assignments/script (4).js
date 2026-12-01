
$(document).ready(function () {

    // Initially hide all contact information
    $(".contact").hide();


    // 1. Click manager to highlight all direct reports
    $(".manager > .employee").click(function () {

        // Find the direct reports of the selected manager
        let reports = $(this).next(".contact").next(".employees");

        // Remove previous highlights
        $(".member").removeClass("highlight");

        // Highlight all direct reports
        reports.children(".member").addClass("highlight");

    });


    // 2. Hover over employee to show contact information using .next()
    $(".employee").hover(

        function () {

            // Show the next contact element
            $(this).next(".contact").show();

        },

        function () {

            // Hide the next contact element
            $(this).next(".contact").hide();

        }

    );


    // 3. Click department to change background of all members using .children()
    $(".department-name").click(function () {

        // Find the department's direct child team container
        let team = $(this).next(".team");

        // Select all direct members under managers
        team.find(".employees").children(".member").each(function () {

            // Change background using jQuery
            $(this).css("background-color", "lightblue");

        });

    });


    // 4. Select a random employee and highlight sibling employees
    $("#randomEmployee").click(function () {

        // Get all employee elements
        let employees = $(".member");

        // Generate a random employee index
        let randomIndex = Math.floor(Math.random() * employees.length);

        // Select random employee
        let selectedEmployee = employees.eq(randomIndex);

        // Remove previous sibling highlights
        $(".member").removeClass("random-highlight");

        // Highlight sibling employees
        selectedEmployee.siblings(".member").addClass("random-highlight");

        // Highlight selected employee separately
        selectedEmployee.addClass("random-highlight");

    });


    // 5. Collapse team using .parent() and .find()
    $("#collapseTeam").click(function () {

        // Find parent department of each manager
        $(".manager").each(function () {

            $(this).parent().find(".employees").hide();

        });

    });


    // Expand team using .parent() and .find()
    $("#expandTeam").click(function () {

        // Find parent department and display employee lists
        $(".manager").each(function () {

            $(this).parent().find(".employees").show();

        });

    });

});
