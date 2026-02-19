import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { HowItWorksPage } from "./pages/HowItWorksPage";
import { RegistrationPage } from "./pages/submit-flow/RegistrationPage";
import { Stage1VerificationPage } from "./pages/submit-flow/Stage1VerificationPage";
import { Stage2SubmissionPage } from "./pages/submit-flow/Stage2SubmissionPage";
import { Stage3StandardizationPage } from "./pages/submit-flow/Stage3StandardizationPage";
import { Stage4MatchingPage } from "./pages/submit-flow/Stage4MatchingPage";
import { SubmissionSuccessPage } from "./pages/submit-flow/SubmissionSuccessPage";
import { InstitutionalPartnersPage } from "./pages/InstitutionalPartnersPage";
import { AdminDashboardPage } from "./pages/AdminDashboardPage";
import { PartnerWithUsPage } from "./pages/PartnerWithUsPage";
import { ThankYouPage } from "./pages/ThankYouPage";
import { NotFoundPage } from "./pages/NotFoundPage";

// Institution Pages
import { InstitutionLoginPage } from "./pages/institution/InstitutionLoginPage";
import { InstitutionLayout } from "./components/institution/InstitutionLayout";
import { InstitutionalDashboardPage } from "./pages/institution/InstitutionalDashboardPage";
import { InnovationDiscoveryPage } from "./pages/institution/InnovationDiscoveryPage";
import { InnovationProfilePage } from "./pages/institution/InnovationProfilePage";
import { MatchManagementPage } from "./pages/institution/MatchManagementPage";
import { MatchAnalyticsPage } from "./pages/institution/MatchAnalyticsPage";
import { ImpactReportsPage } from "./pages/institution/ImpactReportsPage";
import { RoleSelectionPage } from "./pages/RoleSelectionPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: "about", Component: AboutPage },
      { path: "how-it-works", Component: HowItWorksPage },

      // Submit Innovation Flow
      { path: "submit-innovation", Component: RegistrationPage },
      { path: "submit-innovation/stage-1-verification", Component: Stage1VerificationPage },
      { path: "submit-innovation/stage-2-submission", Component: Stage2SubmissionPage },
      { path: "submit-innovation/stage-3-standardization", Component: Stage3StandardizationPage },
      { path: "submit-innovation/stage-4-matching", Component: Stage4MatchingPage },
      { path: "submit-innovation/success", Component: SubmissionSuccessPage },

      { path: "institutional-partners", Component: InstitutionalPartnersPage },
      { path: "admin-dashboard", Component: AdminDashboardPage },
      { path: "partner-with-us", Component: PartnerWithUsPage },
      { path: "thank-you", Component: ThankYouPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
  {
    path: "/login",
    Component: RoleSelectionPage,
  },
  // Institution Routes
  {
    path: "/institution/login",
    Component: InstitutionLoginPage,
  },
  {
    path: "/institution",
    Component: InstitutionLayout,
    children: [
      { path: "dashboard", Component: InstitutionalDashboardPage },
      { path: "innovations", Component: InnovationDiscoveryPage },
      { path: "innovations/:id", Component: InnovationProfilePage },
      { path: "matches", Component: MatchManagementPage },
      { path: "matches/:id/analytics", Component: MatchAnalyticsPage },
      { path: "reports", Component: ImpactReportsPage },
    ]
  }
]);
