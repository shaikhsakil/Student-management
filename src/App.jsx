import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from "./pages/dashboard";
import Students from './pages/student';
import Teachers from './pages/teacher';
import AssignTeacher from './pages/classes/assignteacher';
import Classlist from './pages/classes/classlist';
import StudentAttendance from './pages/attendance/studentattendance';
import TeacherAttendance from './pages/attendance/teacherattendance';
import Examschedule from './pages/exam/examschedule';
import GradeReport from './pages/exam/gradereport';
import Invoice from './pages/fees/invoice';
import PaymentHistory from './pages/fees/paymenthistory'; 
import Notice from './pages/notice';
import Message from './pages/messages';
import AccountSettings from './pages/accountsetting';

function App() {

  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="students" element={<Students />} />
            <Route path="teachers" element={<Teachers />} />
            <Route path="/classes/class-list" element={<Classlist />} />
            <Route path="/classes/assign-teachers" element={<AssignTeacher />} />
            <Route path="/attendance/student-attendance" element={<StudentAttendance />} />
            <Route path="/attendance/teacher-attendance" element={<TeacherAttendance />} />
            <Route path="/exam/exam-schedule" element={<Examschedule />} />
            <Route path="/exam/grade-report" element={<GradeReport />} />
            <Route path="/fees/invoice" element={<Invoice />} />
            <Route path="/fees/payment-history" element={<PaymentHistory />} />
            <Route path="notice" element={<Notice />} />
            <Route path="message" element={<Message />} />
            <Route path="account-settings" element={<AccountSettings />} />
          </Route>
        </Routes>
      </Router>
    </>
  )
}

export default App
