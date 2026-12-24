# The Spice House

A fictional Indian restaurant website for your freelance portfolio. All photography is AI-generated. The restaurant name, dishes, prices, opening hours and location details are illustrative.

## Run it on your computer (no installation needed)
1. Extract the ZIP file (Windows: right-click, Extract All).
2. Open the extracted folder.
3. Double-click index.html. It should open in Chrome or your default browser. The site works without installing packages or connecting to the internet.
4. Click the menu filters. Try the reservation form using fictional details. In demo mode it previews the enquiry and never sends it or saves it.

## Edit it with free tools
Install Visual Studio Code from https://code.visualstudio.com/ if you want a helpful editor. Choose File > Open Folder and select the extracted folder. You can also use Notepad for small edits.
- index.html: change the restaurant name, introduction, story, location and sample hours. Update the page title and description too.
- style.css: change --gold, --bg, --text and --muted at the top to change the colours.
- script.js: each dish is an object inside the menu array. Change name, price, description, category and diet. Keep the punctuation and quotation marks.
- images/: replace each JPG with a suitable photograph using the same filename, or change the image path in the code.
- Save your edits (Ctrl+S), then refresh your browser.

## WhatsApp configuration
In script.js, find const WHATSAPP_NUMBER = "";
Enter the restaurant's verified business WhatsApp number between the quotes, with country code and digits only. Do not use a personal number or any confidential value. Example format for India: 91 followed by the ten-digit business number. Remove demo labels and add truthful verified contact information only if adapting for a real business.
The number will be visible in the public source code. The form will prepare a message and open WhatsApp. The visitor must send the message; the restaurant must confirm any table booking. There is no reservation database, payment, availability check or automatic message sending. For a live restaurant, provide a relevant privacy notice and test the enquiry process.

## Publish your portfolio project on GitHub Pages
No paid hosting or custom domain is needed for the public portfolio demo.
1. Create a free account at https://github.com/ or sign in.
2. Click the + icon and New repository. Name it the-spice-house. Choose Public. You may add a README.
3. Open the repository. Choose Add file > Upload files. Upload index.html, style.css, script.js, README.md and the images folder (not the ZIP). Make sure index.html is at the repository root and all image files are under images/. Click Commit changes.
4. Open Settings > Pages. Under Build and deployment, select Deploy from a branch as the source, then main and /(root). Click Save.
5. Wait until the Pages deployment finishes, then use the URL displayed in Settings > Pages. It usually looks like https://YOUR-USERNAME.github.io/the-spice-house/
6. For future edits, upload the changed files again or edit them on GitHub and commit the changes.

GitHub Pages is intended for projects such as a portfolio, not running an online business or a commercial transaction site. If you create a real client's live business website, choose a hosting service whose terms permit that commercial use.

Official GitHub guides:
https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
