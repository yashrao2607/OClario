# Chat Conversation

Note: _This is purely the output of the chat conversation and does not contain any raw data, codebase snippets, etc. used to generate the output._

### User Input

you have to create an website for my product which i will sell via this website and will integrate razorpay (have created acc yesterday) wrote little prd i.e. OCLARIO
AI Interview Preparation SaaS

Positioning: AI Interview Cracker
Document Type: Investor-Ready Product Requirements Document (PRD)
Version: v1.0
Confidential

1️⃣ PRODUCT VISION & STRATEGY
Vision Statement

To become the most structured, performance-focused AI-powered interview preparation system for technical and behavioral interviews — trusted by serious candidates preparing for high-stakes opportunities.

Mission

To eliminate randomness in interview preparation by delivering structured, adaptive, real-time intelligence that transforms candidates from anxious responders into controlled performers.

Core Differentiation

Most platforms provide:

Static question banks

Generic mock interviews

Course-style learning

Oclario provides:

Adaptive AI-powered mock interviews

Resume-contextual question generation

Real-time structured feedback

Performance tracking

Iterative improvement loops

Behavioral + DSA intelligence in one unified system

This is not content.
This is a performance engine.

Why Oclario Wins
Competitor Type	Weakness	Oclario Advantage
Static platforms	No personalization	Resume-aware dynamic questioning
Mock interview marketplaces	Expensive, inconsistent	Affordable unlimited simulations
Chatbots	Generic answers	Structured interview-specific logic
Course providers	Passive consumption	Active pressure simulation

Oclario is positioned as a training environment, not a content library.

Revenue Model

Primary:

₹200/month

₹2000/year (recommended)

Secondary (Phase 3+):

Enterprise college licensing

Placement cell bundles

Certification programs

Long-Term Scalability Vision
Stage	Users	Focus
Phase 1	0–10K	Product-market fit
Phase 2	10K–50K	Retention optimization
Phase 3	50K–100K	Company-mode & role tracks
Phase 4	100K+	Enterprise + B2B

Infrastructure designed to scale to 100K+ users via:

Serverless backend

AI request optimization

Usage-based rate limiting

Firebase horizontal scaling

2️⃣ PROBLEM ANALYSIS
Interview Preparation Pain Points

Unstructured preparation

No real-time pressure simulation

Weak feedback loops

No performance tracking

Poor answer articulation

Overconfidence illusion

Psychological Stress Factors

Fear of blanking out

Time pressure

Interview unpredictability

Self-doubt

Lack of clarity

Gaps in Existing Platforms

No contextual personalization

No resume-based simulation

No iterative improvement tracking

No structured behavioral simulation

No quantified performance score

Why Mock Interviews Fail

Static scripts

Human bias

High cost

Low repeat frequency

Why Personalization Matters

A backend engineer and frontend engineer require:

Different question trees

Different DSA focus

Different behavioral framing

Generic systems produce generic outcomes.

3️⃣ TARGET USER PERSONAS
🎓 Primary Persona: Engineering Student

Profile

BTech 2nd–4th year

Placement-focused

Moderate DSA exposure

Goals

Crack campus placements

Improve coding confidence

Avoid blanking in interviews

Frustrations

Knows concepts but fails under pressure

Unsure how interviewers evaluate answers

No structured prep plan

₹200/month Logic

Cheaper than one coding course

Affordable for students

Clear ROI perception

Buying Trigger

Placement season approaching

Peer competition anxiety

First rejection experience

💼 Secondary Persona: Working Professional

Profile

1–4 years experience

Preparing for switch

Higher salary target

Goals

Structured prep

Stronger articulation

Behavioral improvement

Frustrations

Rusty DSA

No interview feedback

No structured timeline

₹200/month Logic

Salary increment >> subscription cost

Framed as career investment

Buying Trigger

Job dissatisfaction

Interview scheduled

Appraisal cycle

