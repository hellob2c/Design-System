# JobTrack AI — Full-Stack Build Prompt

## Product brief

Build a production-quality, responsive SaaS web application named **JobTrack AI**: an AI-powered job-search, application-management, and career-growth platform for job seekers.

**Tagline:** *From job search to offer letter — your AI career co-pilot.*

The product must enable candidates to discover opportunities, evaluate job fit, tailor resumes and outreach, apply with less repetitive work, track every application, follow up on time, prepare for interviews, compare offers, grow relevant skills, and share a professional portfolio.

This must be a genuine, polished web application — not a static dashboard or a design-only demo.

## Target users

* Freshers and students
* Experienced professionals
* Career switchers
* Freelancers and contract professionals
* Candidates applying to IT companies, startups, schools, colleges, universities, and corporate roles

## Required technology stack

* **Next.js 15+** with App Router
* **React 19** and **TypeScript**
* **MySQL 8**
* **Prisma ORM** for MySQL schema, migrations, seeding, and database access
* **Auth.js / NextAuth** for credentials and Google authentication
* **Tailwind CSS** and **shadcn/ui** for the design system
* **React Hook Form** and **Zod** for forms and validation
* **TanStack Query** for server-state caching and mutation handling
* **Zustand** for lightweight UI/client state
* **Recharts** for dashboards and analytics
* **Framer Motion** for subtle, premium motion
* **OpenAI API** for job analysis, writing assistance, interview coaching, and career guidance
* **Cloudinary or UploadThing** for resume, attachment, and profile-image storage
* **Resend** for product email notifications
* Google Calendar integration for interview events and reminders
* Gmail compose links for the initial release; design service boundaries so Gmail API draft creation can be added later
* Docker Compose for local MySQL development
* Vercel-ready deployment configuration

## Design direction

Create a clean, premium, modern product inspired by the clarity of Notion, the workflow of Trello, and the professional quality of LinkedIn.

* Responsive desktop-first layout, fully usable on tablet and mobile
* Light and dark themes
* Deep navy/slate foundations with white or near-white cards
* Accent colors: electric blue, violet, and teal gradients
* 12–16px rounded corners, soft borders, restrained shadows, clear typography
* Compact but readable data tables
* Outstanding empty states, loading states, confirmations, and error states
* Accessible keyboard navigation and semantic HTML
* Do not overcrowd screens; use progressive disclosure and clear hierarchy

## Main navigation

1. Overview
2. Job Discovery
3. My Applications
4. AI Career Studio
5. Resume Vault
6. Cover Letters \& Messages
7. Interview Coach
8. Networking CRM
9. Salary \& Offer Lab
10. Learning Roadmap
11. Portfolio Builder
12. Analytics
13. Settings

## Authentication, access, and privacy

* Email/password and Google sign-in
* Password reset flow
* Secure route protection
* Each candidate must only access their own records, documents, messages, contacts, interview data, and offers
* Never expose API keys on the client
* File access must use authenticated, user-scoped storage paths
* Offer account export and delete-account features
* State clearly that the product does not submit applications automatically without the candidate’s explicit review and consent
* Include privacy controls for public portfolio, share cards, community participation, and data visibility

## Candidate onboarding

Build a thoughtful multi-step onboarding process that collects:

* Name, email, profile photo
* Current job title and years of experience
* Target roles
* Target industries
* Preferred cities, remote preference, relocation openness
* Employment preference: full-time, contract, freelance, internship
* Salary target: monthly in-hand, monthly gross, and annual CTC
* Notice period and availability date
* Skills, technologies, tools, and proficiency
* Education and certifications
* Work authorization
* Preferred language
* LinkedIn, GitHub, portfolio, Behance, Dribbble, and personal-site URLs
* Resume upload (PDF/DOCX)
* Career goals and target timeline
* Weekly application goal
* Interview availability

After onboarding, analyze the resume and show a profile-completeness score, target-role recommendations, initial skill gaps, and recommended first actions.

## A. Overview dashboard

Build a personalized dashboard. Example greeting: **“Good morning, Mukesh.”**

Show:

* AI daily action plan
* Recommended jobs today
* Applications waiting for follow-up
* Interviews and deadlines
* Application-pipeline summary
* Weekly activity chart
* Application, response, interview, and offer conversion rates
* Resume health / ATS score
* Profile-completeness score
* Job-search streak and weekly goal progress
* Quick actions: Add Job, Upload Resume, Generate Message, Practice Interview, Add Contact

