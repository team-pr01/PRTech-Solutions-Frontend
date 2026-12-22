import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout/MainLayout";
import ErrorComponent from "../components/ErrorComponent/ErrorComponent";
import Home from "../pages/Home/Home";
import NotFound from "../pages/NotFound/NotFound";
import OurWork from "../pages/OurWork/OurWork";
import ContactUs from "../pages/ContactUs/ContactUs";
import ComingSoon from "../components/Homepage/ComingSoon/ComingSoon";
import AboutUs from "../pages/AboutUs/AboutUs";
import Blogs from "../pages/Blogs/Blogs";
import BlogDetails from "../pages/Blogs/BlogDetails/BlogDetails";
import CaseStudies from "../pages/CaseStudies/CaseStudies";
import TermsAndConditions from "../pages/Legal/TermsAndConditions/TermsAndConditions";
import PrivacyPolicy from "../pages/Legal/PrivacyPolicy/PrivacyPolicy";
import LeadGen from "../pages/LeadGen/LeadGen";
import CaseStudyDetails from "../pages/CaseStudyDetails/CaseStudyDetails";
import Career from "../pages/Career/Career";
import JobDetails from "../pages/JobDetails/JobDetails";
import MaintenanceAndSupport from "../pages/Services/MaintenanceAndSupport/MaintenanceAndSupport";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorComponent />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/about-us",
        element: <AboutUs />,
      },
      {
        path: "/our-work",
        element: <OurWork />,
      },
      {
        path: "/contact-us",
        element: <ContactUs />,
      },
      {
        path: "/coming-soon",
        element: <ComingSoon />,
      },
      {
        path: "/blogs",
        element: <Blogs />,
      },
      {
        path: "/blog/:slug",
        element: <BlogDetails />,
      },
      {
        path: "/case-studies",
        element: <CaseStudies />,
      },
      {
        path: "/case-study/:slug",
        element: <CaseStudyDetails />,
      },
      {
        path: "/terms-and-conditions",
        element: <TermsAndConditions />,
      },
      {
        path: "/privacy-policy",
        element: <PrivacyPolicy />,
      },
      {
        path: "/lead-gen/:industry",
        element: <LeadGen />,
      },
      {
        path: "/career",
        element: <Career />,
      },
      {
        path: "/career/job/:id",
        element: <JobDetails />,
      },
      {
        path: "/services/maintenance-and-support",
        element: <MaintenanceAndSupport />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);
