
       
   
/*

const form = document.getElementById("registration-form");
const username = document.getElementById("username");
const Email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

// Form submit event
form.addEventListener("submit", function(myEvent) {

    myEvent.preventDefault();

    const isRequiredValid = checkRequired([
        username,
        Email,
        password,
        confirmPassword
    ]);

    let isFormValid = isRequiredValid;

    if (isRequiredValid) {

        const isUsernameValid = checkLength(username, 3, 15);
        const isEmailValid = checkEmail(Email);
        const isPasswordValid = checkLength(password, 6, 15);
        const isPasswordMatch = checkPasswordMatch(password, confirmPassword);

        isFormValid = isUsernameValid &&
                      isEmailValid &&
                      isPasswordValid &&
                      isPasswordMatch;
    }

    if (isFormValid) {
        alert("Registration success!");

        form.reset();

        document.querySelectorAll(".formGroup").forEach((group) => {
            group.className = "formGroup";
        });
    }

});


// Check required fields
function checkRequired(inputArray) {

    let isValid = true;

    inputArray.forEach(input => {

        if (input.value.trim() === "") {

            showError(input, `${formatFieldName(input)} is required.`);
            isValid = false;

        } else {

            showSuccess(input);
        }

    });

    return isValid;
}


// Format field name
function formatFieldName(input) {

    return input.id.charAt(0).toUpperCase() +
           input.id.slice(1);
}


// Check input length
function checkLength(input, min, max) {

    if (input.value.length < min) {

        showError(input, `Must be at least ${min} characters`);
        return false;

    } else if (input.value.length > max) {

        showError(input, `Must be less than ${max} characters`);
        return false;

    } else {

        showSuccess(input);
        return true;
    }

}


// Check email
function checkEmail(email) {

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailPattern.test(email.value.trim())) {

        showSuccess(email);
        return true;

    } else {

        showError(email, "Email is not valid");
        return false;
    }

}


// Check password match
function checkPasswordMatch(input1, input2) {

    if (input1.value !== input2.value) {

        showError(input2, "Passwords do not match");
        return false;

    } else {

        showSuccess(input2);
        return true;
    }

}


// Show error message
function showError(input, message) {

    const formGroup = input.parentElement;

    formGroup.className = "formGroup error";

    const small = formGroup.querySelector("small");

    small.innerText = message;
}


// Show success message
function showSuccess(input) {

    const formGroup = input.parentElement;

    formGroup.className = "formGroup success";

}*/
const form = document.getElementById("registration-form");

const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (username.value.trim() === "") {
        alert("Username is required");
        return;
    }

    if (email.value.trim() === "") {
        alert("Email is required");
        return;
    }

    if (!email.value.includes("@") || !email.value.includes(".")) {
        alert("Please enter a valid email");
        return;
    }

    if (password.value.length < 6) {
        alert("Password must be at least 6 characters");
        return;
    }

    if (confirmPassword.value !== password.value) {
        alert("Passwords do not match");
        return;
    }

    alert("Registration Successful!");

    form.reset();
});


