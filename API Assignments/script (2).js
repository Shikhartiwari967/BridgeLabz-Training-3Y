
$(document).ready(function () {

    // API URL
    const API_URL = "http://localhost:3003/tasks";


    // Function to load tasks
    function loadTasks() {

        // Get selected filter value
        let filter = $("#filter").val();

        let query = {};

        // Apply query parameters
        if (filter === "low") {
            query.priority = "low";
        }
        else if (filter === "medium") {
            query.priority = "medium";
        }
        else if (filter === "high") {
            query.priority = "high";
        }
        else if (filter === "completed") {
            query.completed = "true";
        }

        // Show loading message
        $("#loading").show();

        $("#task-list").empty();

        // AJAX GET request
        $.ajax({

            url: API_URL,

            type: "GET",

            data: query,

            success: function (tasks) {

                $("#loading").hide();

                $("#task-list").empty();

                if (tasks.length === 0) {

                    $("#task-list").html(
                        "<p>No tasks found.</p>"
                    );

                    return;
                }

                // Display tasks
                $.each(tasks, function (index, task) {

                    let completedClass =
                        task.completed ? "completed-task" : "";

                    let html = `
                        <div class="task ${completedClass}">

                            <div class="task-info">

                                <h3>${task.title}</h3>

                                <span class="priority ${task.priority}">
                                    ${task.priority.toUpperCase()} PRIORITY
                                </span>

                            </div>

                            <label>
                                <input
                                    type="checkbox"
                                    class="task-checkbox"
                                    data-id="${task.id}"
                                    ${task.completed ? "checked" : ""}
                                >
                                Completed
                            </label>

                        </div>
                    `;

                    $("#task-list").append(html);

                });

            },

            error: function () {

                $("#loading").hide();

                $("#task-list").html(
                    "<p class='error'>Error loading tasks!</p>"
                );

            }

        });

    }


    // Reload tasks when dropdown changes
    $("#filter").on("change", function () {

        loadTasks();

    });


    // Handle checkbox click
    $("#task-list").on("change", ".task-checkbox", function () {

        let checkbox = $(this);

        let id = checkbox.data("id");

        let newStatus = checkbox.is(":checked");

        // Disable checkbox during request
        checkbox.prop("disabled", true);

        // PATCH request
        $.ajax({

            url: API_URL + "/" + id,

            type: "PATCH",

            contentType: "application/json",

            data: JSON.stringify({
                completed: newStatus
            }),

            success: function () {

                // Reload list to show updated task
                loadTasks();

            },

            error: function () {

                // Revert checkbox if request fails
                checkbox.prop("checked", !newStatus);

                checkbox.prop("disabled", false);

                $("#message")
                    .text("Error updating task status!")
                    .removeClass()
                    .addClass("error");

            }

        });

    });


    // Initial loading
    loadTasks();

});
