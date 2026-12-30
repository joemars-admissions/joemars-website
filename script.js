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

const photo = document.getElementById('photo');
const form = photo.form;

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const file = photo.files[0];
  if (file.size > 2 * 1024 * 1024) {
    alert('Picture must be under 2MB');
    return;
  }
  const data = new FormData();
  data.append('file', file);
  data.append('upload_preset', 'YOUR_PRESET');
  try {
    const res = await fetch('https://api.cloudinary.com/v1_1/YOUR_CLOUD_NAME/image/upload', { method: 'POST', body: data });
    if (!res.ok) throw new Error();
    document.getElementById('photoLink').value = (await res.json()).secure_url;
    HTMLFormElement.prototype.submit.call(form);
  } catch {
    alert('Picture upload failed. Please try again.');
  }
});
