function ValidateEmail(inputText) {
    var emailField = inputText.email.value;
    var mailformat = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

    if (emailField === "") {
        alert("Please enter the email");
        return false;
    }
    
    if (emailField.match(mailformat)) {
        alert("You have entered a valid email address!");
        return true;
    } else {
        alert("You have entered an invalid email address!");
        return false;
    }
}