Include useful AI insight cards, for example:

* “You have 4 applications due for follow-up.”
* “Your React-focused resume is a stronger match for 8 saved jobs.”
* “Two job listings you saved are closing soon.”
* “Your interview conversion has increased this month.”

## B. Job Discovery and job-fit analysis

Build a job-discovery workspace that can support connected sources later, while fully supporting manual jobs in the first release.

Features:

* Search by title, skill, company, city, work mode, salary, and experience
* Filters for job type, work mode, industry, company size, education/IT/startup/corporate sector, posted date, easy apply, and verified employer
* Add a job through URL, pasted job description, manual form, CSV/Excel import, or browser-extension-ready import API
* Job cards with company logo, title, location, salary, experience, match score, matched/missing skills, posted date, and actions
* Actions: Save, Apply, Hide, Share, Add to tracker, Analyze fit
* Saved-job collections and tags
* Duplicate job detection by URL, company, title, and description similarity
* Job expiry / application-deadline reminders

### Job Fit Analysis

For every job, create an AI panel showing:

* Overall match score out of 100
* Matching skills
* Missing or weak skills
* Experience alignment
* Salary alignment
* Resume version most suited to the job
* ATS keywords to add
* Tailored professional summary
* Suggested application priority: Apply Now / Improve First / Skip
* Interview-readiness score
* AI explanation written in friendly, practical language

## C. Application Tracker

Create a high-quality Kanban board, table view, list view, and calendar view.

Statuses:

* Wishlist
* Saved
* Preparing
* Applied
* Recruiter Replied
* Interview Scheduled
* Interview Completed
* Assignment / Test
* Offer Received
* Accepted
* Rejected
* Withdrawn
* Closed

Each application needs:

* Job title, company, company website, and job URL
* Job description
* Sector and location
* Work mode and employment type
* Salary range and candidate expectation
* Recruiter/HR name, email, phone, and LinkedIn profile
* Resume and cover-letter versions used
* Date saved, date applied, and deadline
* Follow-up date and follow-up history
* Interview events
* Notes and attachments
* Tags, priority, confidence score, and job-match score
* Full status-history timeline

Required workflow features:

* Drag-and-drop Kanban status changes
* Bulk selection and bulk status updates
* Inline editing in table view
* Smart filters and saved filter views
* Application timeline
* Archive and restore applications
* Color-coded urgency / follow-up labels
* Excel and PDF export
* Excel import template and import wizard
* Follow-up workflow: generate message, open Gmail draft, mark as sent, schedule next follow-up

## D. AI Career Studio

Create a central AI workspace where users select a resume and paste/select a job description.

Let users choose a tone: formal, concise, confident, friendly, executive, or startup.

Generate editable content for:

* Tailored resume summary
* ATS keyword suggestions
* Achievement-driven resume bullets
* Cover letter
* HR inquiry email
* Job application email
* LinkedIn direct message
* WhatsApp outreach message
* Referral request
* Follow-up message
* Recruiter reply
* Interview thank-you email
* Assignment submission email
* Salary negotiation email
* Offer acceptance / decline email
* Resignation email

Required controls:

* Rich-text editor
* Copy, save, download, duplicate, and delete
* Save as template
* Create Gmail compose draft
* Add message to application timeline
* Version history
* Role-specific template recommendations
* Side-by-side comparison: original resume vs tailored version

## E. Resume Vault and ATS Analyzer

Build a professional resume-management system.

Features:

* Upload PDF/DOCX files
* Store multiple resume versions
* Label resumes by purpose, for example Frontend Developer, UI/UX, Project Manager, Digital Learning, General
* File preview, download, edit metadata, duplicate, archive, and delete
* Resume cards showing last updated date, ATS score, suitable roles, and usage count
* Resume builder with professional templates and live preview
* PDF export
* Re-orderable sections
* AI-generated project descriptions and impact-focused bullets
* Skills with proficiency levels
* Portfolio, certification, and achievement sections

### ATS Analyzer output

* ATS score out of 100
* Formatting and readability review
* Missing keywords per target job
* Weak or repetitive bullet points
* Grammar and clarity feedback
* Suggestions for quantified accomplishments
* Target-role fit
* LinkedIn alignment score
* Before/after improvement summary

