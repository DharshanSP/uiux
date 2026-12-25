import { useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { GlobalBrainField } from "./components/GlobalBrainField";
import { ScrollGlow } from "./components/ScrollGlow";
import { RouterProvider, useRouter } from "./router";
import { HomePage } from "./pages/HomePage";
import { StudentsPage } from "./pages/StudentsPage";
import { CompaniesPage } from "./pages/CompaniesPage";
import { CollegePage } from "./pages/CollegePage";
import { PricingPage } from "./pages/PricingPage";
import { AboutPage } from "./pages/AboutPage";
import { LoginPage } from "./pages/LoginPage";
import { SignupPage } from "./pages/SignupPage";

const routeTitles: Record<string, string> = {
  "/": "Internsland | Three-Sided Hiring Platform",
  "/student": "For Students | Internsland",
  "/companies": "For Companies | Internsland",
  "/college": "For Colleges | Internsland",
  "/pricing": "Pricing Plans | Internsland",
  "/about": "About Us | Internsland",
  "/login": "Login | Internsland",
  "/student/login": "Student Login | Internsland",
  "/college/login": "College Login | Internsland",
  "/admin/login": "Super Admin Login | Internsland",
  "/signin": "Create Account | Internsland",
  "/signin/company": "Company Sign Up | Internsland",
};

function AppShell() {
  const { path } = useRouter();

  useEffect(() => {
    document.title = routeTitles[path] ?? "Internsland | Three-Sided Hiring Platform";
  }, [path]);

  const isAuthPage =
    path === "/login" ||
    path === "/student/login" ||
    path === "/college/login" ||
    path === "/admin/login" ||
    path === "/signin" ||
    path === "/signin/company";

  let content = <HomePage />;
  switch (path) {
    case "/":
      content = <HomePage />;
      break;
    case "/student":
      content = <StudentsPage />;
      break;
    case "/companies":
      content = <CompaniesPage />;
      break;
    case "/college":
      content = <CollegePage />;
      break;
    case "/pricing":
      content = <PricingPage />;
      break;
    case "/about":
      content = <AboutPage />;
      break;
    case "/login":
      content = <LoginPage />;
      break;
    case "/student/login":
      content = <LoginPage portalLabel="Student Portal" />;
      break;
    case "/college/login":
      content = <LoginPage portalLabel="College Placement Portal" />;
      break;
    case "/admin/login":
      content = <LoginPage portalLabel="Super Admin Portal" />;
      break;
    case "/signin":
      content = <SignupPage initialRole="student" />;
      break;
    case "/signin/company":
      content = <SignupPage initialRole="company" />;
      break;
    default:
      content = <HomePage />;
  }

  if (isAuthPage) {
    return (
      <div className="page page--with-brain">
        <GlobalBrainField />
        <ScrollGlow />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <main id="main-content">{content}</main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="page page--with-brain">
      <GlobalBrainField />
      <ScrollGlow />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">{content}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
