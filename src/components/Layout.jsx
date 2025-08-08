import { Outlet } from 'react-router-dom';
import Sidebar from './sidebar/Sidebar';
import Navbar from './navbar';

const Layout = () => {
  return (
    <div>
      <Sidebar />
      <div className='dashboard-main-wrapper'>
        <Navbar />
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
