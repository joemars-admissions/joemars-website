const s = (el, parent=document) => parent.querySelector(el);
const sAll = (el, parent=document)=>{parent.querySelectorAll(el)};

const studentId = s('input[name="sid"]');
const searchButton = s('input[name="search"]');
const resetButton = s('input[name="reset"]');
const submitButton = s('input[name="save"]');

submitButton.addEventListener("click", (event) => {
    if (!confirm("Are you sure you want to submit?")) {
        event.preventDefault();
    }
});

updateButton.addEventListener("click", (event) => {
    if (!confirm("Press to update")) {
        event.preventDefault();
    }
});

searchButton.addEventListener("click", () => {
    if (!FullName.value.trim()) {
        const enteredName = prompt("Please enter Full name:");
        if (enteredname !== null) {
            fullname.value = enteredname;
        }
    }
});

// 1. Alert box when the Reset button is clicked
function resetAlert() {
    alert("The form has been reset. All fields are now cleared.");
}

// 2. Search button: if Full Name is empty, ask for it with a prompt
function searchStudent() {
    var nameField = document.getElementByName("fn");

    if (nameField.value.trim() === "") {
        var enteredName = prompt("The Full Name field is empty. Please enter Full Name:");

        // prompt returns null if the user clicks Cancel
        if (enteredName!== null && enteredName.trim() !== "") {
            nameField.value = enteredName.trim();
        }
    } else {
        alert("Searching for Full Name: " + nameField.value);
    }
}

// 3. Submit button: ask the user to confirm or decline
function confirmSubmit() {
    var proceed = confirm("Are you sure you want to submit this admission form?");

    if (proceed) {
        alert("Form submitted successfully.");
    }
    // true = form is submitted, false = submission is cancelled
    return proceed;
}

