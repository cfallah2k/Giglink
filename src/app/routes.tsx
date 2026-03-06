import { createBrowserRouter } from "react-router";
import { LandingPage } from "./pages/LandingPage";
import { LoginPage } from "./pages/LoginPage";
import { VerificationPage } from "./pages/VerificationPage";
import { IDVerificationPage } from "./pages/IDVerificationPage";
import { IDVerificationStatusPage } from "./pages/IDVerificationStatusPage";
import { OnboardingPage } from "./pages/OnboardingPage";
import { ProfilePage } from "./pages/ProfilePage";
import { ProfileSettingsPage } from "./pages/ProfileSettingsPage";
import { DashboardPage } from "./pages/DashboardPage";
import { JobsPage } from "./pages/JobsPage";
import { MessagesPage } from "./pages/MessagesPage";
import { WalletPage } from "./pages/WalletPage";
import { MyGigsPage } from "./pages/MyGigsPage";
import { NotificationsPage } from "./pages/NotificationsPage";
import { PrivacySecurityPage } from "./pages/PrivacySecurityPage";
import { HelpCenterPage } from "./pages/HelpCenterPage";
import { AboutPage } from "./pages/AboutPage";
import { NotFoundPage } from "./pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "/login",
    Component: LoginPage,
  },
  {
    path: "/verify",
    Component: VerificationPage,
  },
  {
    path: "/id-verification",
    Component: IDVerificationPage,
  },
  {
    path: "/id-verification-status",
    Component: IDVerificationStatusPage,
  },
  {
    path: "/onboarding",
    Component: OnboardingPage,
  },
  {
    path: "/profile",
    Component: ProfilePage,
  },
  {
    path: "/profile/settings",
    Component: ProfileSettingsPage,
  },
  {
    path: "/dashboard",
    Component: DashboardPage,
  },
  {
    path: "/jobs",
    Component: JobsPage,
  },
  {
    path: "/messages",
    Component: MessagesPage,
  },
  {
    path: "/wallet",
    Component: WalletPage,
  },
  {
    path: "/my-gigs",
    Component: MyGigsPage,
  },
  {
    path: "/notifications",
    Component: NotificationsPage,
  },
  {
    path: "/privacy-security",
    Component: PrivacySecurityPage,
  },
  {
    path: "/help-center",
    Component: HelpCenterPage,
  },
  {
    path: "/about",
    Component: AboutPage,
  },
  {
    path: "*",
    Component: NotFoundPage,
  },
]);