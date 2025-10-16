import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Login from './components/authentication/login.jsx';
import Register from './components/authentication/register.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import NotificationSystem from './utils/notification/notification.jsx';
import Dashboard from './components/dasboard/dashboard.jsx';
import DsaProblems from './components/dasboard/dsaproblems.jsx';
import Profile from './components/profile/profile.jsx';
import InstructionPage from './components/dasboard/instructionPage.jsx';

function App() {
  return (
    <BrowserRouter>
      <NotificationSystem />
      <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/dsaProblems' element={<DsaProblems />} />
        <Route path='/Profile' element={<Profile />} />
        <Route path='/Instruction' element={<InstructionPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
