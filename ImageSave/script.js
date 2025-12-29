const API_BASE = "http://localhost:3000";

async function uploadImage() {
  const fileInput = document.getElementById("file");
  const result = document.getElementById("result");

  const file = fileInput.files[0];
  if (!file) {
    alert("Resim seç bro");
    return;
  }

  const filename = Date.now() + "_" + file.name;

  const res = await fetch(`${API_BASE}/image/upload-url`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ filename, type: file.type })
  });

  const data = await res.json();

  await fetch(data.url, {
    method: "PUT",
    body: file,
    headers: {
      "Content-Type": file.type
    }
  });

  result.innerText = `Uploaded: ${filename}`;
}

async function downloadImage() {
  const name = document.getElementById("downloadName").value.trim();
  if (!name) {
    alert("Dosya adı gir bro");
    return;
  }

  const res = await fetch(`${API_BASE}/image/download-url/${name}`);
  const data = await res.json();

  window.open(data.url, "_blank");
}
