# FoundIt — Everyday Belongings Recovery

**Student Name:** Moeez Ur Rehman
**Roll No:** L1F24BSCS0990
**Course:** Web Technologies (BSCS Semester 5 — Project 1)
**Theme:** Smart Recovery System Platform

## Teacher Approval Record
- **Starting Route:** Route B (Custom Editorial Design)
- **Approval Status:** Approved prior to initial repository commit (`14/10/2026`).

---

## Project Structure & Assignment Mapping

## 📂 Assignment 1 — Pages 1 to 3 (Click to View Code)

1. **Page 1: Home**
   - HTML: [index.html](index.html)
   - CSS: [home.css](home.css) | Shared: [global.css](global.css)
   - *Features:* Hero overview, 3-step guide, recovery checklist, floated photo, and embedded video/audio.

2. **Page 2: Register**
   - HTML: [register.html](register.html)
   - CSS: [register.css](register.css)
   - *Features:* Owner registration form with all required HTML5 inputs and CSS validation states.

3. **Page 3: Login**
   - HTML: [login.html](login.html)
   - CSS: [auth.css](auth.css)
   - *Features:* Centered editorial header and owner sign-in form.

---

## 📂 Assignment 2 — Pages 4 to 6 (Click to View Code)

4. **Page 4: Owner Dashboard**
   - HTML: [dashboard.html](dashboard.html)
   - CSS: [dashboard.css](dashboard.css)
   - *Features:* Flexbox summary statistics cards, belongings data table, and finder alerts.

5. **Page 5: Add Item**
   - HTML: [add-item.html](add-item.html)
   - CSS: [add-item.css](add-item.css)
   - *Features:* Responsive CSS Grid (`auto-fit`) showcasing three QR tag product cards (`<figure>` / `<figcaption>`) and registration form.

6. **Page 6: Public Item Recovery**
   - HTML: [recover.html](recover.html)
   - CSS: [recover.css](recover.css)
   - *Features:* Two-column CSS Grid + Flexbox layout for reporting found items.
---

## AI Usage Log

| Tool Used | What Was Asked | What Was Changed / Learned |
| :--- | :--- | :--- |
| Gemini | Brainstorming FoundIt retro-editorial color palette (`#263D42`, `#78866D`, `#F0E9D9`, `#C87950`) and typography pairing. | Applied CSS custom properties (`:root`) in `global.css` across all six pages. |
| Gemini | Debugging relative image paths and responsive CSS Grid / Flexbox breakpoints (`900px` and `600px`). | Fixed image filenames (`tag1.jpg`, `tag2.jpg`, `tag3.jpg`) and added tablet/mobile media queries to every stylesheet. |
| Gemini | Guidance on DOM form validation structure for `recover.js` and `login.js`. | Implemented `input` and `submit` event listeners to validate fields and display live feedback messages. |


## Assignment 3 — React Admin Dashboard

**Framework:** React + Vite (the previous assignment pages remain HTML/CSS).

- Entry: [admin-dashboard.html](admin-dashboard.html) and [src/main.jsx](src/main.jsx)
- Components: [App](src/App.jsx), [DashboardCharts](src/DashboardCharts.jsx), [UserTable](src/UserTable.jsx), [EditUser](src/EditUser.jsx)
- CSS: [admin-dashboard.css](admin-dashboard.css), shared dashboard and global CSS.
- Shared browser data: [data.js](data.js)

### Assignment requirements

1. Eight sample accounts, summary statistics and a responsive directory with card and table views.
2. Newly registered accounts appear alongside dummy accounts. User data lives in localStorage and is shared with the existing login and registration forms.
3. A monthly registration bar chart and an account access donut chart are rendered from React state using CSS.
4. The admin can update account names, email addresses, phone numbers, locations, roles (Admin/Owner), and access (Active/Blocked). Search and role/access filters work with React controlled inputs. The admin cannot demote or block their own account.

### Admin navigation

After admin login, User Management opens the directory. Select View Profile for details and items, or Edit User to change the contact information and permissions. The directory uses [UserCard](src/UserCard.jsx) with four columns on wide screens. New users have initials until a portrait is available. Their phone and city can be supplied by the admin. The original report location describes the item, not the owner.

Dashboard combines summary cards, charts and user management. Analytics shows the graphs separately. Registered Items lists saved items across accounts. Recovery Reports filters these to Lost, Found or Scan Reported. It does not process live finder messages.

The eight sample portraits come from [Random User](https://randomuser.me/photos) and are stored in src/avatar-1.jpg through src/avatar-8.jpg. The profiles are fictional.

### React concepts used

- JSX and reusable functional components.
- Props to share user data and callbacks.
- useState for user data, filters, edit form fields and feedback.
- useEffect for cross-tab storage synchronization and opening the edit dialog.
- Conditional rendering for access restrictions and empty results.
- Array map(), filter() and reduce() to generate rows, filter users and calculate statistics.

### Run the project

Open the project folder in VS Code, then run these commands in the terminal (Node.js 20.19+ or 22.12+ is needed for Vite 7):

```sh
npm install
npm run dev
```

In Windows PowerShell, use `npm.cmd install` and `npm.cmd run dev` if PowerShell blocks npm.ps1.

Open the local URL shown in the terminal, then select Login.

- Admin: admin@foundit.test / foundit123
- Owner: ali@foundit.test / foundit123
- Blocked account: hamza@foundit.test / foundit123

Try editing an owner, blocking their account, signing out and attempting to sign in as that blocked owner. Register a fictional user through Register and check that the new account appears after signing back in as admin.

To create a production bundle: npm run build. To preview it locally: npm run preview.

**Classroom prototype only:** localStorage and client-side role checks are not production authentication or authorization. Use fictional account information and dummy passwords only. A production system requires server-side authentication, an actual database and real authorization.

The original repository references safety-video.mp4 and reminder.mp3, which were not provided in the repository. They are not part of this assignment and were not reconstructed.

AI assistance: ChatGPT helped convert the interactive admin dashboard to React components and adapt the existing forms to shared browser storage. It also assisted with the card directory, sidebar, profile editor and build checks.