## F. Interview Coach

Create an end-to-end interview-preparation module.

Features:

* Choose an application or paste a job description
* Generate probable HR, technical, leadership, behavioral, role-specific, and salary questions
* Generate answer suggestions grounded in the candidate’s resume
* “Tell me about yourself” answer generator
* STAR answer builder
* Mock interview mode: AI asks one question at a time, candidate types or records answer, then gets feedback
* Score answers for clarity, relevance, confidence, structure, and technical depth
* Produce improved answer and concise answer version
* Interview checklists
* Company-research notes
* Interview notes and scorecards
* Post-interview thank-you and follow-up generator

## G. Networking CRM

Create a relationship-management module for job search.

Contact types: recruiter, HR, hiring manager, alumni, colleague, referral source, mentor.

Store:

* Name, company, designation
* Email, phone, LinkedIn URL
* Relationship category
* Jobs connected to contact
* Last-contacted date and next follow-up date
* Notes, tags, and conversation history

Networking funnel:

* Identified
* Contacted
* Replied
* Meeting Scheduled
* Referral Requested
* Referral Received
* Closed

Include templates for cold outreach, referral request, reconnecting, thank-you, recruiter follow-up, and interview follow-up.

## H. Salary and Offer Lab

Create a salary and offer decision workspace.

Features:

* Input current salary, expected salary, CTC, gross monthly salary, fixed pay, variable pay, PF, tax, deductions, bonus, ESOPs, and joining bonus
* Calculate estimated monthly in-hand salary
* Compare multiple offers side by side
* Compare fixed/variable pay, benefits, leave policy, insurance, growth, role fit, work mode, commute, joining date, and total value
* AI “Should I accept this offer?” evaluator with transparent reasoning
* Salary-negotiation scripts and emails
* Notice-period calculator and joining-date planner
* Compensation goal tracker

## I. Learning Roadmap

Create AI-based skill-gap analysis and growth planning.

* Compare target roles against candidate’s current skills
* Identify missing skills and priorities
* Generate 30-day, 60-day, and 90-day plans
* Track courses, certifications, projects, and study tasks
* Daily and weekly learning goals
* Suggested portfolio projects relevant to target role
* “Ready to apply” score for each role

## J. Portfolio Builder

Create an optional public portfolio builder.

* Add projects, case studies, screenshots, links, skills, achievements, testimonials, and certifications
* Templates for developers, designers, project managers, and digital-learning professionals
* AI project case-study writer
* Public/private visibility per project
* Generate shareable portfolio link
* Download portfolio as PDF
* Add an analytics view for portfolio visitors and link clicks

## K. Analytics

Build a rich analytics workspace with:

* Total applications
* Application distribution by status
* Response, interview, and offer conversion rates
* Average response time
* Applications by role, city, industry, company, and source
* Best-performing resume
* Best-performing email / message template
* Salary distribution
* Activity by week and month
* Goal completion
* Follow-up completion rate
* Role-specific match score trends

Use polished Recharts visualizations with tooltips and filters.

## L. Notifications, reminders, and calendar

* In-app notification center with read/unread state
* Configurable reminders for follow-ups, job closing dates, interviews, tasks, resume refresh, and learning goals
* Google Calendar event creation for interviews
* Optional email notifications through Resend
* Daily “Career Action Plan” digest architecture
* Do not send external messages or create calendar events without explicit user action/consent

## M. Viral, shareable, and community features

Make the platform genuinely useful and naturally shareable, while remaining privacy-first.

* Career Readiness Score with attractive shareable card
* ATS Resume Score share image
* Weekly “job search wins” card
* Application streaks and weekly goals
* Achievements and badges
* “30 applications in 30 days” challenge
* Public portfolio links
* Referral program structure
* Community template gallery for resumes, cover letters, follow-ups, and interview answers
* Anonymous, opt-in salary insights by city, role, and experience level
* Anonymous interview-experience sharing, moderated by admin
* Success-stories area
* All community/public features must be explicitly opt-in and avoid revealing private application information

## N. Admin panel

Build a secure role-protected administration area.

* Manage users and account status
* Manage templates and suggested content
* Manage sample job sources
* Moderate community posts and reports
* Product analytics and aggregate platform metrics
* Subscription plan management structure
* System announcements and feature flags
* Audit log for sensitive administrative actions

## Database and Prisma requirements

