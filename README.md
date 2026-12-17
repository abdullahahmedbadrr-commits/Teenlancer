# Teenlancers: Web Platform (HTML Prototype)

A professional, RTL Arabic front end for **Teenlancers**, the freelance community for 3C Coding School graduates.
Open `index.html` in any browser. Everything works offline: the font and icons are bundled.

## Pages

| File | Who | What |
|---|---|---|
| `index.html` | Public | Landing page: hero, categories, how it works, course and consultations, safety, pricing, FAQ |
| `login.html` | All | One login page with 3 roles (Teenager / Client / Platform team), email or phone OTP, MFA for staff. Use `?role=client` or `?role=admin` to open a role directly |
| `register.html` | Teen / Client | Onboarding wizard. Teen: account, OTP, guardian, 3C link, skills, goals. Client: account, company, verification |
| `guardian-consent.html` | Parent | OTP, terms, electronic consent, saved consent record |
| `marketplace.html` | Public | Browse gigs with filters for the 5 categories |
| `gig.html` | Public | Gig details with Basic / Standard / Premium packages |
| `profile.html` | Public | Teen public profile with portfolio and 3C badge (sensitive data hidden) |
| `teen-dashboard.html` | Teen | Earnings, escrow, offers banner, profile completion, contracts, schedule |
| `jobs.html` | Teen | Open job posts and the proposal form with milestones |
| `create-gig.html` | Teen | My gigs (moderation status) and a wizard to create a gig |
| `contract.html` | Teen / Client | Milestones, escrow breakdown, deliver / accept / revise, dispute, review |
| `messages.html` | Teen / Client | In-platform chat. The filter blocks phone numbers, emails and outside links (try it) |
| `course.html` | Teen | Live course sessions, booking, live room preview, recordings |
| `consultations.html` | Teen | Pick a topic, consultant, date and time slot, then pay; my bookings and notes |
| `client-dashboard.html` | Client | Jobs, incoming proposals, actions needed |
| `post-job.html` | Client | Job post form |
| `community.html` | All | Community feed: posts with images, code and polls, likes, comments, topics, challenges, leaderboard |
| `courses.html` | Teen | Course catalog with search, level and category filters |
| `course-detail.html` | Teen | Course page: promo video (autoplays), curriculum, materials, instructor, reviews, enroll |
| `learn.html` | Teen | Lesson player: video with custom controls, quizzes, reading materials, Q&A, notes, progress |
| `my-courses.html` | Teen | In-progress, completed and saved courses, plus certificates |
| `wallet.html` | Teen | Balance, escrow, payouts to the guardian, transactions |
| `notifications.html` | All | Notification center with filters |
| `settings.html` | All | Account, public profile, security, notifications, payments, privacy, guardian, preferences |
| `market.html` | Teen / Client | In-app marketplace |
| `blog.html`, `blog-post.html` | Public | Blog list and article |
| `admin.html` | Staff | Overview, users, moderation, contracts, payments ledger, disputes, course, consultations, offer rules, reports, audit log, settings |

Shared pages show the client view with `?as=client`, for example `contract.html?as=client`.

## Highlights

- **Teenlancers AI**: assistant panel in every dashboard (sparkle button, or Ctrl/Cmd+K) plus "Write with AI" in service, proposal and request forms. Demo answers are templates.
- **Arabic / English**: globe button next to notifications; full English translation (`assets/js/i18n-en.js`) with LTR layout.
- **Light / dark theme**: moon/sun button; follows the device by default.
- **Smooth navigation**: pages swap in place with view transitions; sliding sidebar indicator.
- **Blog**: `blog.html`, `blog-post.html`.

## Font

Expo Arabic is bundled in `assets/fonts/` (woff2, converted from your `fonts` repo), with Readex Pro as the fallback.

## Structure

```
assets/css/style.css       Design system (colors, components, app shell, responsive)
assets/js/app.js           Sidebar and topbar per role, tabs, wizard, OTP, modals, chat filter
assets/img/                Logo (dark, light, mark)
assets/vendor/phosphor/    Phosphor icons (regular / fill / bold)
assets/fonts/              Fonts
```

## Notes

- This is a front-end prototype. Forms don't send data anywhere; login sends you to the dashboard for the selected role.
- Numbers, names and reviews are sample data for the design.
- The 10% commission and the course and consultation prices are examples. You can change them from the admin settings.
- The structure is ready to move to Next.js and Tailwind, as proposed in the technical document.
