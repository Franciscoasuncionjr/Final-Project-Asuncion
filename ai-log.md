# AI Log
<!--
This file is your record of how you worked with AI (Gemini, ChatGPT, or Claude).
Using AI is allowed. Hiding it is not. This log shows your instructor that YOU
reviewed, understood, and made decisions about your code.

WHEN to add an entry:
- Every time you use AI to plan, write, explain, or debug a part of your app.
- Add the entry right after that step works, BEFORE you commit. Don't write it all at the end.

HOW to write an entry:
- Copy the template below and fill it in. Newest entry at the bottom.
- Write in your own words. Short is fine, but be specific.
- "What I changed or rejected" is the most important part. Even small changes count:
  renaming a class, fixing a bug the AI made, simplifying code, or saying no to a suggestion.
- If you used the AI's code exactly as given, write why it was okay and what you checked.

TEMPLATE (copy from here):

## Entry [#]: [Date]
- **User story:** [US# and short title]
- **What I asked:** [Your prompt, or a short summary of it]
- **What the AI suggested:** [1–2 sentences summarizing the AI's answer]
- **What I changed or rejected, and why:** [Your decisions in your own words]
- **How I tested it:** [Which acceptance criteria you checked, and whether each passed]
- **What I learned:** [One new thing you now understand]

EXAMPLE:

## Entry 3: Nov 20, 2026
- **User story:** US1: View today's menu
- **What I asked:** "Show me how to display my menu array as cards on app.html."
- **What the AI suggested:** A forEach loop that builds the cards with innerHTML.
- **What I changed or rejected, and why:** Renamed `.item-card` to `.menu-card` to match
  my CSS. The AI forgot the empty menu case, so I asked for a hint and added a
  "No dishes today yet" message myself.
- **How I tested it:** AC1.1 passed (cards show name, photo, price). AC1.3 passed
  after my fix (empty message shows).
- **What I learned:** forEach runs the same code once for every item in an array.

Minimum of 5 meaningful AI logs.
-->

## Entry 1: December 10, 2026
- *User story:* US1: Search and Preference Filtering
- *What I asked:* Help me plan the search and filtering feature for Campus Food Guide.
- *What the AI suggested:* A search bar, category filters, and price range filters.
- *What I changed or rejected, and why:* I kept these features because they help students find food that fits their budget.
- *How I tested it:* I reviewed the planned interactions. Browser testing is still to be completed.
- *What I learned:* Search and filters narrow a list based on what the user is looking for.

## Entry 2: December 10, 2026
- *User story:* US2: Food Details Modal
- *What I asked:* What information should appear when a student selects a food item?
- *What the AI suggested:* A modal containing the food name, image, description, price, menu, stall, and operating hours.
- *What I changed or rejected, and why:* I kept the suggested details because they help students compare food options.
- *How I tested it:* I checked the planned modal contents against the project requirements. Browser testing is still to be completed.
- *What I learned:* A modal can show more information without navigating away from the food directory.

## Entry 3: December 10, 2026
- *User story:* US3: Favorites
- *What I asked:* Help me plan a feature for saving favorite meals and food stalls.
- *What the AI suggested:* A favorite button, a separate favorites section, and a way to remove saved items.
- *What I changed or rejected, and why:* I kept these suggestions so students can return to food options they like.
- *How I tested it:* I reviewed the add, view, and remove interactions. Browser testing is still to be completed.
- *What I learned:* Browser localStorage can keep favorites saved between page visits on the same browser.

## Entry 4: December 10, 2026
- *User story:* US1: Search and Preference Filtering
- *What I asked:* Help me define testable acceptance criteria for searching and filtering.
- *What the AI suggested:* Given-When-Then criteria that describe the user's action and the visible result, including an empty-results case.
- *What I changed or rejected, and why:* I used observable results and included a message for searches with no matches.
- *How I tested it:* I reviewed whether each criterion could be checked by a classmate. Actual application testing remains to be completed.
- *What I learned:* Acceptance criteria should describe results that a user can see.

## Entry 5: December 10, 2026
- *User story:* US1, US2, and US3
- *What I asked:* Help me organize the website pages and front-end project structure.
- *What the AI suggested:* A homepage, food directory, details modal, favorites section, responsive navigation, and theme switching.
- *What I changed or rejected, and why:* I kept the project front-end only and used sample food data rather than adding a backend or database.
- *How I tested it:* I reviewed the file structure and feature scope. I still need to run the website and verify the acceptance criteria.
- *What I learned:* A front-end application can demonstrate interactive features using HTML, CSS, JavaScript, and browser storage.