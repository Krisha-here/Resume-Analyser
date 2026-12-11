# AI Resume Analyser

**An AI-powered resume evaluation platform that helps candidates assess
their resume, identify skill gaps, and understand how closely their
experience aligns with a target job description.**

AI Resume Analyser combines a React and Vite frontend with an n8n
automation workflow to process resume submissions, generate AI-powered
insights, store evaluation results, create PDF reports, and deliver them
by email.

**Live application:** <https://krisha-here.github.io/Resume-Analyser/>

------------------------------------------------------------------------

## Features

-   **PDF resume upload:** Submit a resume through a responsive web
    interface.
-   **Job description matching:** Evaluate a resume against a target
    role and job description.
-   **AI-powered evaluation:** Generate structured insights using Google
    Gemini.
-   **Skills analysis:** Identify technical, matching, missing, and
    unverified skills.
-   **Resume scoring:** Present resume quality and job-match scores.
-   **Personalised recommendations:** Highlight strengths and suggest
    areas for improvement.
-   **PDF report generation:** Create a formatted resume evaluation
    report.
-   **Email delivery:** Send the generated report to the candidate.
-   **Data persistence:** Store analysis results in Supabase.

## Technology Stack

**Frontend** - React - Vite - Tailwind CSS - JavaScript - Lucide React

**Automation and services** - n8n --- workflow automation - Google
Gemini --- AI-powered resume analysis - Supabase --- database and
analysis storage - PDFShift --- HTML-to-PDF conversion - Gmail --- email
delivery

**Deployment** - GitHub Pages - GitHub Actions

## How It Works

1.  The candidate enters their name, email address, target job role, and
    job description, then uploads a PDF resume.
2.  The frontend submits the form to n8n using `multipart/form-data`.
3.  n8n extracts text from the uploaded PDF.
4.  Google Gemini analyses the resume against the supplied job
    description.
5.  The workflow generates structured evaluation results, including
    scores, skills analysis, strengths, improvement areas, and
    recommendations.
6.  The analysis results are stored in Supabase.
7.  The workflow generates an HTML report and converts it into a PDF
    using PDFShift.
8.  Gmail sends the PDF report to the candidate.

## n8n Integration

The frontend can submit data to an n8n Webhook or an n8n Form Trigger.

For Webhook submissions, the frontend sends the following fields using
`multipart/form-data`:

  Field               Description
  ------------------- ------------------------------------------
  `Full Name`         Candidate's full name
  `Email`             Candidate's email address
  `Resume`            The selected PDF file
  `Target Job Role`   The role being targeted
  `Job Description`   The job description used for evaluation
  `submittedAt`       Dynamically generated ISO timestamp
  `formMode`          Submission mode (`test` or `production`)

The `Resume` field contains the actual browser `File` object, not just
its filename or a Base64 string. The browser generates the multipart
content type and boundary. n8n derives the uploaded file's filename,
MIME type, size, and binary data.

For n8n Form Trigger URLs (`/form/` or `/form-test/`), the frontend uses
the generated `field-0` through `field-4` multipart field names in the
order configured in the trigger. n8n maps these values to the configured
form labels and generates its own submission metadata.

## Getting Started

### Prerequisites

-   Node.js `20.19+` or `22.12+`
-   npm
-   An n8n instance with a configured Webhook or Form Trigger

### Installation

1.  Clone the repository:

    ``` bash
    git clone https://github.com/krisha-here/Resume-Analyser.git
    ```

2.  Navigate to the project directory:

    ``` bash
    cd Resume-Analyser
    ```

3.  Install dependencies:

    ``` bash
    npm install
    ```

4.  Create a `.env.local` file in the project root and configure the n8n
    endpoint:

    ``` env
    VITE_N8N_WEBHOOK_URL=YOUR_N8N_WEBHOOK_URL
    ```

    Replace the placeholder with the URL from your n8n Webhook or Form
    Trigger. Use the test URL for local development and the production
    URL for deployed builds.

5.  Start the development server:

    ``` bash
    npm run dev
    ```

6.  Create a production build:

    ``` bash
    npm run build
    ```

The production build is generated in the `dist/` directory.

## Deploying to GitHub Pages

The repository is configured to build and deploy through GitHub Actions
using `.github/workflows/deploy-pages.yml`.

1.  Push your changes to the `main` branch.
2.  Open the repository's **Settings → Pages**.
3.  Set **Build and deployment → Source** to **GitHub Actions**.
4.  Open **Settings → Secrets and variables → Actions → Variables**.
5.  Add a repository variable named `VITE_N8N_WEBHOOK_URL` with your
    production n8n endpoint.
6.  Allow the GitHub Actions workflow to build and publish the
    application.

The deployed application is available at:

<https://krisha-here.github.io/Resume-Analyser/>

The deployment workflow injects the configured webhook URL during the
frontend build. This URL is public client-side configuration, not a
secret.

## Webhook Response

The results page is designed to handle a JSON response containing fields
such as:

``` json
{
  "success": true,
  "candidateName": "Candidate Name",
  "email": "candidate@example.com",
  "targetRole": "Machine Learning Engineer",
  "resumeScore": 85,
  "jobMatchScore": 78,
  "skills": {
    "technical": [],
    "matching": [],
    "missing": [],
    "unverified": []
  },
  "experienceSummary": "",
  "strengths": [],
  "improvements": [],
  "recommendations": [],
  "finalVerdict": "",
  "emailSent": true,
  "reportUrl": null
}
```

This is an example response contract, not actual candidate data or
analysis output.

-   Missing response fields are displayed as unavailable.
-   Email delivery status is displayed only when the backend returns a
    boolean `emailSent` value.
-   A report download option is displayed only when the response
    contains a valid absolute HTTP or HTTPS `reportUrl`.
-   A public download URL is not created automatically by PDFShift;
    secure file storage or another delivery mechanism must be configured
    if direct downloads are required.

The n8n workflow must be configured to return the response expected by
the frontend. For Webhook-based submissions, configure the appropriate
response mode and CORS policy for the frontend origin. CORS cannot be
fixed in the frontend; a same-origin backend proxy may be used where
necessary.

## Environment Variables

  Variable                 Purpose
  ------------------------ -----------------------------------
  `VITE_N8N_WEBHOOK_URL`   n8n endpoint used by the frontend

Only public configuration should be exposed through variables prefixed
with `VITE_`.

**Never place private credentials in the frontend**, including Supabase
service-role keys, Gemini API keys, PDFShift API keys, or other backend
secrets. Vite exposes `VITE_` variables in the browser bundle.

## Project Scope

**Frontend responsibilities** - Collect candidate details and job
description. - Validate and upload PDF resumes. - Submit form data to
n8n. - Display returned analysis results. - Offer report downloads when
a valid report URL is provided.

**Backend workflow responsibilities** - Extract text from uploaded
resumes. - Perform AI-powered resume evaluation. - Generate structured
analysis results. - Store evaluation data in Supabase. - Generate PDF
reports. - Deliver reports through Gmail.

## Author

**Aaryatha P R**

GitHub: [@krisha-here](https://github.com/krisha-here)

------------------------------------------------------------------------

*AI Resume Analyser --- Making resume evaluation smarter, clearer, and
more actionable.*
