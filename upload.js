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
