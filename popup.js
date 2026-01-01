document.getElementById("send").addEventListener("click", () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const url = tabs[0].url;
    fetch("http://localhost:5500/extract-audio", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: url }),
    })
      .then((res) => res.json())
      .then((data) => {
        document.getElementById("status").innerText =
          "Audio generado: " + data.filename;
      })
      .catch((err) => {
        document.getElementById("status").innerText = "Error: " + err;
      });
  });
});
