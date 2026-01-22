/**
=========================================================
* Material Dashboard 2 React - v2.2.0
=========================================================

* Product Page: https://www.creative-tim.com/product/material-dashboard-react
* Copyright 2023 Creative Tim (https://www.creative-tim.com)

Coded by www.creative-tim.com

 =========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/

/** 
  All of the routes for the Material Dashboard 2 React are added here,
  You can add a new route, customize the routes and delete the routes here.

  Once you add a new route on this file it will be visible automatically on
  the Sidenav.

  For adding a new route you can follow the existing routes in the routes array.
  1. The `type` key with the `collapse` value is used for a route.
  2. The `type` key with the `title` value is used for a title inside the Sidenav. 
  3. The `type` key with the `divider` value is used for a divider between Sidenav items.
  4. The `name` key is used for the name of the route on the Sidenav.
  5. The `key` key is used for the key of the route (It will help you with the key prop inside a loop).
  6. The `icon` key is used for the icon of the route on the Sidenav, you have to add a node.
  7. The `collapse` key is used for making a collapsible item on the Sidenav that has other routes
  inside (nested routes), you need to pass the nested routes inside an array as a value for the `collapse` key.
  8. The `route` key is used to store the route location which is used for the react router.
  9. The `href` key is used to store the external links location.
  10. The `title` key is only for the item with the type of `title` and its used for the title text on the Sidenav.
  10. The `component` key is used to store the component of its route.
*/

// Material Dashboard 2 React layouts
import Billing from "layouts/billing";
import Notifications from "layouts/notifications";
//import Profile from "layouts/profile";
//import SignIn from "layouts/authentication/sign-in";
import SignUp from "layouts/authentication/sign-up";
import ProtectedRoute from "components/ProtectedRoute";
import { useAuth } from "context/AuthContext";
// User Pages
import PostIssue from "pages/user/PostIssue";
import PaymentPage from "pages/user/PaymentPage";
import UserProfileSettings from "pages/user/UserProfileSettings";
import IssueFeed from "pages/user/IssueFeed";
import SelectProfessional from "pages/user/SelectProfessional";

// Professional Pages
import ProfessionalDashboard from "pages/professional/ProfessionalDashboard";
import ProfessionalProfile from "pages/professional/ProfessionalProfile";
import IssueRequests from "pages/professional/IssueRequests";

// Auth Pages
import LoginPage from "pages/auth/LoginPage";
import HomePage from "pages/HomePage";

// @mui icons
import Icon from "@mui/material/Icon";

const routes = [
  {
    type: "collapse",
    name: "Profile",
    key: "professional-profile",
    icon: <Icon>badge</Icon>,
    route: "/professional/profile",
    component: <ProfessionalProfile />,
  },

  {
    type: "collapse",
    name: "Dashboard",
    key: "professional-dashboard",
    icon: <Icon>dashboard</Icon>,
    route: "/professional/dashboard",
    component: (
      <ProtectedRoute allowedRole="professional">
        <ProfessionalDashboard />
      </ProtectedRoute>
    ),
  },
  {
    type: "collapse",
    name: "Payment",
    key: "payment",
    icon: <Icon>payment</Icon>,
    route: "/user/payment",
    component: (
      <ProtectedRoute allowedRole="user">
        <PaymentPage />
      </ProtectedRoute>
    ),
  },
  {
    type: "collapse",
    name: "Login",
    key: "login",
    icon: <Icon>login</Icon>,
    route: "/login",
    component: <LoginPage />,
  },
  {
    type: "collapse",
    name: "Post Issue",
    key: "post-issue",
    icon: <Icon>report_problem</Icon>,
    route: "/user/post-issue",
    component: (
      <ProtectedRoute allowedRole="user">
        <PostIssue />
      </ProtectedRoute>
    ),
  },
  {
    type: "collapse",
    name: "Select Professional",
    key: "select-professional",
    icon: <Icon fontSize="small">person_search</Icon>,
    route: "/user/select-professional",
    component: (
      <ProtectedRoute allowedRole="user">
        <SelectProfessional />,
      </ProtectedRoute>
    ),
  },
  {
    type: "collapse",
    name: "Issue Requests",
    key: "issue-requests",
    icon: <Icon>assignment</Icon>,
    route: "/professional/requests",
    component: (
      <ProtectedRoute allowedRole="professional">
        <IssueRequests />
      </ProtectedRoute>
    ),
  },
  {
    type: "collapse",
    name: "Home",
    key: "home",
    icon: <Icon>home</Icon>,
    route: "/",
    component: <HomePage />,
  },
  {
    type: "collapse",
    name: "User Profile",
    key: "user-profile",
    icon: <Icon>person</Icon>,
    route: "/user/profile",
    component: (
      <ProtectedRoute allowedRole="user">
        <UserProfileSettings />
      </ProtectedRoute>
    ),
  },
  {
    type: "collapse",
    name: "Issue Feed",
    key: "issue-feed",
    icon: <Icon>list</Icon>,
    route: "/user/issue-feed",
    component: (
      <ProtectedRoute allowedRole="user">
        <IssueFeed />
      </ProtectedRoute>
    ),
  },
  {
    type: "collapse",
    name: "Billing",
    key: "billing",
    icon: <Icon fontSize="small">receipt_long</Icon>,
    route: "/billing",
    component: <Billing />,
  },
  {
    type: "collapse",
    name: "Notifications",
    key: "notifications",
    icon: <Icon fontSize="small">notifications</Icon>,
    route: "/notifications",
    component: <Notifications />,
  },
  /*{
    type: "collapse",
    name: "Profile",
    key: "profile",
    icon: <Icon fontSize="small">person</Icon>,
    route: "/profile",
    component: <Profile />,
  },*/
  /*{
    type: "collapse",
    name: "Sign In",
    key: "sign-in",
    icon: <Icon fontSize="small">login</Icon>,
    route: "/authentication/sign-in",
    component: <SignIn />,
  },*/
  {
    type: "collapse",
    name: "Sign Up",
    key: "sign-up",
    icon: <Icon fontSize="small">assignment</Icon>,
    route: "/authentication/sign-up",
    component: <SignUp />,
  },
];

export default routes;
