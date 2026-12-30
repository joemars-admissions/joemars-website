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

<script>
const photo = document.getElementById("photo");
const photoLink = document.getElementById("photoLink");
const photoStatus = document.getElementById("photoStatus");

function setStatus(message, ok) {
  photoStatus.textContent = message;
  photo.setCustomValidity(ok ? "" : message);
}

photo.addEventListener("change", async () => {
  const file = photo.files[0];
  photoLink.value = "";
  if (!file) return setStatus("", true);
  if (file.size > 5 * 1024 * 1024)
    return setStatus("Picture must be under 5 MB.", false);

  setStatus("Uploading picture, please wait...", false);
  const data = new FormData();
  data.append("file", file);
  data.append("upload_preset", "joemars_admissions");

  try {
    const res = await fetch(
      "https://api.cloudinary.com/v1_1/qgkp7fgd/image/upload",
      { method: "POST", body: data }
    );
    const result = await res.json();
    if (!res.ok) throw new Error(result.error.message);
    photoLink.value = result.secure_url;
    setStatus("Picture uploaded ✔️", true);
  } catch (err) {
    setStatus("Upload failed: " + err.message + ". Choose the picture again.", false);
  }
});
</script>
