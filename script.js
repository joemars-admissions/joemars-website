const s = (el, parent=document) => parent.querySelector(el);
const sAll = (el, parent=document)=>{parent.querySelectorAll(el)};

const resetButton = s('input[name="reset"]');
const submitButton = s('input[name="save"]');

submitButton.addEventListener("click", (event) => {
    if (!confirm("Are you sure you want to submit?")) {
        event.preventDefault();
    }
});

// 1. Alert box when the Reset button is clicked
function resetAlert() {
    alert("The form has been reset. All fields are now cleared.");
}

// 2. Submit button: ask the user to confirm or decline
function confirmSubmit() {
    var proceed = confirm("Are you sure you want to submit this admission form?");

    if (proceed) {
        alert("Form submitted successfully.");
    }
    // true = form is submitted, false = submission is cancelled
    return proceed;
}

