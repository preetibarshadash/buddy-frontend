document.getElementById("ask-buddy").addEventListener("click", async () => {
  const hintBox = document.getElementById("hint-box");
  hintBox.style.display = "block";
  hintBox.innerText = "Reading LeetCode...";

  try {
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true,
    });
    const response = await chrome.tabs.sendMessage(tab.id, {
      action: "READ_PAGE",
    });

    hintBox.innerText = "Thinking...";

    const backendResponse = await fetch(
      //   "http://localhost:8765/api/buddy/hint",
      "http://15.206.157.122/api/buddy/hint",
      // "https://buddy-51vj.onrender.com/api/buddy/hint",
      {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body: response.text,
      },
    );

    const hint = await backendResponse.text();
    hintBox.innerText = hint;
  } catch (error) {
    hintBox.innerText =
      "Error: Make sure you are on a LeetCode problem page and your Java app is running!";
  }
});
