alert("Welcome to Login System");


var correctUsername = "nasir";
var correctPassword = "12345";

function loginSystem() {
    var attempts = 3;

    for (var i = 1; i <= attempts; i++) {

        var username = prompt("Enter Username:");
        var password = prompt("Enter Password:");

        if (username === correctUsername && password === correctPassword) {
            alert("Login Successful ✅");
            console.log("User logged in successfully");
            return; // stop function if success
        } else {
            alert("Wrong credentials ❌ Attempts left: " + (attempts - i));
            console.log("Failed attempt " + i);
        }
    }

    alert("Account Locked 🔒");
    console.log("User account locked after 3 attempts");
}

// Function call
loginSystem();