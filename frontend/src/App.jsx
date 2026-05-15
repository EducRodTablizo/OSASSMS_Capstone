import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import TransactionsPage from './pages/TransactionsPage';
import TransactionDetailsPage from './pages/TransactionDetailsPage';
import GoodMoralRequestPage from './pages/GoodMoralRequestPage';
import FundraisingFormPage from './pages/FundraisingFormPage';
import IDReplacementFormPage from './pages/IDReplacementFormPage';
import NewIDFormPage from './pages/NewIDFormPage';
import OffCampusActivityFormPage from './pages/OffCampusActivityFormPage';
import OnCampusActivityFormPage from './pages/OnCampusActivityFormPage';
import StudentMedalFormPage from './pages/StudentMedalFormPage';
import StudentDevelopmentFormPage from './pages/StudentDevelopmentFormPage';
import ServiceRequestPage from './pages/ServiceRequestPage';
import UserSettingsPage from './pages/UserSettingsPage';
import AboutPage from './pages/AboutPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Layout><DashboardPage /></Layout>} />
        <Route path="/transactions" element={<Layout><TransactionsPage /></Layout>} />
        <Route path="/transactions/:id" element={<Layout><TransactionDetailsPage /></Layout>} />
        <Route path="/requests/good-moral" element={<Layout><GoodMoralRequestPage /></Layout>} />
        <Route path="/requests/fundraising" element={<Layout><FundraisingFormPage /></Layout>} />
        <Route path="/requests/id-replacement" element={<Layout><IDReplacementFormPage /></Layout>} />
        <Route path="/requests/new-id-application" element={<Layout><NewIDFormPage /></Layout>} />
        <Route path="/requests/on-campus-activity" element={<Layout><OnCampusActivityFormPage /></Layout>} />
        <Route path="/requests/off-campus-activity" element={<Layout><OffCampusActivityFormPage /></Layout>} />
        <Route path="/requests/student-medal-request" element={<Layout><StudentMedalFormPage /></Layout>} />
        <Route path="/requests/student-development-permission" element={<Layout><StudentDevelopmentFormPage /></Layout>} />
        <Route path="/requests/:requestType" element={<Layout><ServiceRequestPage /></Layout>} />
        <Route path="/settings" element={<Layout><UserSettingsPage /></Layout>} />
        <Route path="/about" element={<Layout><AboutPage /></Layout>} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
