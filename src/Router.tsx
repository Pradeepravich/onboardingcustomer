import { Navigate, useRoutes } from "react-router-dom";
import { PATHS } from "./utils";
import SamplePage from "./pages/SamplePage";
import OnboardingWizard from "./components/OnboardingWizard";
import CustomerList from "./pages/CustomerList";
import CustomerView from "./pages/CustomerView";
// import CustomerList from "./pages/CustomerList";
// import CustomerView from "./pages/CustomerView";


const Router = () => {
  const routes = [
    {
      path: PATHS.frontpage,
      element: <SamplePage />,
    },    
    {
      path: PATHS.customers, // "/customers"
      element: <CustomerList />,
    },
    {
      path: `${PATHS.customers}/:id`, // "/customers/:id"
      element: <CustomerView />,
    },
    {
      path: PATHS.onboardingNew, // "/onboarding/new"
      element: <OnboardingWizard />,
    },
    {
      path: `${PATHS.onboarding}/:id`, // "/onboarding/:id"
      element: <OnboardingWizard />,
    },
    {
      path: "*", // fallback route
      element: <Navigate to={PATHS.frontpage} replace />,
    },  
  ];

  const element = useRoutes(routes);
  return element;
};

export default Router;
