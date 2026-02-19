# Impact Bridge Web Application

Impact Bridge is a comprehensive platform connecting grassroots innovators with institutional partners, investors, and government agencies. It facilitates the discovery, verification, and funding of high-impact innovations in sectors like Healthcare, Agriculture, and Sustainability.

## Project Overview

The application serves two primary user groups:
1.  **Innovators**: Submit their innovations for verification, standardization, and matching.
2.  **Institutions/Investors**: Discover verified innovations, view detailed profiles, express interest, and track impact analytics.

This project is built with a focus on a professional, blue-green corporate aesthetic suitable for decision-makers.

## Key Features

### For Innovators
*   **Submission Workflow**: A multi-stage process for submitting innovations (Verification -> Submission -> Standardization -> Matching).
*   **Status Tracking**: Track the progress of submissions through the verification pipeline.

### For Institutions & Investors (New)
*   **Secure Login**: Dedicated login portal for different institution types (Government, NGO, VC, etc.).
*   **Institutional Dashboard**: High-level overview of the ecosystem with key metrics and "Top Matches".
*   **Innovation Discovery**: Browse and filter verified innovations based on Sector, Location, and Stage.
*   **AI Match Score**: Visual compatibility scores showing how well an innovation aligns with the institution's goals.
*   **Detailed Profiles**: comprehensive view of innovations including Problem, Solution, Impact, Scalability, and Funding needs.
*   **Express Interest Workflow**: Streamlined process to initiate collaboration or funding discussions.
*   **Match Management**: Track active interests and their status (Pending, Discussion, Approved).
*   **Impact Analytics**: Visual charts and data projecting the potential impact of matches.
*   **Impact Reports**: Platform-level reporting with downloadable PDF summaries.

## Tech Stack

*   **Frontend**: React (Vite)
*   **Language**: TypeScript
*   **Styling**: Tailwind CSS
*   **Routing**: React Router
*   **Icons**: Lucide React
*   **Charts**: Recharts
*   **PDF Generation**: html2canvas, jspdf
*   **UI Components**: Radix UI (Primitives)

## Getting Started

### Prerequisites
*   Node.js (v16 or higher)
*   npm

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/your-repo/impact-bridge.git
    cd Impact-Bridge
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Start the development server:
    ```bash
    npm run dev
    ```

4.  Open your browser at `http://localhost:5173`.

## User Guides

### Accessing the Institutional Dashboard
1.  Click **Login** in the top navigation bar.
2.  Select **"I am an Institution"**.
3.  Enter any email/password (demo mode) and click **Access Dashboard**.

### Matching with an Innovation
1.  Navigate to **Partners** via the top menu.
2.  Select a partner card (e.g., "National Rural Health Mission") and click **Match Innovation**.
3.  You will be redirected to the **Innovation Discovery** page, filtered by that partner's sector.

### Downloading Reports
1.  Go to the **Institutional Dashboard**.
2.  Click on **Impact Reports** in the sidebar.
3.  Click the **Download PDF Report** button to generate a summary.

## Folder Structure

```
src/
├── app/
│   ├── components/        # Shared components (Layout, Nav, Footer)
│   │   └── institution/   # Institution-specific components (Sidebar, Modals)
│   ├── pages/             # Page components
│   │   ├── institution/   # Institutional pages (Dashboard, Profile, Reports)
│   │   └── submit-flow/   # Innovator submission pages
│   └── routes.tsx         # Application routing configuration
├── assets/                # Static assets
└── main.tsx               # Entry point
```

## Attribution
Original design concept: [Figma Design](https://www.figma.com/design/ucTdHttY0WxXWnNUFXoMYj/Impact-Bridge-Web-Application)