4️⃣ PRODUCT POSITIONING & BRAND PSYCHOLOGY
Premium Positioning Logic

Dark minimal UI

No gimmicks

Data-driven analytics

Structured scoring

Emotional Transformation Narrative

Before:

Reactive

Unstructured

Nervous

After:

Controlled

Structured

Articulate

Conversion Hooks

“Track your interview score”

“Resume-based AI simulation”

“Performance analytics”

Brand Voice

Confident

Minimal

Structured

No hype

Trust Mechanisms

Clear pricing

Transparent data policy

No hidden fees

Structured analytics

5️⃣ CORE FEATURES (MVP)
5.1 AI Mock Interview Engine
Purpose

Simulate structured interview sessions with adaptive questioning.

User Story

“As a student, I want a real mock interview so I can practice under structured pressure.”

User Flow

Dashboard → Select Mode → Start Interview → AI Question → User Answer → AI Feedback → Score → Next Question → Summary

Backend Logic

Inject skill prompt

Retrieve resume data

Maintain session state

Score based on rubric

Store interaction

Firebase Collections

interviews
questions
analytics
users

Interview Schema
{
  interviewId,
  userId,
  mode: "DSA | Behavioral",
  roleTarget,
  questions: [],
  score,
  startedAt,
  endedAt,
  duration
}
Subscription Gating

Free: 1 limited demo session

Paid: Unlimited

Edge Cases

User exits mid-session

AI timeout

Network interruption

5.2 Resume-Based Question Generator
Purpose

Generate personalized interview questions.

Data Fields
{
  resumeSummary,
  techStack,
  experienceYears,
  targetRole
}
Backend

Parse resume input

Extract keywords

Map to question trees

Edge Cases

Empty resume

Unsupported format

5.3 DSA Mode

Timed coding questions

Complexity explanation required

Score on:

Logic

Edge cases

Optimization

5.4 Behavioral Mode

STAR structure evaluation

Communication clarity score

Leadership signals detection

5.5 Performance Analytics Dashboard
Metrics

Average score

DSA consistency

Behavioral clarity

Improvement trend

Analytics Schema
{
  userId,
  totalInterviews,
  avgScore,
  dsaScoreAvg,
  behavioralScoreAvg,
  lastActive
}
5.6 Interview History

List:

Date

Mode

Score

Duration

Improvement delta

5.7 Subscription-Gated Access

Logic:

if subscription.status === "active"
   allow access
else
   restrict premium features

Grace Period: 3 days

6️⃣ FUTURE FEATURES
Phase 2

Company-specific modes (Google, Amazon, etc.)

Role-specific tracks

AI Voice Interview Mode

Phase 3

Leaderboards

Certification

Referral rewards

HR simulation

7️⃣ USER FLOW ARCHITECTURE

Landing → Signup → Firebase Auth
→ Onboarding Questionnaire
→ Subscription selection
→ Razorpay checkout
→ Payment success
→ Webhook verification
→ Firebase update
→ Dashboard access

Expiry:

Status check on login

Downgrade access

Notify user

8️⃣ MONETIZATION ARCHITECTURE
Razorpay Setup

Plans:

Monthly Plan ID

Yearly Plan ID

Order Creation

Backend:

POST /create-subscription
Signature Verification

Validate:

order_id

payment_id

signature

Webhooks

Events:

payment.captured

subscription.activated

subscription.cancelled

Update Firebase:

subscription.status = active
expiryDate = timestamp
Grace Period

3-day buffer before lockout

Refund

Manual approval via dashboard

Abuse Prevention

Device limit

Rate limit per session

Session timeout

9️⃣ FIREBASE DATABASE ARCHITECTURE

Collections:

users
{
  uid,
  email,
  name,
  role,
  targetRole,
  subscriptionId,
  createdAt
}
subscriptions
{
  uid,
  planType,
  status,
  startDate,
  expiryDate
}
interviews
analytics
questions
Security Rules
match /users/{userId} {
 allow read, write: if request.auth.uid == userId;
}
Indexing Strategy

