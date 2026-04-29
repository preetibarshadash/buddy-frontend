# Buddy: Socratic DSA Companion (Interface)

The browser-based interface for the Buddy Socratic Tutor. This Chrome Extension integrates directly into your coding workflow on LeetCode and GeeksforGeeks.

## Features
*   **Multi-Platform Scraping:** Sophisticated DOM selectors for both **LeetCode** and **GeeksforGeeks**.
*   **Side Panel Integration:** Non-intrusive UI using Chrome's Side Panel API.
*   **Real-time Interaction:** Communicates with a live cloud-hosted backend for instant hinting.

## Tech Stack
*   **Manifest V3:** Modern extension architecture.
*   **JavaScript:** Asynchronous communication and DOM manipulation.
*   **CSS3:** Styled to match the dark-mode aesthetic of modern IDEs.

## Project Structure
*   `manifest.json`: Configuration, permissions, and host rules.
*   `content.js`: Scraper logic tailored for multiple problem-solving platforms.
*   `sidepanel.js`: Handles the UI logic and API communication with the Render-hosted backend.
*   `sidepanel.html`: The structural layout and visual styling of the Buddy interface, containing the HTML elements and embedded CSS for a seamless user experience..

## Installation (Developer Mode)
1.  Clone this repository.
2.  Open Chrome and navigate to `chrome://extensions/`.
3.  Enable **Developer Mode** (top right).
4.  Click **Load Unpacked** and select the folder containing these files.
5.  Pin Buddy to your toolbar and open it on a supported LeetCode or GFG problem page.

---
*The backend logic for this extension is available at the [Buddy Backend Repository](https://github.com/preetibarshadash/buddy.git).*


## Author
**Preetibarsha Dash**
* Software Engineer
* [LinkedIn](https://www.linkedin.com/in/preetibarsha-dash/)
* [Portfolio](https://preetibarshadash.github.io/portfolio/)
