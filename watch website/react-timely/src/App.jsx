import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Homepage from './pages/Homepage';
import ResearchPage from './pages/ResearchPage';
import ProductPage from './pages/ProductPage';
import Aboutus from './pages/Aboutus';
import ProductDetail from './pages/ProductDetail';
import Register from './pages/Register';
import Login from './pages/Login';
import Feedback from './pages/Feedback';
import PaymentSuccess from './pages/PaymentSuccess';
import OrderConfirmed from './pages/OrderConfirmed';
import DataViewer from './components/DataViewer';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/research" element={<ResearchPage />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/product" element={<ProductPage />} />
        <Route path="/about" element={<Aboutus />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/payment-success" element={<PaymentSuccess />} />
        <Route path="/order-confirmed" element={<OrderConfirmed />} />
        <Route path="/data-viewer" element={<DataViewer />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}