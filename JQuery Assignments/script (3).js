
$(document).ready(function () {

    // Initially display all banners
    $(".banner").show();


    // 1. Hide specific banners
    $("#hideBtn").click(function () {

        // Hide the first banner
        $(".banner").eq(0).hide();

    });


    // 2. Show hidden banners
    $("#showBtn").click(function () {

        // Display all banners
        $(".banner").show();

    });


    // 3. Slide Up effect
    $("#slideUpBtn").click(function () {

        // Slide up all banners
        $(".banner").slideUp(1000);

    });


    // Slide Down effect
    $("#slideDownBtn").click(function () {

        // Slide down all banners
        $(".banner").slideDown(1000);

    });


    // 4. Fade Out effect
    $("#fadeOutBtn").click(function () {

        // Gradually hide all banners
        $(".banner").fadeOut(1000);

    });


    // Fade In effect
    $("#fadeInBtn").click(function () {

        // Gradually display all banners
        $(".banner").fadeIn(1000);

    });


    // 5. Automatically rotate banners every 5 seconds

    let currentBanner = 0;

    // Initially hide all banners except the first one
    $(".banner").hide();

    $(".banner").eq(currentBanner).show();


    // Automatically change banner after every 5 seconds
    setInterval(function () {

        // Fade out current banner
        $(".banner").eq(currentBanner).fadeOut(1000);

        // Move to next banner
        currentBanner++;

        // Return to first banner after the last banner
        if (currentBanner >= $(".banner").length) {
            currentBanner = 0;
        }

        // Fade in next banner
        $(".banner").eq(currentBanner).fadeIn(1000);

    }, 5000);

});
