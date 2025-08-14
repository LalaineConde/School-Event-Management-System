document.addEventListener('DOMContentLoaded', function(){

    var loginBtn = document.getElementById('loginBtn');

    loginBtn.addEventListener('click', function(){

        var userType = document.getElementById("user-type").value;
        // var email = document.getElementById("email").value;
        // var password = document.getElementById("password").value;

        if (userType === "admin"){
            window.location.href = "admin/events.html";
        }
        else if (userType === "student"){
            window.location.href = "student/student_events.html";
        }

    });

});