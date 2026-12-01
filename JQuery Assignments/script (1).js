
$(document).ready(function () {

    // 1. Click on product to highlight it
    $(".product").click(function () {

        // Remove highlight from all products
        $(".product").removeClass("highlight");

        // Highlight the clicked product
        $(this).addClass("highlight");

    });


    // 2. Hover over product to show additional details
    $(".details").hide();

    $(".product").hover(

        function () {
            // Mouse enters product
            $(this).find(".details").show();
        },

        function () {
            // Mouse leaves product
            $(this).find(".details").hide();
        }

    );


    // 3. Favorite button toggles selected class
    $(".favorite").click(function (event) {

        // Prevent product click event from executing
        event.stopPropagation();

        // Toggle selected class on product
        $(this).closest(".product").toggleClass("selected");

        // Change favorite button text
        if ($(this).closest(".product").hasClass("selected")) {
            $(this).text("♥ Favorited");
        }
        else {
            $(this).text("♡ Favorite");
        }

    });


    // 4. Attribute selector for discounted products
    $('[data-discount="yes"]').addClass("discount");


    // 5. Alert if product is out of stock
    $(".product").click(function () {

        if ($(this).data("stock") === "out") {
            alert("Sorry! This product is currently out of stock.");
        }

    });

});