userId + date composite index

score descending index

🔟 TECHNICAL ARCHITECTURE

Frontend:

Next.js

Tailwind

Framer Motion

Backend:

Node.js

Express

Firebase Admin SDK

AI Pipeline:

Prompt injection

Context retrieval

Rate limit guard

Structured JSON output parsing

Security:

HTTPS only

Token validation

AES encryption for sensitive data

Monitoring:

Firebase Analytics

LogRocket

Sentry

Scalability:

Stateless backend

AI batching

Caching frequent prompts

Cost Optimization:

Limit token length

Session compression

Rate cap per user

1️⃣1️⃣ WEBSITE STRUCTURE (12 PAGES)

Landing

Pricing

Features

Dashboard

Interview Interface

Analytics

Profile

Subscription

About

Contact

Privacy

Terms

Each page:

Premium dark UI

Minimal text

Data-first design

Conversion-oriented CTA placement

1️⃣2️⃣ METRICS & KPIs
CAC

Target: ₹120–₹200 via college + organic

LTV

Monthly user avg lifespan: 5 months
LTV ≈ ₹1000

Yearly LTV: ₹2000

Conversion Rate

Landing → Paid: 4–8%

Retention

Month 1: 70%
Month 3: 50%

DAU/MAU

Target: 35%

Interview Completion Rate

Target: 80%

1️⃣3️⃣ RISK ANALYSIS
Technical Risks

AI latency → Mitigate via timeout fallback

Output Risks

Incorrect guidance → Add disclaimer + structured logic prompts

Payment Risks

Webhook failures → Retry queue

Security Risks

Unauthorized access → Strict Firebase rules

Competition Risks

Large AI tools → Differentiate via structured system

Scalability Risks

Token cost surge → Rate limit & compression

1️⃣4️⃣ GO-TO-MARKET STRATEGY
Launch Strategy

Beta with 100 students

Feedback loop

Public launch with testimonials

College Targeting

Placement cells

Campus ambassadors

Influencer Strategy

LinkedIn coding creators

YouTube DSA channels

Referral System

1 month free per 3 referrals

LinkedIn Positioning

“AI-powered structured interview system”

Early Adopter Program

Founding member badge

Lifetime discounted rate

FINAL POSITIONING

Oclario is not a chatbot.
It is a structured interview performance system.

₹200/month is positioned as:
Minimal cost. Maximum control.

₹2000/year is positioned as:
Serious preparation.
Apart from it have created design for pages do refer them explicitly for design , makesure website should look premium , i have uploaded readme of my software which i have build also and later will uploaded design pages also and header fotter also

### Planner Response

Let me first explore the workspace to understand what's already there, including any design files, README, and other assets.

