// App.js
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import AdminNavbar from "./components/admin/AdminNavbar";
import Home from "./pages/Home";
import FleetPage from "./pages/FleetPage";
import Rentals from "./pages/Rentals";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Footer from "./components/Footer";
import About from "./pages/About"; // Fixed: was pointing to AddCar
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageCars from './pages/admin/ManageCars';
import ManageUsers from './pages/admin/ManageUsers';
import AdminRoute from "./routes/AdminRoute";
import BookingSummary from "./pages/BookingSummary";
import PaymentSuccess from "./pages/PaymentSuccess";
import PaymentCancel from "./pages/PaymentCancel";

// Layout component to conditionally render navbars
function Layout() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <>
      {isAdminRoute ? <AdminNavbar /> : <Navbar />}
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/cars" element={<FleetPage />} />
        <Route path="/rentals" element={<Rentals />} />
        <Route path="/booking-summary" element={<BookingSummary />} />
        <Route path="/payment-success" element={<PaymentSuccess />} />
        <Route path="/payment-cancel" element={<PaymentCancel />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />

        {/* Admin Routes - Protected */}
        <Route path="/admin/dashboard" element={
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        } />

        <Route path="/admin/cars" element={
          <AdminRoute>
            <ManageCars />
          </AdminRoute>
        } />

        <Route path="/admin/users" element={
          <AdminRoute>
            <ManageUsers />
          </AdminRoute>
        } />

        {/* Add more admin routes here as needed */}
        {/* 
        <Route path="/admin/bookings" element={
          <AdminRoute>
            <Bookings />
          </AdminRoute>
        } />
        
        <Route path="/admin/analytics" element={
          <AdminRoute>
            <Analytics />
          </AdminRoute>
        } />
        */}
      </Routes>
      {!isAdminRoute && <Footer />}
    </>
  );
}

function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}

export default App;