Use **MySQL 8 with Prisma**. Create well-normalized Prisma models, migrations, indexes, relationship constraints, and a seed script.

At minimum create models for:

* User
* Account
* Session
* Profile
* Resume
* ResumeVersion
* Job
* SavedJob
* Application
* ApplicationStatusHistory
* CoverLetter
* OutreachMessage
* Interview
* InterviewQuestion
* InterviewAnswer
* NetworkingContact
* FollowUp
* Reminder
* SalaryOffer
* LearningPlan
* LearningTask
* PortfolioProject
* Notification
* Achievement
* Template
* Subscription

Data requirements:

* UUID primary keys
* `createdAt` and `updatedAt` timestamps wherever appropriate
* Foreign keys with intentional cascade rules
* Index user IDs, application status, follow-up dates, interview dates, job locations, job source, and creation date
* Avoid hard deletion of important records; use archive/soft-delete where it improves traceability
* Store audit-friendly application status history
* Enforce strict user ownership checks in server actions and API routes

## Demo seed data

Seed a realistic candidate called **Mukesh Gupta**.

* Target roles: Senior Frontend Developer, UI/UX Lead, AI-Assisted Frontend Developer, Digital Learning Manager
* Preferred locations: Noida, Greater Noida, Delhi NCR, Remote
* Salary target: ₹70,000–₹80,000 monthly in-hand
* Include 15 sample jobs
* Include 10 tracked applications at different pipeline stages
* Include recruiters, follow-up tasks, interview events, saved templates, and sample AI-created messages

## Project architecture

Use a feature-oriented project structure:

```text
JobTrack-ai/
├── app/
│   ├── (auth)/
│   ├── (dashboard)/
│   ├── api/
│   ├── onboarding/
│   └── page.tsx
├── components/
├── features/
│   ├── applications/
│   ├── jobs/
│   ├── resumes/
│   ├── ai-studio/
│   ├── interviews/
│   ├── networking/
│   ├── offers/
│   ├── learning/
│   └── analytics/
├── lib/
│   ├── auth.ts
│   ├── prisma.ts
│   ├── openai.ts
│   ├── validations/
│   └── utils.ts
├── prisma/
│   ├── schema.prisma
│   ├── seed.ts
│   └── migrations/
├── public/
├── docker-compose.yml
├── .env.example
└── README.md
```

## Local MySQL Docker setup

Include a working `docker-compose.yml` similar to:

```yaml
services:
  mysql:
    image: mysql:8.4
    container\_name: JobTrack-mysql
    restart: unless-stopped
    environment:
      MYSQL\_ROOT\_PASSWORD: rootpassword
      MYSQL\_DATABASE: JobTrack
      MYSQL\_USER: JobTrack\_user
      MYSQL\_PASSWORD: JobTrack\_password
    ports:
      - "3306:3306"
    volumes:
      - mysql\_data:/var/lib/mysql

volumes:
  mysql\_data:
```

Create `.env.example` with:

```env
DATABASE\_URL="mysql://JobTrack\_user:JobTrack\_password@localhost:3306/JobTrack"
AUTH\_SECRET="replace-with-a-long-random-secret"
AUTH\_URL="http://localhost:3000"
OPENAI\_API\_KEY=""
GOOGLE\_CLIENT\_ID=""
GOOGLE\_CLIENT\_SECRET=""
RESEND\_API\_KEY=""
```

## Quality bar and delivery requirements

* Build functional user journeys, not visual placeholders
* Strong TypeScript types; do not use `any` unnecessarily
* Server-side authorization for every data mutation
* Validate all user input using Zod
* Clear loading, skeleton, empty, error, and success states
* Toasts and confirmation dialogs for destructive actions
* Responsive mobile layouts
* Add unit tests for critical utility logic and integration tests for the core application pipeline where possible
* Include a complete README: installation, Docker/MySQL setup, Prisma migration/seed commands, environment variables, local run instructions, and Vercel deployment guidance
* Build the first usable release in this order:

  1. Landing page and authentication
  2. Onboarding and profile
  3. Dashboard
  4. Application tracker
  5. Resume Vault and job-fit analysis
  6. AI Career Studio
  7. Job Discovery
  8. Interview Coach
  9. Analytics and reminder center

Do not make this a generic admin template. Build a polished, practical, emotionally encouraging career product that candidates would want to return to every day and confidently share with friends.