*Listed directory [OClario](file:///c:/Users/yashr/Desktop/OClario) *

### Planner Response

The workspace is empty. The user mentioned they have design pages, README, and header/footer designs to share but haven't uploaded them yet. Let me start planning and building the website based on the detailed PRD provided.

*Edited relevant file*

*Edited relevant file*

### User Input



### Planner Response

The plan is approved! Let me start building the Oclario website immediately.

*User accepted the command `npx -y create-next-app@latest ./ --typescript --tailwind --app --no-src-dir --import-alias "@/*" --no-git 2>&1`*

*User accepted the command `npm install framer-motion firebase razorpay react-hot-toast lucide-react recharts @radix-ui/react-dialog @radix-ui/react-tabs @radix-ui/react-switch 2>&1`*

### Planner Response

Good, project is set up. Now let me build all the files. I'll work on multiple files in parallel.

*Edited relevant file*

*Edited relevant file*

*Edited relevant file*

*Edited relevant file*

*Edited relevant file*

*Edited relevant file*

*Edited relevant file*

*Edited relevant file*

*Edited relevant file*

*Edited relevant file*

*Edited relevant file*

### Planner Response

Now let me build the massive landing page:

*Edited relevant file*

*Edited relevant file*

*Edited relevant file*

*Edited relevant file*

*Edited relevant file*

*Edited relevant file*

*Edited relevant file*

*Edited relevant file*

*Edited relevant file*

*Edited relevant file*

*Edited relevant file*

*Edited relevant file*

*Edited relevant file*

*Edited relevant file*

### Planner Response

Now building the Razorpay API routes and remaining configuration files:

*Edited relevant file*

*Edited relevant file*

*Edited relevant file*

*User accepted the command `npm install firebase-admin 2>&1`*

*Edited relevant file*

### Planner Response

Now let me run the dev server to verify everything works:

*User accepted the command `npm run dev 2>&1`*

### Planner Response

The dev server failed. Let me check for build errors:

*User accepted the command `npm run build 2>&1 | Select-Object -First 80`*

### Planner Response

The build errors aren't showing in the output. Let me try a different approach to see the actual errors:

*User accepted the command `npx tsc --noEmit 2>&1 | Select-Object -First 60`*

### Planner Response

TypeScript compiles clean. The issue must be something else. Let me try running dev server with verbose output:

*User accepted the command `node node_modules/.bin/next dev --hostname 127.0.0.1 --port 3000 2>&1`*

*User accepted the command `node -e "require('./node_modules/next/dist/bin/next')" 2>&1 | head -30`*

*Viewed [next.config.js](file:///c:/Users/yashr/Desktop/OClario/next.config.js) *

### Planner Response

The next.config.js has `serverComponentsExternalPackages` which is an older Next.js 14 API. Let me check the Next.js version and fix the config:

*User accepted the command `cat package.json | Select-String "next"`*

*Listed directory [OClario](file:///c:/Users/yashr/Desktop/OClario) *

### Planner Response

The workspace shows the design files are there! The user already had some files in the workspace. The Next.js project initialization didn't set up `package.json` because the directory wasn't empty or the project was placed elsewhere. Let me check what's actually inside the app folder and initialize the project properly:

### Planner Response

The user had design files! Let me read them first, then initialize the project properly in a subfolder:

*Viewed [header-footer.md](file:///c:/Users/yashr/Desktop/OClario/header-footer.md) *

*Viewed [page1.md](file:///c:/Users/yashr/Desktop/OClario/page1.md) *

### Planner Response

Excellent! Found the design files! The user already had design files and a `README` (OClario.md). The Next.js project was initialized into the `OClario` directory but without `package.json` being visible in the listing. Let me now read the remaining design files and the README, then properly scaffold the project in a subfolder:

*Viewed [page2.md](file:///c:/Users/yashr/Desktop/OClario/page2.md) *

*Viewed [OClario.md](file:///c:/Users/yashr/Desktop/OClario/OClario.md) *

### Planner Response

Now I understand the situation completely! The `OClario` workspace contains the **Electron desktop app** (the actual product), and the design markdown files describe an AI Interview Cracker desktop app — the product itself is an Electron overlay tool, **not a web SaaS**. The user's design files (page1–4.md, header-footer.md) describe the **marketing website** for this product.

The website should be created as a `website` subfolder within the OClario project, not in the root. Let me scaffold it properly now:

*User accepted the command `npx -y create-next-app@latest ./website --typescript --tailwind --app --no-src-dir --import-alias "@/*" --no-eslint --yes 2>&1`*

### Planner Response

Next.js scaffolded successfully. Now let me install required dependencies and set up the design system:

*User accepted the command `npm install framer-motion lucide-react react-hot-toast && npm install --save-dev @types/node 2>&1`*

### Planner Response

Now let me build the entire website from scratch based on the actual design specs:

*Edited relevant file*

*Edited relevant file*

*Edited relevant file*

*Edited relevant file*

*Edited relevant file*

### Planner Response

Now let me build the Landing page (Page 1) from the spec:

*Edited relevant file*