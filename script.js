document.getElementById("processBtn").addEventListener("click", async function () {

  let link = document.getElementById("teralink").value.trim();

  if (!link.includes("terabox.com")) {
    alert("Please paste a valid Terabox link!");
    return;
  }

  showLoader(true);
  clearPlayer();

  try {

    // ==============================
    // 👉 अपना नया Apify Token यहाँ डालो 👇
    // ==============================
    const APIFY_TOKEN = "apify_api_lT6pIiVkoUkNnfNeaNR7Me3fyOwOJn3zC1XI";

    // आपका चुना हुआ Actor
    const ACTOR = "scraper-mind/terabox-downloader";

    const apiURL =
      `https://api.apify.com/v2/acts/${ACTOR}/run-sync-get-dataset-items?token=${APIFY_TOKEN}`;

    const res = await fetch(apiURL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        video_urls: [link],
        proxy: { useApifyProxy: true }
      })
    });

    const data = await res.json();

    if (!data || data.length === 0) {
      alert("No download link found!");
      showLoader(false);
      return;
    }

    // Apify से मिला direct download link
    const downloadLink = data[0].download_url;

    displayPlayer(link);

    displayDownloadButtons([
      { quality: "Direct Download", url: downloadLink }
    ]);

  } catch (error) {
    console.error(error);
    alert("Error processing video. Try again.");
  }

  showLoader(false);
});

function showLoader(show) {
  document.getElementById("loader").classList.toggle("hidden", !show);
}

function clearPlayer() {
  document.getElementById("playerBox").classList.add("hidden");
  document.getElementById("downloadButtons").innerHTML = "";
}

function displayPlayer(link) {
  document.getElementById("playerBox").classList.remove("hidden");
  document.getElementById("videoFrame").src = link;
}

function displayDownloadButtons(downloads) {

  let box = document.getElementById("downloadButtons");
  box.classList.add("download-grid");

  box.innerHTML = ""; // पुराने buttons साफ

  downloads.forEach(item => {
    let a = document.createElement("a");
    a.href = item.url;
    a.target = "_blank";
    a.className = "download-btn";
    a.innerText = "⬇ Download: " + item.quality;
    box.appendChild(a);
  });
}