chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "READ_PAGE") {
    // 1. Try LeetCode selector
    let problemElement = document.querySelector(
      '[data-track-load="description_content"]',
    );

    // 2. Try GFG selectors if LeetCode fails
    if (!problemElement) {
      problemElement =
        document.querySelector(".problems_problem_content__D_m_Q") ||
        document.querySelector(".problem-statement") ||
        document.querySelector(".problem_question_content") ||
        document.querySelector('[class*="problem_content"]');
    }

    // 3. Final Fallback
    if (!problemElement) {
      const mainContent =
        document.querySelector("article") || document.querySelector("main");
      problemElement = mainContent;
    }

    const problemText = problemElement
      ? problemElement.innerText.trim()
      : "Could not find problem description.";

    console.log("Buddy Scraped Text:", problemText);

    sendResponse({ text: problemText });
  }

  // CRITICAL FIX: Keeps the message channel open for asynchronous processing
  return true;
});
