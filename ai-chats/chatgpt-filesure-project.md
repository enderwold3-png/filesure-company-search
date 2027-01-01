# filesure project

**User:** Anonymous  
**Created:** 1/1/2027 11:47:16  
**Updated:** 1/1/2027 11:47:19  
**Exported:** 1/1/2027 11:54:19  
**Link:** [https://chatgpt.com/share/6b3744eb-dcdc-83ee-a43b-089e2737f923](https://chatgpt.com/share/6b3744eb-dcdc-83ee-a43b-089e2737f923)  

## Prompt:
12/31/2026, 2:54:15 PM

# Company search

Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

**Use AI. We expect it.** Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by **Sunday, 3 January at 11:59 pm India time**.

## The task: build a company search

People rarely type a company’s name the way it’s registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:

- Find companies by name, old name or company number, even with a spelling mistake
- Show enough to tell two similar companies apart
- Filter by state and status
- Make it clear when nothing matches, and what to try next

[**Download the company list (CSV)**](https://careers.filesure.in/public/data/companies.csv)

Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

**How we assess the project.** AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long

## What to send

1. **Live link to the page.** It must open for anyone, without signing in.
2. **Code repository.** A public GitHub link, with all your code pushed.
3. **Your full AI chats.** Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, **and also save each chat as a Markdown file (.md)** in a folder named **ai-chats** in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. **A video where you show us your project,** as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.

**Without the AI chats and the video, the project is not reviewed.**

## The video: show us your project, as you would in a live interview

Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:

- **What you built.** Open the page and use it, the way a customer would.
- **How the parts connect.** Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
- **The decisions you made.** What you choose, and why? What did you decide against?
- **How you steered the AI.** What did you ask for, and where did you have to change its direction?
- **What the AI got wrong.** Show us a real example.
- **How you fixed it.** How did you notice, and what did you do?

**Talk to us, don’t read to us.** In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

**If you read from a script, we can’t take your project forward, because we can’t tell what you understand.**

## The next round: live, with your AI tools

If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

## What we look at

- **Does it work?** We’ll search for misspelt names, old names and near-twins.
- **Is it well designed?** Would a first-time visitor understand it and enjoy it?
- **How do you prompt?** Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
- **Do you understand what you built?** Can you explain it simply?

## Response:
12/31/2026, 2:54:18 PM · gpt-6-mini

This is a **take-home assignment for FileSure**, and it is essentially a 3-hour frontend + search-engine project.

The company is testing more than coding. They want to see how effectively you use AI, make technical decisions, identify mistakes and build a polished, working product.

I can help you build this step by step, from understanding the CSV to deploying the final website.

### What you need to build

(Main project)

**FileSure - Company Search**

[![How to navigate Firmable](https://images.openai.com/static-rsc-4/ovzBfRY3dfk1tVkyvYsbdw2r1VnBvKinz5LSA8FN2Afi2TaNykgGgzfqoIfV92Q-EjBaKUlc3xT4kaeZFVDIyc-BO3TEwucuEBeJrxvMGJH0-hXW7pV3qezSWNyQzkmucjMMGUl0xmrqQhI-0QVpOCAjFsFlaQooAb-HNAbIc3FG-Y9SDy1G4X27pgXDvPel?purpose=fullsize)](https://help.firmable.com/how-to-get-around-firmable)

A professional search page where users can\:

- Search 600 companies.
- Find misspelled company names.
- Search using previous company names.
- Search using company registration numbers.
- Filter by state and company status.
- View useful company details.
- See helpful messages when no results are found.

---

**Final submission requirements**

1. Live website link.
2. Public GitHub repository.
3. Complete AI chat exports in an `ai-chats` folder.
4. A 5-minute project demonstration video.

### My suggested approach

| Stage | What we will do |
|--------|--------|
| 1 | Download and understand the CSV |
| 2 | Choose the technology stack |
| 3 | Design the professional UI |
| 4 | Implement fuzzy search and filters |
| 5 | Test spelling mistakes and edge cases |
| 6 | Deploy using Vercel |
| 7 | Push code to GitHub |
| 8 | Prepare your project demonstration |

**My recommendation\:** Use React + Vite + Tailwind CSS. Implement fuzzy searching with Fuse.js. This is a practical stack for completing the assignment within the time limit.

### First, let's start.

Do you want me to guide you through **building the complete project from scratch**, including the code, UI design, search functionality, GitHub deployment and testing?

We will build it in stages so that you understand every part and can confidently explain it in the live interview.

## Prompt:
12/31/2026, 3:07:19 PM

i will  do with antigravity

## Response:
12/31/2026, 3:07:21 PM · gpt-6-mini

Perfect\! We can use **Google Antigravity** to build the entire FileSure project.

I'll help you act as the project guide while Antigravity acts as your AI developer.

### Our workflow

1. **Understand the CSV** - inspect all 600 company records.
2. **Plan the architecture** - choose the frontend, search logic and data handling.
3. **Build the UI** - professional FileSure-style design.
4. **Implement search** - fuzzy matching, old names, company numbers, state and status filters.
5. **Test** - spelling mistakes, similar names, empty searches and mobile responsiveness.
6. **Deploy** - Vercel + GitHub.
7. **Prepare submission** - AI chat exports and project demonstration.

### Important

Don't simply ask Antigravity to build everything in one prompt. Give it smaller tasks, inspect the results and correct mistakes. FileSure specifically evaluates how you steer AI.

**Let's begin with the CSV.**

Download the [careers.filesure.in](https://careers.filesure.in/public/data/companies.csv?utm_source=chatgpt.com) and keep it ready in your project folder.

Once you open Antigravity, tell me. I'll give you the first prompt to paste into it.

## Prompt:
12/31/2026, 3:07:55 PM

ok give prompt to enter for me

## Response:
12/31/2026, 3:07:57 PM · gpt-6-mini

First, open **Google Antigravity**, create a new project folder named `filesure-company-search`, and open that folder.

Paste this as your **first prompt** in Antigravity.

**standard: **

I have a take-home assignment from FileSure (filesure.in). I need to build a professional company search website using the provided dataset of 600 fictional Indian companies.

Project name: FileSure - Company Search.

Before writing any code, understand the requirements and inspect the project folder.

PROJECT REQUIREMENTS:

1. Search functionality:
- Search companies by registered company name.
- Search using previous/old company names.
- Search using company registration numbers.
- Support spelling mistakes and approximate matches using fuzzy search.
- Show relevant results even when the user enters an imperfect company name.

2. Filters:
- Filter companies by state.
- Filter companies by company status.
- Allow users to combine search and filters.

3. Search results:
- Display company name.
- Display CIN/company registration number.
- Display state.
- Display company status.
- Display previous company name wherever available.
- Make similar company names easy to distinguish.

4. User experience:
- Create a helpful empty state before searching.
- Show a clear message when no results are found.
- Suggest alternative searches when there are no matches.
- Handle spelling mistakes, very long inputs and empty inputs.
- Include a clear search option.
- Make the website fully responsive for mobile, tablet and desktop.

DESIGN DIRECTION:

Build a premium, professional financial-information platform suitable for Chartered Accountants, lawyers and business owners.

Use:
- Clean white background.
- Professional navy blue and subtle blue accents.
- Modern typography.
- Excellent spacing and alignment.
- Elegant search bar.
- Professional filter controls.
- Clean company result cards or table.
- Subtle borders, shadows and hover effects.
- Minimal, polished interface.

TECHNOLOGY:

Use React + Vite.
Use Tailwind CSS for styling.
Use Fuse.js for fuzzy searching.
Use JavaScript unless TypeScript provides a clear advantage.

IMPORTANT WORKING INSTRUCTIONS:

- First inspect the available project files.
- Do not invent company data.
- Use the actual CSV dataset that I will provide.
- Keep the search logic separate from UI components.
- Write clean, reusable and maintainable code.
- Handle errors properly.
- Do not add unnecessary features.
- Do not deploy yet.
- Do not claim that any feature works without testing it.

YOUR FIRST TASK:

1. Explain the proposed project architecture.
2. Tell me which files and folders will be created.
3. Identify how the CSV dataset will be loaded and searched.
4. Identify possible edge cases and testing requirements.
5. Wait for my approval before implementing the complete application.

I want to understand the project, not just receive generated code. Explain technical decisions in simple English.

### After entering this prompt

Antigravity should first analyse the requirements and suggest an architecture.

(Next step) When it finishes, share its response or screenshot here. I'll help you review it and give you the next prompt.

**One important thing\:** Download the actual CSV from FileSure and put it inside your project folder. We must build and test using their actual 600 records, not sample data.

## Prompt:
12/31/2026, 3:32:58 PM

explain what were r doing in project?

## Response:
12/31/2026, 3:33:00 PM · gpt-6-mini

We are building a **Company Search Website for FileSure** as part of your internship/job application take-home assignment.

Let me explain it in simple English so you understand exactly what you are building.

## 1\. What is FileSure?

FileSure is a platform that provides official information about Indian companies and LLPs.

For example, someone may want to find information about a company before doing business with it.

They may want to know\:

- What is the registered company name?
- What is its Company Identification Number (CIN)?
- In which state is it registered?
- Is the company active or inactive?
- Did it have an old company name?

Our task is to build a search page that helps users find this information easily.

## 2\. What exactly are we building?

Imagine a user opens our website.

[![Listkit Dashboard :: Behance](https://images.openai.com/static-rsc-4/rNwND6ezmUN4BOsdIodG-td6EwgeIceSNQXVt0BCOutRNCmjaAX9CQ1P_PsFJJBQf1DXY4icmAW8ZVZlhRUmqSXHhxS9EJ8e1mxBTug6ZN3I3OK2DAZhXr0hz8Wi-goM58Vo4L--IFQt7M6gfDtIXeLWvn4R_amonhVUC7o-9buWmwIN4TZ3fNHP53TNOFLl?purpose=fullsize)](https://www.behance.net/gallery/135799181/Listkit-Dashboard)

The user sees a search bar.

They can type a company name, registration number or even an incorrectly spelled name.

Our website should identify the correct company and display its details.

### Example

Suppose the actual company name is\:

**ABC Technologies Private Limited**

Users might search for it in different ways\:

| User searches | Expected behaviour |
|--------|--------|
| ABC Technologies | Find the company |
| ABC Technlogies | Find despite spelling mistake |
| ABC Technology | Find a close match |
| CIN number | Find using registration number |
| Old company name | Find using previous name |

This is the main purpose of our project.

## 3\. What features will our website have?

[![A UX Designer’s Perspective on How Foreigners Earn Caregiver Certification (Part 1) | by Jihyun Park | Medium](https://images.openai.com/static-rsc-4/5PHhQ6FacAhbtbCODUP8j3lUMHykOw0bIptctPjqegxU_Ng0Nm_MLYrTlQKylrizlhJ8vCRs2ZvvjtYflgv1VkqF2cxXNu4bRjM3bThzMSiqytWPWAUKyUOL09XvxnUGfwWAvWfig-u_NP2OO3zUlArHTzJ6a2roigPY475eJ7wK1v34N4g98wrZR3KIQ0yx?purpose=fullsize)](https://medium.com/%40pjh5566/%EC%99%B8%EA%B5%AD%EC%9D%B8-%EC%9A%94%EC%96%91%EB%B3%B4%ED%98%B8%EC%82%AC-%EC%9E%90%EA%B2%A9-%EC%B7%A8%EB%93%9D%EC%9D%84-ux-%EB%94%94%EC%9E%90%EC%9D%B4%EB%84%88%EC%9D%98-%EC%8B%9C%EC%84%A0%EC%9C%BC%EB%A1%9C-%EB%B0%94%EB%9D%BC%EB%B3%B4%EB%A9%B0-1-22aced4121e6)

**1\. Smart Company Search**

Users can search by company name, old name or CIN, including spelling mistakes.

---

[![Gain Insights With Dashboards | SmartSuite](https://images.openai.com/static-rsc-4/4Xf6GRrNkRO36xR3Auo_nhilpQyonrnGbLIF3JwynL_G_qrP7pAN4bBoDDTrg3ZVx4nyCD15C8F6L7dsR-l8gly1WOfWEx4WuCgvLCXOTlISzarVf1xufthO6NuDIFNMO2Hw4qHSls1i3FWpHcukxzAh_ZoJmKhVieR1S0ofGcutj20HEljMSwjHW18HynCU?purpose=fullsize)](https://www.smartsuite.com/features/dashboards)

**2\. Filters**

Users can filter companies by state and company status.

---

[![How to navigate Firmable](https://images.openai.com/static-rsc-4/ovzBfRY3dfk1tVkyvYsbdw2r1VnBvKinz5LSA8FN2Afi2TaNykgGgzfqoIfV92Q-EjBaKUlc3xT4kaeZFVDIyc-BO3TEwucuEBeJrxvMGJH0-hXW7pV3qezSWNyQzkmucjMMGUl0xmrqQhI-0QVpOCAjFsFlaQooAb-HNAbIc3FG-Y9SDy1G4X27pgXDvPel?purpose=fullsize)](https://help.firmable.com/how-to-get-around-firmable)

**3\. Company Results**

Display company name, CIN, state, status and previous name.

---

[![CloudConfig Portal Search (No Results) by Thabo Mbuyisa on Dribbble](https://images.openai.com/static-rsc-4/DR4ZiUiXEImuBw52oRB0K1wfAHOwnEUwgjKYr8AQCmpocmoujveVJbCuKxc0-ejYcWpIoC0rV_HxkKxCvxAG5lcyBvYMAkzkVU1C96SH4W8-cedO7zDUqligZ5m-sWe0oI9a3P-v3IAkIkWXXYZyVwXK731oXr8hk4kVDpUVCQBiRirY_rbQRCScx-eVrZU1?purpose=fullsize)](https://dribbble.com/shots/6297760-CloudConfig-Portal-Search-No-Results)

**4\. No Results Message**

If no company matches, show a helpful message and suggest trying another spelling or search term.

## 4\. How will the project work internally?

Understand this simple flow\:

**600 Company Records (CSV)**

Provided by FileSure

**React Website**

Displays the search page

**Fuse.js Search Engine**

Finds approximate and exact matches

**Filters and Matching Results**

State, status and company details

**Display Results to User**

## 5\. Which technologies are we using?

| Technology | Purpose |
|--------|--------|
| React | Build the website |
| Vite | Run the React project |
| Tailwind CSS | Design and styling |
| JavaScript | Application logic |
| Fuse.js | Fuzzy search |
| GitHub | Store our code |
| Vercel | Publish our website |
| Antigravity | AI coding assistant |

## 6\. What does FileSure expect from us?

They are evaluating five things\:

| Evaluation | Marks |
|--------|--------|
| AI steering | 35 |
| System architecture | 20 |
| Functionality | 20 |
| Presentation | 15 |
| Design | 10 |
| **Total** | **100** |

The most important part is **AI steering (35 marks)**\.

They want to understand\:

- How you give instructions to AI.
- Whether you check the generated code.
- Whether you identify mistakes.
- Whether you can correct AI-generated mistakes.
- Whether you understand your own project.

## 7\. What will happen at the end?

You must submit four things\:

1. A live website link.
2. A public GitHub repository.
3. Your complete AI conversations saved as Markdown files in `ai-chats`\.
4. A 5-minute video explaining and demonstrating your project.

---

**My advice\:** Don't think of this as just creating a website. Think of it as creating a small, smart company-information search engine.

Our goal is to make a website where a CA, lawyer or business owner can type almost any version of a company name and quickly find the correct company.

That's what we are building\!

## Prompt:
12/31/2026, 3:43:59 PM

i want to deploy my project in vercel give me prompt on it

## Response:
12/31/2026, 3:44:01 PM · gpt-6-mini

Once your project is completed and tested in Antigravity, paste this prompt into it.

**standard: **

I want to deploy my FileSure Company Search project on Vercel.

Please prepare my existing project for production deployment.

Follow these steps:

1. Inspect the complete project structure and identify the framework and build configuration.

2. Check whether the project builds successfully using the production build command.

3. Fix any build errors, missing dependencies, import errors or configuration issues.

4. Verify that the CSV dataset containing all 600 companies is correctly included and accessible in the deployed application.

5. Check that all features work correctly:
   - Company name search.
   - Fuzzy search with spelling mistakes.
   - Previous company name search.
   - CIN/company number search.
   - State filter.
   - Company status filter.
   - No-results message.
   - Responsive mobile and desktop layouts.

6. Check that no local file paths or development-only settings will break after deployment.

7. Prepare the correct Vercel configuration if required. Do not add unnecessary configuration files.

8. Ensure the website works after refreshing the page and opening its public URL directly.

9. Check that there are no exposed API keys, secrets or sensitive information.

10. Provide clear step-by-step instructions for deploying this project to Vercel using my GitHub repository.

IMPORTANT:
- Do not redesign the existing website.
- Do not remove any existing functionality.
- Do not replace the actual company dataset with sample data.
- Do not claim deployment is successful unless it has actually been verified.
- Do not modify or delete files unnecessarily.

First inspect and prepare the project. Explain what changes are needed and wait for my approval before making significant changes.

### How you will deploy

1. **Push your project to GitHub**
   
   Create a public repository and upload your completed code.
2. **Open Vercel**
   
   [Visit Vercel](https://vercel.com/?utm_source=chatgpt.com)\.
3. **Import Git Repository**
   
   Sign in with GitHub and select your FileSure project.
4. **Configure deployment**
   
   For Vite, normally use\:
   
   - Framework: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
5. **Deploy**
   
   Click Deploy and wait for the build to finish.
6. **Test your live website**
   
   Open the public Vercel URL and test search, filters and mobile responsiveness.

(Final goal) You will have a public website link that the FileSure recruitment team can open without signing in.

**Important\:** Deploy only after testing your actual 600-company dataset.

## Prompt:
12/31/2026, 4:19:26 PM

i have completed creating the website..

## Response:
12/31/2026, 4:19:27 PM · gpt-6-mini

Great\! 🎉 Now we move to the final stages of your FileSure assignment.

Before submitting, we need to make sure everything works properly.

**Our remaining tasks\:**

1. Test all search features using the actual 600-company CSV.
2. Check spelling mistakes, old company names and CIN searches.
3. Test state and status filters.
4. Check mobile responsiveness.
5. Fix any bugs.
6. Push the complete project to GitHub.
7. Deploy it on Vercel.
8. Save AI chats and prepare your demonstration video.

### One question\:

Have you already pushed your completed project to **GitHub**, or is it still only in Antigravity on your computer?

## Prompt:
12/31/2026, 4:20:20 PM

yes i pushed into github and deployed in vercel .

## Response:
12/31/2026, 4:20:22 PM · gpt-6-mini

Excellent\! 🎉 Your website is now on GitHub and deployed on Vercel.

Now we need to focus on **quality checking and final submission**\. Don't submit immediately. FileSure will test your website with tricky search inputs.

### Final FileSure checklist

**Project testing progress** (/ completed)

### Now share your project links

Send me these two links\:

1. **Live Vercel website URL**
2. **GitHub repository URL**

I'll review the project against FileSure's requirements and help identify anything that should be corrected before submission.

## Prompt:
12/31/2026, 4:21:08 PM

GitHub repo: https://github.com/enderwold3-png/filesure-company-search
Live URL: https://filesure-company-search-psi-topaz.vercel.app

## Response:
12/31/2026, 4:21:10 PM · gpt-6-mini

> **Searched 2 websites**
>
> 
>
> Worked for a couple of seconds

I checked both links. Good progress\! Your **GitHub repository is public**, and your Vercel deployment has a published page.

## Your project

**Live website** (Deployment URL accessible)

## FileSure - Company Search
[Open your live website](https://filesure-company-search-psi-topaz.vercel.app/?utm_source=chatgpt.com)

---

**GitHub repository**

(Public repository)

[View source code on GitHub](https://github.com/enderwold3-png/filesure-company-search?utm_source=chatgpt.com)

## What I found in your GitHub repository

Your README describes several good features\:

(Documented in repository)

- Fuzzy searching using Fuse.js.
- Previous company name searching.
- CIN and registration number searching.
- Legal suffix normalization (Pvt Ltd and Private Limited).
- State and status filters.
- Similar company identification.
- Suggestions when no results are found.
- Responsive desktop and mobile layouts.
- A separate search engine and CSV loader.
- A search testing script.

Your project structure also separates components, hooks, services and utilities. This is a good architectural decision.

## My review

| Assessment area | Initial observation |
|--------|--------|
| Functionality | Good feature coverage documented |
| Architecture | Good separation of logic |
| Design | Needs visual and mobile inspection |
| AI steering | Need your actual AI chat history |
| Testing | Test results still need verification |

**Important\:** I could inspect your public repository and its README, but I haven't independently verified every interactive feature or run your test suite. The Vercel page is reachable, but its rendered interface wasn't available for a full visual inspection.

## Next: Give this prompt to Antigravity

Ask it to conduct a final audit of your actual project.

**standard: **

Perform a complete final audit of my FileSure Company Search project.

My live website:
https://filesure-company-search-psi-topaz.vercel.app

My GitHub repository:
https://github.com/enderwold3-png/filesure-company-search

Check the existing code and verify the following:

1. Whether all 600 actual CSV records are loaded correctly.
2. Exact company name search.
3. Fuzzy search with spelling mistakes.
4. Previous company name search.
5. CIN and registration number search.
6. State and company status filters.
7. Combined search and filters.
8. Similar company name handling.
9. Empty input and no-results handling.
10. Very long search inputs.
11. Mobile and desktop responsiveness.
12. Production build and console errors.
13. Whether the deployed Vercel version matches the latest GitHub code.

Run the available automated tests and production build.

Identify actual bugs instead of assuming everything works.

Give me a report with:
- Passed tests.
- Failed tests.
- Bugs found.
- Recommended fixes.
- Any missing assignment requirements.

Do not redesign or modify anything yet. First provide the audit report.

## One important submission requirement

Don't forget that FileSure explicitly requires\:

- Complete, unedited AI conversations exported as Markdown in `ai-chats`\.
- A 5-minute demonstration video with your camera and screen sharing.

These are mandatory for project review.

**Send me Antigravity's audit report next.** We'll use it to decide whether your project is ready for submission.

## Prompt:
12/31/2026, 4:47:04 PM

search is getting fail for few company ...i need to fix it

## Response:
12/31/2026, 4:47:06 PM · gpt-6-mini

> **Inspecting company search**
>
> I’m tracing the search code and tests to find why some companies fail. A likely issue is that multiple former names are stored together, preventing individual old-name matches; I’m also checking suspicious test expectations.
>
> **Searched 2 websites**
>
> 
>
> Worked for 6s

We need to fix this before submitting. The most important requirement in FileSure's assignment is that users should find the correct company even when they make spelling mistakes.

I inspected your GitHub search-engine code. One possible weakness is that previous company names are stored as multiple names but the search logic may not search each previous name independently. The fuzzy matching threshold may also reject some difficult spelling variations.

Let's ask Antigravity to investigate the actual problem rather than randomly changing the search settings.

## Step 1: Paste this prompt into Antigravity

**standard: **

I have identified a problem in my FileSure Company Search project.

The search is failing to find some companies even though those companies exist in the provided CSV dataset of 600 records.

I want you to perform a deep search-engine debugging and improvement task.

IMPORTANT: Do not simply increase the Fuse.js threshold. Identify the actual root causes.

TASK 1 - INVESTIGATE
- Inspect companySearch.js and csvLoader.js.
- Inspect the complete companies.csv dataset.
- Identify why certain existing companies are not appearing in search results.
- Check company name normalization.
- Check previous/old company name matching.
- Check multiple previous names stored in one CSV field.
- Check spelling mistakes, missing characters, extra characters and swapped letters.
- Check partial company names.
- Check legal suffix variations such as Pvt Ltd, Private Limited, Ltd and Limited.
- Check CIN and registration number searches.
- Check whether filters are incorrectly removing valid matches.

TASK 2 - IMPROVE SEARCH
Implement a reliable search strategy that:
- Prioritizes exact company name matches.
- Searches all previous company names independently.
- Handles common spelling mistakes.
- Supports partial name searches.
- Handles punctuation, extra spaces and case differences.
- Normalizes Indian company legal suffixes.
- Supports exact, partial and lowercase CIN searches.
- Ranks the most relevant company first.
- Avoids showing unrelated companies as strong matches.
- Continues supporting state and status filters.

TASK 3 - TEST THE COMPLETE DATASET
Do not test only a few manually selected examples.

Generate automated tests using the actual CSV:
- Test all 600 registered company names.
- Test every available previous company name.
- Test every CIN.
- Test variations of company names with common spelling mistakes.
- Test legal suffix variations.
- Test combined search and filters.
- Test similar company names and duplicate records.

For every failed test, identify the exact company record and the reason it failed.

TASK 4 - FIX AND VERIFY
- Fix the root causes in the existing code.
- Preserve the current website design.
- Do not change the actual CSV data.
- Do not remove existing features.
- Keep search logic separate from UI components.
- Make sure performance remains good.
- Run npm run test:search.
- Run npm run build.
- Add regression tests for every bug discovered.

TASK 5 - FINAL REPORT

Tell me:
1. What caused the search failures?
2. Which files were modified?
3. What improvements were implemented?
4. How many automated tests passed?
5. Which edge cases still need attention?

Do not claim 100% search accuracy unless the tests demonstrate it.

I want a reliable production-ready company search engine for the FileSure assignment.

## Step 2: After Antigravity finishes

Ask it to run\:

```bash
npm run test:search
npm run build
```

Then push the corrected code to GitHub. Vercel should deploy the latest changes automatically if GitHub integration is configured.

## Step 3: I need one thing from you

Can you give me **2 or 3 examples of companies that are failing to appear in search?**

For each example, tell me\:

- Actual company name in the CSV.
- What you typed in the search bar.
- What result you expected.

This will help us identify whether the problem is fuzzy matching, old-name handling, normalization or ranking.

**Our goal is not just to make search work for a few examples. It is to make all 600 company records reliably searchable.**

## Prompt:
12/31/2026, 4:48:02 PM

Everline Foods Pvt Ltd.

## Response:
12/31/2026, 4:48:03 PM · gpt-6-mini

> **Searching the web**
>
> 
>
> Worked for a couple of seconds

Let's debug **Everline Foods Pvt Ltd** first.

Paste this prompt into Antigravity\:

**standard: **

Debug the search issue for the company "Everline Foods Pvt Ltd" in my FileSure project.

1. Find the exact company record in the original companies.csv file.
2. Check its registered company name, CIN, state, status and previous names.
3. Verify whether the CSV loader correctly loads this record.
4. Test these search variations:
   - Everline Foods Pvt Ltd
   - Everline Foods Private Limited
   - Everline Foods
   - Everline
   - Everline Food
   - Everline Foods Limited
5. Identify exactly why any of these searches fail.
6. Inspect the normalization, Fuse.js configuration, matching fields and result filtering.
7. Fix the actual issue without changing the original dataset or breaking other company searches.
8. Add regression tests for this company.
9. Run the search tests and production build.

Do not guess the reason. Show me the actual company record and test results before and after the fix.

**One question\:** When you type `Everline Foods Pvt Ltd` in your website, what happens?

- No results found?
- Different company appears?
- Correct company appears, but not at the top?

## Prompt:
12/31/2026, 4:48:39 PM

it shows 180 results

## Response:
12/31/2026, 4:48:40 PM · gpt-6-mini

Oh\! Then the problem is different. If searching **Everline Foods Pvt Ltd** shows 180 results, your search engine is probably matching too broadly instead of prioritizing the exact company.

We need to fix **search relevance and ranking**, not just spelling correction.

### Paste this prompt into Antigravity

**standard: **

I found a serious search relevance issue in my FileSure Company Search project.

When I search for "Everline Foods Pvt Ltd", the website displays 180 results instead of prioritizing the exact matching company.

Please investigate and fix this issue.

REQUIREMENTS:

1. Inspect the existing Fuse.js search configuration and companySearch.js implementation.

2. Identify why an exact company name search returns 180 results.

3. Implement better search ranking:
   - Exact registered company name match must appear first.
   - Exact previous company name match should rank immediately after exact registered name matches.
   - Strong partial matches should rank next.
   - Fuzzy matches should appear after stronger matches.
   - Unrelated companies should not appear as relevant results.

4. Normalize company names:
   - Pvt Ltd = Private Limited
   - Ltd = Limited
   - Ignore unnecessary punctuation and extra spaces.
   - Handle uppercase and lowercase consistently.

5. Improve Fuse.js configuration:
   - Review threshold, distance, ignoreLocation and keys.
   - Prevent overly broad matching.
   - Avoid matching unrelated records just because they share common words.

6. Test the following searches:
   - Everline Foods Pvt Ltd
   - Everline Foods Private Limited
   - Everline Foods
   - Everline
   - Everline Food

7. Verify that the exact company appears first and that unrelated companies are not incorrectly ranked as strong matches.

8. Test other company searches to ensure this fix does not break existing functionality.

9. Preserve the existing UI and all filters.

10. Run automated search tests and npm run build.

Before changing the code, explain the root cause. After fixing it, show me the before-and-after results for all five searches.

Do not hardcode Everline Foods as a special case. The solution must work generally across all 600 companies.

### What we want

For the exact search\:

**Everline Foods Pvt Ltd**

(Expected first result)

**Everline Foods Pvt Ltd**

Exact company name match

---

Other genuinely relevant matches can appear below, ranked by relevance.

**Important\:** We don't necessarily need to limit every search to one result. We need the correct company at the top and irrelevant matches removed.

## Prompt:
12/31/2026, 4:49:57 PM

i will  paste this prompt with few ui updates

This is for the FileSure take-home: people rarely type a company's name the way it is registered, and the page must find the right one anyway. It is judged on first-time ease of use, design, phone and laptop layout, and empty, wrong or very long input.

Do this without asking for approval. Do not change company data.

1. FIX SEARCH FIRST
- Ignore Pvt, Private, Ltd, Limited and LLP when fuzzy scoring names and old names.
- Rank exact and near-exact matches first and remove unrelated ones.
- Misspellings, old names and company numbers must still work.
- Similar names must be easy to tell apart.
- "No results" must say what to try next.
- Add tests for these, run tests and build, then commit and push if they pass.

2. THEN IMPROVE THE DESIGN
- Clean white and navy, subtle blue accents, good typography and spacing.
- Large outlined search box, matching state and status filters.
- Each company in an outlined box with a soft shadow and blue hover.
- Clear without instructions, on phone and laptop.
- Run tests and build, check 375px and 1440px, then commit and push if they pass.

Never push if something fails. If your limit is running out, stop without pushing unfinished work. At the end, check the live link and tell me briefly what passed, failed or was not tested.

What I noticed while testing:
Searching "Everline Foods Pvt Ltd" shows 180 results. I expected Quillon Agro India Private Limited first, because this is its old name, with only close matches after it. Tell me the new result count after fixing.

## Response:
12/31/2026, 4:50:00 PM · gpt-6-mini

Your prompt is good. It covers both the search problem and the UI improvements. I would make **three important corrections** before you paste it into Antigravity.

1. Explicitly prioritize old-name exact matches. `Quillon Agro India Private Limited` must appear first for the old name `Everline Foods Pvt Ltd`\.
2. Tell Antigravity to distinguish exact matches from fuzzy matches instead of returning 180 loosely related results.
3. Require it to report the actual result count and explain why the other results were removed.

### Add this section under FIX SEARCH FIRST

**standard: **

IMPORTANT SEARCH TEST CASE:

When searching "Everline Foods Pvt Ltd", the current website returns 180 results.

According to the dataset, "Everline Foods Pvt Ltd" is the previous name of "Quillon Agro India Private Limited".

Expected behaviour:
- Quillon Agro India Private Limited must appear as the first result.
- It must be identified as an exact previous-name match.
- Other results must be ranked according to genuine relevance.
- Unrelated companies must not appear.
- Do not hardcode this company or create a special-case rule.
- The same previous-name matching logic must work for all 600 companies.

After fixing, report:
1. Total results before the fix.
2. Total results after the fix.
3. Whether Quillon Agro India Private Limited appears first.
4. How many exact, previous-name, partial and fuzzy matches are returned.
5. Whether all automated tests pass.

**One important technical point\:** Don't simply remove all legal suffixes from every search field without checking how the matching works. Normalize both the query and company names consistently, while preserving the original names for display.

My recommendation: Paste your original prompt together with this additional section. Let Antigravity complete the search correction first, then the UI updates, and only push if all checks pass.

This is especially important because FileSure is evaluating how well your application handles old company names, not just ordinary spelling mistakes.

## Prompt:
12/31/2026, 4:50:29 PM

now give me final corrected prompt

## Response:
12/31/2026, 4:50:32 PM · gpt-6-mini

Here is your **final corrected prompt**\. Copy and paste the entire prompt into Antigravity. It includes the search fix, old-name matching, UI improvements, testing and GitHub deployment requirements.

**standard: **

This is for my FileSure take-home assignment.

The goal is to build a professional company search page where people can find the correct Indian company even when they don't type its registered name exactly.

The project is evaluated on:
- Search accuracy and functionality.
- First-time ease of use.
- Professional design.
- Mobile and desktop responsiveness.
- Handling empty, incorrect and very long search inputs.

IMPORTANT INSTRUCTIONS:
- Work directly on my existing project.
- Do not ask me for approval between tasks.
- Do not change, remove or fabricate any company data.
- Do not hardcode special cases for individual companies.
- Preserve all existing working features.
- Inspect the actual code and CSV before making changes.
- Do not push unfinished or failing changes to GitHub.

## 1. FIX SEARCH FUNCTIONALITY FIRST

There is a serious search relevance problem.

Currently, searching for "Everline Foods Pvt Ltd" returns 180 results.

According to the dataset, "Everline Foods Pvt Ltd" is the previous name of "Quillon Agro India Private Limited".

EXPECTED BEHAVIOUR:
- Quillon Agro India Private Limited must appear as the first result.
- It must be identified as an exact previous-name match.
- Other results must be ranked according to genuine relevance.
- Unrelated companies must not appear as relevant matches.
- Do not hardcode this company. Implement a general solution that works for all 600 companies.

### Search improvements

1. Normalize company names before matching.
2. Ignore legal suffixes such as:
   - Pvt
   - Private
   - Ltd
   - Limited
   - LLP

3. Handle uppercase, lowercase, extra spaces and punctuation.
4. Search registered company names and every available previous company name.
5. Support spelling mistakes, missing characters, extra characters and swapped letters.
6. Support partial company name searches.
7. Support exact and partial CIN/company registration number searches.
8. Prioritize results using this ranking:

   - Exact registered company name match.
   - Exact previous company name match.
   - Very strong name match.
   - Strong partial match.
   - Fuzzy spelling match.

9. Avoid unrelated matches caused by common words.
10. Keep state and company status filters working correctly.
11. Allow users to combine search and filters.
12. Preserve the original company names in the displayed results.

Do not simply increase the Fuse.js threshold or reduce the result count artificially. Fix the actual matching and ranking logic.

## 2. TEST SEARCH ACCURACY

Use the actual CSV dataset.

Test:
- All 600 registered company names.
- Every available previous company name.
- All available CIN numbers.
- Common spelling mistakes.
- Partial company names.
- Legal suffix variations.
- Similar company names.
- Empty search inputs.
- Incorrect search inputs.
- Very long search inputs.
- Combined search and filters.

For the Everline test, try:

- Everline Foods Pvt Ltd
- Everline Foods Private Limited
- Everline Foods
- Everline
- Everline Food

For each test, check:
- Whether the correct company is found.
- Whether it appears in the correct ranking position.
- Whether unrelated companies are included.
- The total number of results.

Add automated regression tests for all identified bugs.

## 3. IMPROVE THE WEBSITE DESIGN

After fixing and testing the search functionality, improve the existing UI.

Design direction:

- Clean white background.
- Professional navy blue and subtle blue accents.
- Modern, readable typography.
- Consistent spacing and alignment.
- Large, clearly outlined search box.
- Search icon and clear-search option.
- Well-designed state and status filters.
- Each company displayed in a clean outlined result box.
- Subtle shadows and blue hover effects.
- Clear visual distinction between company names, CIN, state and status.
- Highlight why a company matched, especially when an old name matched.
- Professional empty state and no-results suggestions.
- Avoid unnecessary animations and decorative elements.

The interface should look like a premium financial-information platform suitable for Chartered Accountants, lawyers and business owners.

### Responsive design

Check the website at:
- 375px mobile width.
- 768px tablet width.
- 1440px desktop width.

Ensure there is no horizontal overflow, overlapping content or broken layout.

The search bar, filters and results must remain easy to use on mobile.

## 4. FINAL TESTING

After implementing all changes:

- Run the available automated tests.
- Run npm run test:search if the script exists.
- Run npm run build.
- Fix any errors.
- Check the browser console.
- Verify that all 600 original company records remain available.
- Verify that the deployed version will use the latest code.
- Check the actual Vercel live website after deployment.

Do not claim that a test passed unless it was actually executed.

## 5. GITHUB COMMIT AND PUSH

Only after all required tests and the production build pass:

- Review the changed files.
- Commit the completed changes with a clear commit message.
- Push the changes to my existing GitHub repository.
- Let Vercel deploy the latest commit.
- Verify the live website after deployment.

If any important test or build fails:
- Do not commit or push unfinished changes.
- Report the failure and explain what needs fixing.

If your execution limit is running out, stop safely without pushing unfinished work.

## 6. FINAL REPORT

At the end, provide a short report containing:

1. Root cause of the original 180-result problem.
2. Search improvements implemented.
3. Before-and-after result count for "Everline Foods Pvt Ltd".
4. Whether Quillon Agro India Private Limited appears first.
5. Number of automated tests passed and failed.
6. Production build status.
7. Mobile and desktop testing status.
8. Files modified.
9. GitHub commit and push status.
10. Vercel deployment and live-link verification status.

Clearly mention anything that was not tested.

FINAL PRIORITY:

Search accuracy comes first. Design improvements come second.

The final product must be reliable, professional, responsive and ready for FileSure's evaluation.

**My advice\:** Let Antigravity finish the entire task. When it gives you the final report, share it here. I'll help you check whether the search is genuinely fixed before you submit your assignment.

## Prompt:
12/31/2026, 10:44:54 PM

here is the final report&#x20;

### **Final Report**

1. **Root cause of the original 180-result problem**
   - `normalizeCompanyText("Everline Foods Pvt Ltd")` expanded it to `"everline foods private limited"`, and Fuse.js searched that full string against `name` and `normalizedName`, which also contain `"private limited"` for 506 of the 600 companies.
   - As a result, `"private limited"` (50% of the query) and common words like `"foods"` caused Fuse.js to return 179 unrelated `* Private Limited` / `* Foods` companies alongside the exact previous-name match.
2. **Search improvements implemented**
   - Added `stripLegalSuffixes()` in csvLoader.js to strip `Pvt`, `Private`, `Ltd`, `Limited`, and `LLP` into `coreName` and `coreOldNames` (while keeping original company names intact for display), and normalized case, extra whitespace, and punctuation.
   - Rebuilt companySearch.js so Fuse.js indexes only suffix-stripped `coreName` and `coreOldNames`, paired with 1-to-1 token alignment and Damerau-Levenshtein distance (supporting typos, missing/extra letters, and swapped letters) to reject unrelated common-word matches.
   - Enforced deterministic 5-tier ranking (after CIN exact/prefix/partial):     &#x20;
     1. Exact registered company name match (`9.5`–`11`)
     2. Exact previous company name match (`19.5`–`21`)
     3. Very strong name match (`30`–`38`)
     4. Strong partial match (`40`–`49`)
     5. Fuzzy spelling match (`50`–`59`)
   - Kept State/Status filters, combined search + filters, no-results suggestions, and empty/long-input handling working across all 600 companies with zero hardcoded company special cases.
3. **Before-and-after result count for `"Everline Foods Pvt Ltd"`**
   - **Before:** **180** results
   - **After:** **1** result (also **1** for `"Everline Foods Private Limited"`, `"Everline Foods"`, and `"Everline Food"`, and **27** genuine Everline companies for `"Everline"`).
4. **Whether `Quillon Agro India Private Limited` appears first**
   - **Yes** — it appears as the **#1 (and only) result** for `"Everline Foods Pvt Ltd"`, labeled with **`Exact previous name match`** and **`Previously known as: Everline Foods Pvt Ltd`**.
5. **Automated tests (`npm run test:search`)**
   - **12 / 12 passed, 0 failed** (covering all 600 registered names, all 90 previous names, all 600 CINs, the 5 Everline queries, legal suffix/punctuation/case variations, fuzzy typos/swaps/missing/extra letters, partial names, partial/lowercase CINs, empty/long/special-character inputs, and combined filters + conflict hints).
6. **Production build status (`npm run build`)**
   - **Passed** (`vite build` completed in `2.30s`, `dist/assets/index-CWShKaFH.js` `97.24 kB` gzip, `dist/assets/index-Dof0Owit.css` `6.22 kB` gzip, 0 errors).
7. **Mobile, tablet, and desktop testing status**
   - Verified locally on the built production bundle across **`1440×900` desktop**, **`768×1024` tablet**, and **`375×812` mobile**: clean white background, navy/blue accents, outlined `ResultCard` boxes on all viewports, match-reason badges, no horizontal overflow, no overlapping content, **0 console errors**, and **0 failed network requests**.
   - *(Note: on the final live Vercel pass, `Everline Foods Pvt Ltd`, `Bulepeak Chemcials`, `u26441rj1988plc100137`, `600 companies indexed`, and page reload were verified on desktop; the `375px`/`768px` responsive layout check was run on the identical local production build just prior to push.)*
8. **Files modified**
   - src/services/csvLoader.js
   - src/services/companySearch.js
   - scripts/test-search.mjs
   - src/App.jsx
   - src/index.css
   - src/components/SearchBar.jsx
   - src/components/ResultCard.jsx
   - src/components/ResultsList.jsx
   - .gitignore
9. **GitHub commit and push status**
   - Committed **`ca53e2b`** (`fix: improve search relevance, legal-suffix normalization, and outlined result cards`) and pushed `4087a1e..ca53e2b main -> main` to [https://github.com/enderwold3-png/filesure-company-search](https://github.com/enderwold3-png/filesure-company-search).
10. **Vercel deployment & live-link verification status**
    - Auto-deployed from GitHub to `https://filesure-company-search-mbrtrwnwy-enderwol3d.vercel.app` (`Ready`, `Production (Current)`) and aliased to [**https://filesure-company-search-psi-topaz.vercel.app**](https://filesure-company-search-psi-topaz.vercel.app).
    - Verified live on [**https://filesure-company-search-psi-topaz.vercel.app/**](https://filesure-company-search-psi-topaz.vercel.app/): `600 companies indexed`, `Everline Foods Pvt Ltd` returns **1 result** (`Quillon Agro India Private Limited` with `Exact previous name match`), `Bulepeak Chemcials` returns `Bluepeak Chemicals Private Limited` #1, `u26441rj1988plc100137` returns `Bluepeak Infra India Limited`, and page reload returns `HTTP 200` with **0 console errors** and **0 failed network requests**.

## Response:
12/31/2026, 10:44:57 PM · gpt-6

This is a very good final report\! Your Antigravity changes appear to have addressed the biggest weakness in your FileSure assignment: **search relevance, especially previous company name matching.**

Let's review the important results.

## 1\. Search improvement

**Everline Foods Pvt Ltd**

# 180

Before

# 1

After

---

(Correct match)

**Quillon Agro India Private Limited**

Exact previous name match

Previously known as: Everline Foods Pvt Ltd

This is exactly the kind of behaviour FileSure wants.

## 2\. Technical improvements

Your project now includes\:

- Legal suffix normalization.
- Fuzzy matching with Damerau-Levenshtein distance.
- Previous company name matching.
- Five-tier search ranking.
- CIN search.
- State and status filters.
- Automated regression testing.

The important architectural improvement is that search logic is separated from the UI.

## 3\. Testing results

# 12/12

**Search tests passed**

# 600

**Companies indexed**

# 0

**Build errors**

# 3

**Viewport sizes tested**

## 4\. Final project links

**Live website**

(Deployed)

[Open FileSure Company Search](https://filesure-company-search-psi-topaz.vercel.app/?utm_source=chatgpt.com)

---

**GitHub repository**

(Pushed)

[View source code](https://github.com/enderwold3-png/filesure-company-search?utm_source=chatgpt.com)

## 5\. What remains before submission?

There are three important things to finish\:

- [ ] Save your complete, unedited Antigravity and ChatGPT conversations as Markdown files inside `ai-chats` in GitHub.
- [ ] Record your 5-minute demonstration video with your camera and screen sharing.
- [ ] Open the live website one final time and manually test a few searches on your phone.

**One thing to remember\:** The report is generated by Antigravity, so its claims are not an independent assessment. The tests and deployment checks are encouraging, but we should still verify the final experience ourselves.

## My recommendation

Don't make unnecessary changes to the project now. Your search issue has been addressed according to the report, and further changes could introduce new bugs.

Focus on the AI chat exports and demonstration video.

**You are very close to completing the FileSure assignment.**

## Prompt:
12/31/2026, 10:47:02 PM

I want to improve the UI design of my overall project, so that it looks clean, modern and professional.

## Response:
12/31/2026, 10:47:05 PM · gpt-6

I agree. Since your search functionality is now working, let's focus on making FileSure look like a real financial-information SaaS product rather than a basic college project.

For FileSure, I recommend a **premium, minimal, professional dashboard aesthetic** - something suitable for Chartered Accountants, lawyers and business owners.

## 1\. Recommended design direction

[![How people use Bringo.co.uk: 3 insights from our analytics | Bringo posted on the topic | LinkedIn](https://images.openai.com/static-rsc-4/luP6H1yNSoyDXaYAC5avCohgAe66kLipg0nA1PM1by2N9uTILzlRG7C9h-CkB_8ADTy1eAgneFIwHwLirP74BM-7RJ33wlJNEgBAaZDJQ0oPYoykgVjacgtLJRhnNY9Cx4kPaWoUK3ciZz8kK2wSN2tj6X6lwOliuB9v6xZ2jKOoGJTpIqFrYz-AWRV4zM44?purpose=fullsize)](https://www.linkedin.com/posts/bringo-uk_%F0%9D%90%96%F0%9D%90%A1%F0%9D%90%9A%F0%9D%90%AD-%F0%9D%90%9A%F0%9D%90%AB%F0%9D%90%9E-%F0%9D%90%A9%F0%9D%90%9E%F0%9D%90%A8%F0%9D%90%A9%F0%9D%90%A5%F0%9D%90%9E-%F0%9D%90%AB%F0%9D%90%9E%F0%9D%90%9A%F0%9D%90%A5%F0%9D%90%A5%F0%9D%90%B2-activity-7390001257916178432-Z4M0)

[![Katalyst - Investor Dashboard Saas web app by Virgil Pana on Dribbble](https://images.openai.com/static-rsc-4/a6Czj53ahgazhdEAmyv06Wzvxj0uzuGH8wdn3NDB3ZVRWbUYvGvW783rCBiqcfI7GrniOGW4pchVMCmnCcEeOWcSsXa2vqWKyZ3mhV_9vCa11Wdn6IJgzIyIfmedW332ytBiRk4h6hGnKhnfnEijwlDTcsIdn-SyUeDUx45No948w_uXW57o095IbyT6oXVX?purpose=fullsize)](https://dribbble.com/shots/26049052-Katalyst-Investor-Dashboard-Saas-web app)

[![Sprouts.ai Reviews 2026: Details, Pricing, & Features | G2](https://images.openai.com/static-rsc-4/Jid0jJVJZ5kISOr9DbAK4LX7Mv-Bu0WrN3IlyEPXRMFW_a4oaM0LkWqs3j8PfAWRNPsiaxr7EEPxb9xkjFTDLsUORLf68EJ40jQlcAHX7tJfW_lcFO8wqY-eyvHm_aIs5EyVlym6Fh-Uo1HjBTV62hfzKy9lo80rOfsciWjDuTAAPKxoYURg8VTzW0cviOt?purpose=fullsize)](https://www.g2.com/products/sprouts-ai/reviews)

[![Bizprofile – Comprehensive Directory of Registered Businesses in the USA](https://images.openai.com/static-rsc-4/kgXuUP6s30FH6pUTbea-8op8p9_cdn7C7tfWR5RIpYFi05BzE3IWCe5uBROlXR3VtX0sFa5lFPIiWuoIpxyevgMaeZQrWA8DeTT_z5mzFsKcEbwCMLzHgoVN4Lo-BRaoJETNAWd-QjyAWKURuuS5i4OYOlH4k8wfmZPMosQygZrVMGvYVIlL6QFgmNlZO552?purpose=fullsize)](https://www.bizprofile.net/)

[![Constructable - Preconstruction](https://images.openai.com/static-rsc-4/1J4CbSS9zFRcyDbswwIYwxtgIoBvO0RMc6xpc24RfssJpcXEdq3wPBqIvhN36XXz1W8LKoJYJA6l1iBr3ryt9QwcB6wo4y5jYFWKo_LFeKFrsbp4E4RBTnbwCM4FHHijM0Z0I67M25ypyvMBr5NwJDSzklfiseE9l3cfA2j3xEJUmyaRU_PsTtW8-oVyudDd?purpose=fullsize)](https://constructable.ai/features/preconstruction)

[![Use your customer lists in search with Crunchbase Business – Crunchbase | Knowledge Center](https://images.openai.com/static-rsc-4/UUSafY83W4qKCzQPT38QpYBgn2ghhU4Ka-uDoc7tDXec3N_xFcDIqLw0Qi2izW6GAGhCkZtkliGDuClV1wHysMLSY6Nj97o-_FEwJeLKXr8g5lufLXGBnHaMSsbaCbP4E08mWUi_2nyqZIq1Gv_mqHzLMxqtHPoXeFfc6BmvMuRndXaJAEzersFoifOochkN?purpose=fullsize)](https://support.crunchbase.com/hc/en-us/articles/38969445842579-Use-your-customer-lists-in-search-with-Crunchbase-Business)

[![Premium Firmenbuchdaten & Unternehmensanalysen | firmenbuch.ai](https://images.openai.com/static-rsc-4/c98KVMTA9FPnvnF3UQLSkPyEi3Qt0epymYiY11jOoQQBcsk-zASCwMKp6tTI5ezlnMq16F6bxf7u1v51pO6N2aW392_5EIjycEwgJ-8AriDEuzSqjdG6wVSCPA0f042_joQCO3EgV1Z8qa3FGK5NIfA8nq13Ky7b2locfe9ZMUyUn8PiXNQ2sLpOWlf2VxVc?purpose=fullsize)](https://firmenbuch.ai/enterprise)

[![Introducing Plaid Bank Intelligence: Insights for customer engagement and fraud prevention | Plaid](https://images.openai.com/static-rsc-4/GzeT3RbN5-PxDKPia4SWKAPqSqg761rxulDcOcKpUwSo3k8hRHTwgRSqrUlVAG4DMLFVYJph9B41G8-Qx5254-gf18ON4wqesr4xfOOOXjLu3v8g8my6kM35Wz4QE3BQKlQdSJxe3At-PgPcNaGxfbeVdxFMy0wq1ln495wJ8WJ1uFu3Rd6tj_sv4kj1ksvy?purpose=fullsize)](https://plaid.com/blog/introducing-bank-intelligence/)

[![wer-zu-wem – B2B Datenplattform für DACH | Login & Zugang](https://images.openai.com/static-rsc-4/JpBimDQYfeW9bBwBRlrExWmRzb8lSI7r-mRvsCrPgK2kx2VeDb0B8dBs6cVeaGzsG61QSBU2kjT-uVmiTquInNvNBeyHJxjDNY3lb2aVH_lnqFs3TzoAiLqazH4KScwBR6MRaHoq6idIQTFXy19nll8M3Shc0nn90OK8gTud-bpoVdmVi4qeeZuSnNHPdzJ?purpose=fullsize)](https://zugang.wer-zu-wem.de/)

[![Browse thousands of Switch Tab images for design inspiration | Dribbble](https://images.openai.com/static-rsc-4/-jd-v2klYr3ZhTLk-2CdclPMC6yi3Shfo0plAELLKAkghM23r1XmproQuJxUV6SA3H4Q3Jq1reL3RyidtcYgD7ZuWDsLVsW-KqawwosTpgXKi1YK_o7vvOE0irhfEnTxIObfE0JnCg77Fs1ZOBe3HEld4mmr1vxZIB2Z4wnCJmY1i8oGausLVM5a_4kKHUrx?purpose=fullsize)](https://dribbble.com/search/switch-tab)

[![REine B2B Lead Intelligence Platform for Swiss Sales Academy | Built with Blink](https://images.openai.com/static-rsc-4/pi9K7b1boICr2Syio-E3KA6H-Ejh4dzBIC4_FvG41MkS0cKU2L90B6jlvzh8HHtaza0yBtS0EL07qXUtGFJ9qQ9ExYT95bPZhQtxvnjiWrfSGLThdGFwrOkYxLGSHYWqioPDvYRpOMT2k7h9rX90W8eIex0FxfP2w4fxs7VUOur_Bi7lOq5ye8TWQkmErt41?purpose=fullsize)](https://blink.new/p/reine-b2b-lead-intelligence-platform-f275nio4)

[![Media Monitoring & Media Intelligence Software | Nexis Newsdesk | LexisNexis International](https://images.openai.com/static-rsc-4/lDWNMCiuw_1E04bjL8W-aE8C4bcl9PetoWsmi0jjIjKH03eZUKJ2udxxYuL6q4ko4dkotxieaNyulEj5OrZrAHpXDfvp99JqY_9R3fB-I9rQHT54U7zwh7nn79SnTpymTFVBzIkIx4_XhU4aZDm318LjlcSqfsUjXXNM2nsKI4QdkFIu8ZV0z5hGVnh9JQJn?purpose=fullsize)](https://www.lexisnexis.com/en-int/products/nexis-newsdesk)

[![Annuaire d’entreprises — Subclic](https://images.openai.com/static-rsc-4/z2U0zoDy9p2G3wTa9r7vVMbIFaSvijvYuWJYkYs5137FFcTrfe-ZFK5s3KXpVS1Md4922g_WvAWtOSzsI2v_7h43ZWaSxCjOvaoMVLdeRRM7E7ColyO2vMhRpmfWKvsPTYMi6YMB80G_0VToUcjhUKB2JZDzE1cVEJkM0hpW2CqdLkhZT8-TdbvLjGGefmLE?purpose=fullsize)](https://www.subclic.com/annuaire-d-entreprises)

[![Find New Clients And Grow Your Business | Agency Access](https://images.openai.com/static-rsc-4/GDtAvymXo-tIqq8XT4rrjAXG-1DKnHDo9_TwFKZoWAi0upkga-Xa_WCTJi6E7PSwmJ_McZQzAuGRJ1L9kU7nriyZOymxqzao2_rWaig1v4kFDJAE1pHayx9ktqkEVz4p8mKajDaNlgzerhbqvfsoM74Z3LEms4ByAK4p3Mp0e2jzeDTEMAmORTG_N9EV7R9r?purpose=fullsize)](https://www.agencyaccess.com/)

[![Wirtschafts-Compass Organisations- und Personensuche](https://images.openai.com/static-rsc-4/E58Gzjj--IJAFA6mEyQ3KgGp_8jZhddPL4nCay8Vn3KRlpsgqLwGgqXbYcogTegRkSrEk-hoV0Fn0VEY7Wk7PPRG37BSo5hwyRIawFL8vG6wGPIj4XgfXOe8nQp5hgC91BP9b283m1GmYj60ecsgprX_WguQJLbuZjsI211MmQLiJZJsMVQeGl9dC_9b92va?purpose=fullsize)](https://wirtschaftscompass.at/de/suche-nach-organisationen-und-personen)

[![vCa.bio - Create Digital Business Cards, Bio Pages in Minutes](https://images.openai.com/static-rsc-4/QUaLLCJ8dZ0cWuXgre6h3ghVM0L0XjmFiLqEi11_sfOSnrFkugrCOjeE1TGs44eNCG8SAp7wWw-PN7oHp_iAg5i59hzrfl7PValm032nhW2jHH3RZX4M7l7NGmPpS8WS2EjtEjLy6Za5GQhw5olvpM0Q7wnaRGMKQ7kRDGGXYoJ7Nh8YEhYCGfaxo_y_mgJs?purpose=fullsize)](https://vca.bio/)

[![Syrto, la nuova Financial Intelligence](https://images.openai.com/static-rsc-4/LIJXur6F5t0W2mifled8_9J9VV1QQaA-IIcb9MW_KY-_T8OqAeYn3mU7RNDdRD5s3vxmCJkHg186l6aN89qQB02CWC9KDHh0ClDZ6jwm3VHqgl6uyjMalh417cHNmLmZBwG303kKGoDcNq6emdAVDGnBrfOCySNKaHn7tRXlShDCxRmutYeJuKEcFxGcitUS?purpose=fullsize)](https://www.syrto.ai/it)

**Design style: Modern Corporate Intelligence**

- White and soft-grey backgrounds.
- Deep navy typography.
- Subtle blue accent colour.
- Clean typography and generous spacing.
- Thin borders instead of heavy shadows.
- Small, meaningful icons.
- Smooth but subtle interactions.

## 2\. UI improvements I recommend

| Section | Recommended improvement |
|--------|--------|
| Header | Minimal logo, navigation and clean alignment |
| Hero section | Strong heading and prominent search bar |
| Search bar | Large, rounded, outlined input |
| Filters | Compact state and status dropdowns |
| Results | Clean company cards with consistent spacing |
| Match indicator | Small badges for exact, old-name and fuzzy matches |
| Company details | Clear CIN, state and status presentation |
| Empty state | Helpful illustration and search suggestions |
| Footer | Minimal FileSure branding |

## 3\. Visual direction for the website

## FileSure

Company Search About

---

(INDIA COMPANY DATABASE)

# Find the right company.

# Know the facts.

Search Indian companies by name, CIN or previous name.

Search company name, CIN or old name...

**Search Companies**

State

All States

Status

All Statuses

**Search results** 600 companies indexed

**Quillon Agro India Private Limited** (Active)

(Previous name match)

Previously known as Everline Foods Pvt Ltd

---

CIN Company registration number

State As listed in dataset

Illustrative design concept - not your actual live website.

## 4\. Prompt for Antigravity

I recommend asking Antigravity to redesign the entire existing application without touching the working search engine.

**standard: **

I want to completely improve the overall UI design of my existing FileSure Company Search application.

The search functionality has already been improved and tested. Now focus on creating a premium, clean, modern and professional user interface.

PROJECT:
FileSure - Indian Company Search Platform.

DESIGN VISION:
Create a premium financial-information SaaS platform suitable for Chartered Accountants, lawyers, investors and business owners.

The design should feel trustworthy, elegant, minimal and professional.

1. OVERALL DESIGN SYSTEM
- Use a clean white background.
- Use deep navy blue for headings and primary elements.
- Use subtle blue accents for interactive elements.
- Use light grey backgrounds for secondary sections.
- Use modern typography with clear visual hierarchy.
- Maintain consistent spacing, alignment and border radius.
- Prefer thin borders and subtle shadows.
- Avoid excessive gradients, bright colours and unnecessary animations.

2. HEADER AND NAVIGATION
- Create a polished FileSure brand identity.
- Design a clean, minimal header.
- Keep navigation simple and well aligned.
- Ensure the header works properly on mobile.

3. HERO AND SEARCH SECTION
- Create a visually impressive hero section.
- Add a clear headline explaining the purpose of FileSure.
- Include a short supporting description.
- Make the company search bar the main visual focus.
- Use a large outlined search input with a search icon.
- Include a clear-search action.
- Add subtle focus and hover effects.

4. FILTER SECTION
- Redesign state and company status filters.
- Keep filters compact and aligned with the search interface.
- Make selected filters visually clear.
- Ensure filters work properly on mobile.

5. SEARCH RESULTS
- Redesign all company result cards.
- Use clean outlined cards with subtle shadows.
- Display company name prominently.
- Show CIN, state and status in a structured layout.
- Use professional status badges.
- Clearly distinguish exact matches, previous-name matches, partial matches and fuzzy matches.
- Highlight previous company names when relevant.
- Make similar company names easy to distinguish.
- Use consistent spacing across all result cards.

6. EMPTY AND NO-RESULT STATES
- Create an elegant initial empty state.
- Add a helpful no-results design.
- Explain what users can try next.
- Keep error messages friendly and professional.

7. RESPONSIVE DESIGN
Test and optimize:
- Mobile: 375px.
- Tablet: 768px.
- Desktop: 1440px.

Ensure no horizontal scrolling, overlapping elements, broken cards or cramped filters.

8. MICRO-INTERACTIONS
- Smooth and subtle hover effects.
- Clear input focus states.
- Subtle transitions.
- Professional loading indicators if needed.
- Accessible contrast and readable text.

9. CODE QUALITY
- Reuse existing React components where appropriate.
- Maintain clean component structure.
- Use the existing Tailwind CSS setup.
- Avoid unnecessary dependencies.
- Do not duplicate styles.
- Keep the design consistent throughout the application.

10. STRICT FUNCTIONALITY REQUIREMENTS
Do not modify:
- CSV company data.
- CSV loading logic.
- companySearch.js.
- Search ranking algorithms.
- Fuzzy matching configuration.
- Existing search functionality.
- State and status filtering logic.

Do not remove any existing feature.

11. FINAL VERIFICATION
After redesign:
- Run npm run test:search.
- Run npm run build.
- Check all existing search features.
- Verify all 600 companies remain searchable.
- Check mobile, tablet and desktop layouts.
- Fix any UI or functionality regressions.

Show me a summary of the design changes and test results.

Only commit and push to GitHub after all tests and the production build pass.

IMPORTANT: Do not just make the search bar attractive. Redesign the entire application as one consistent, premium product experience.

## 5\. My final design advice

Don't overload the page with too many dashboard statistics, charts or unnecessary sections. This is a **company search product**, not an analytics dashboard.

The search bar and company results should remain the main focus.

Once Antigravity completes the redesign, share a screenshot of your new website. I can review the visual hierarchy, spacing, colours and overall professional appearance before you submit it.

## Prompt:
12/31/2026, 10:49:23 PM

also add this I have limited usage and credits, so do as much as possible in this one reply:

## Response:
12/31/2026, 10:49:24 PM · gpt-6

Add this as the **first instruction** in your existing Antigravity prompt, so it prioritizes completing the entire redesign in one execution.

**standard: **

IMPORTANT - LIMITED AI USAGE AND CREDITS:

I have limited AI usage and credits. Therefore, complete as much of this task as possible in this single execution.

- Carefully inspect the entire existing project before making changes.
- Plan the complete redesign before editing files.
- Avoid unnecessary back-and-forth questions or approval requests.
- Do not stop after making only a few UI changes.
- Complete the entire application redesign in one continuous workflow.
- Update all relevant pages, sections and reusable components consistently.
- Prioritize high-impact visual improvements.
- Avoid unnecessary explanations and repeated analysis.
- Do not waste credits on multiple alternative designs.
- Reuse existing components and dependencies wherever possible.
- Do not rewrite working search functionality.
- Run all required tests and the production build at the end.
- Fix any errors introduced by your changes.
- Commit and push only if all required tests and builds pass.
- If a genuine blocker prevents completion, clearly report it rather than claiming success.

My priority is to receive one complete, polished, production-ready redesign rather than several incomplete iterations.

Paste this **above the complete UI redesign prompt** I gave you earlier.

---

If you want, I can:

- Create full UI redesign prompt for Antigravity
- Suggest CSS and layout improvements for modern UI
- Advise detailed UI component redesign plan



---
Powered by [ChatGPT Exporter](https://www.chatgptexporter.com)
