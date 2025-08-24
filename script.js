// script.js
$(document).ready(function() {
    // Add task
    $('#addBtn').click(function() {
        let task = $('#taskInput').val();
        if (task) {
            $('#taskList').append(
                `<li>
                    <span>${task}</span>
                    <button class="delete">X</button>
                </li>`
            );
            $('#taskInput').val('');
            updateTaskCount();
        }
    });

    // Toggle complete
    $('#taskList').on('click', 'span', function() {
        $(this).toggleClass('completed');
        updateTaskCount();
    });

    // Delete task
    $('#taskList').on('click', '.delete', function() {
        $(this).parent().remove();
        updateTaskCount();
    });

    // Clear all tasks
    $('#clearBtn').click(function() {
        $('#taskList').empty();
        updateTaskCount();
    });

    // Update task count
    function updateTaskCount() {
        let taskCount = $('#taskList li').length;
        $('#taskCount').text(`Tasks: ${taskCount}`);
    }
});
