
$(document).ready(function () {

    $("#search").on("input", function () {

        let value = $(this).val().trim();

        // Show loading indicator
        $("#loading").show();

        // Clear previous results
        $("#results").empty();

        // Send AJAX GET request
        $.ajax({

            url: "http://localhost:3001/products",

            type: "GET",

            data: {
                q: value
            },

            success: function (products) {

                $("#results").empty();

                // Check if products are found
                if (products.length === 0) {

                    $("#results").html(
                        '<p class="no-result">No products found</p>'
                    );

                } else {

                    // Display matching products
                    $.each(products, function (index, product) {

                        let html = `
                            <div class="product">

                                <img src="${product.image}"
                                     alt="${product.name}">

                                <h3>${product.name}</h3>

                                <p>₹${product.price}</p>

                            </div>
                        `;

                        $("#results").append(html);

                    });

                }

            },

            error: function () {

                $("#results").html(
                    '<p class="no-result">Error loading products</p>'
                );

            },

            complete: function () {

                // Hide loading indicator
                $("#loading").hide();

            }

        });

    });

});
