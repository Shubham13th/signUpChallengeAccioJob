const form = document.getElementById('signUp-form');
const email = document.getElementById('email');
const password = document.getElementById('password');

const emailError = document.getElementById('email-error');
const passwordError = document.getElementById('password-error');
const success = document.getElementById('success');


function validateEmail() {
    let regix = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (regix.test(email.value)) {
        emailError.style.display = 'none'
        return true;
    } else {
        emailError.style.display = 'block'
        emailError.style.color = 'red'
        return false;
    }
}

function validatePassword() {
    if (password.value.length > 8) {
        passwordError.style.display = 'none'
        return true;
    } else {
        passwordError.style.display = 'block'
        passwordError.style.color = 'red'
        return false;
    }
}


email.addEventListener('input', checkSuccess);
password.addEventListener('input', checkSuccess);

function checkSuccess() {
    if (validateEmail() && validatePassword()) {
        success.style.display = 'block';
        success.style.color = 'green';
        // success.textContent = "Valid email & password!";
    } else {
        success.style.display = 'none';
    }
}


form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (validatePassword() && validateEmail()) {
        alert("Are you sure you want to submit?");
        alert("successful signup!")
    }


})
