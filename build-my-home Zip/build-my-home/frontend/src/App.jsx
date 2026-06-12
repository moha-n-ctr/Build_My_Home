import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import DoorAnimation from "./pages/DoorAnimation";
import Dashboard from "./pages/Dashboard";
import Forgotpassword from "./pages/Forgotpassword";
import CompanyLogin from "./pages/CompanyLogin";
import CompanySignup from "./pages/CompanySignup";
import PropertySetup from "./pages/PropertySetup";
import Admin from "./pages/Admin";
import MaterialDetails from "./pages/MaterialDetails";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/door" element={<DoorAnimation />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/forgot-password" element={<Forgotpassword />} />
      <Route path="/company-login" element={<CompanyLogin />} />
      <Route path="/company-signup" element={<CompanySignup />} />
      <Route path="/property-setup" element={<PropertySetup />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="/material-details" element={<MaterialDetails />} />
    </Routes>
  );
}

export default App;