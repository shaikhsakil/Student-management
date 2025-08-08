import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { SquaresFour, Student, User, Books, CaretRight, Clipboard, Exam, CurrencyCircleDollar, ClipboardText, ChatDots, Gear } from "@phosphor-icons/react";
import './style.css';
import Logo from '../../assets/logo/logo.png';


const Sidebar = () => {
    const location = useLocation();
    const isActive = (path) => location.pathname === path;
    const [openDropdown, setOpenDropdown] = useState(null);
    const handleToggle = (menuKey) => {
        setOpenDropdown(prev => (prev === menuKey ? null : menuKey));
    };
  return (
    <aside className="sidebar">
        <Link to="/" className="sidebar__logo text-center p-20 position-sticky inset-block-start-0 bg-white w-100 z-1 pb-10 max-w-[250px]">
            <img src={Logo} alt="Logo" />
        </Link>
        <div className="sidebar-menu-wrapper overflow-y-auto scroll-sm">
            <div className="p-20 pt-10">
                <ul className="sidebar-menu">
                    <li className={`sidebar-menu__item ${isActive('/') ? 'activePage' : ''}`}>
                        <Link to="/" className="sidebar-menu__link">
                            <span className="icon"><SquaresFour /></span>
                            <span className="text">Dashboard</span>
                        </Link>
                    </li>
                    <li className={`sidebar-menu__item ${isActive('/students') ? 'activePage' : ''}`}>
                        <Link to="/students" className="sidebar-menu__link">
                            <span className="icon"><Student /></span>
                            <span className="text">Students</span>
                        </Link>
                    </li>
                    <li className={`sidebar-menu__item ${isActive('/teachers') ? 'activePage' : ''}`}>
                        <Link to="/teachers" className="sidebar-menu__link">
                            <span className="icon"><User /></span>
                            <span className="text">Teacher</span>
                        </Link>
                    </li>
                    <li className={`sidebar-menu__item has-dropdown ${openDropdown === 'classes' ? 'open activePage' : ''}`}>
                        <div className="sidebar-menu__link" onClick={() => handleToggle('classes')} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                            <span className="caret-dropdown"><CaretRight /></span>
                            <span className="icon"><Books /></span>
                            <span className="text" style={{ marginLeft: '8px' }}>Classes</span>
                        </div>

                        {openDropdown === 'classes' && (
                            <ul className="sidebar-submenu">
                            <li className="sidebar-submenu__item">
                                <Link to="/classes/class-list" className="sidebar-submenu__link">Class List</Link>
                            </li>
                            <li className="sidebar-submenu__item">
                                <Link to="/classes/assign-teachers" className="sidebar-submenu__link">Assign Teachers</Link>
                            </li>
                            </ul>
                        )}
                    </li> 
                    <li className={`sidebar-menu__item has-dropdown ${openDropdown === 'attendance' ? 'open activePage' : ''}`}>
                        <div className="sidebar-menu__link" onClick={() => handleToggle('attendance')} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                            <span className="caret-dropdown"><CaretRight /></span>
                            <span className="icon"><Clipboard /></span>
                            <span className="text" style={{ marginLeft: '8px' }}>Attendance</span>
                        </div>

                        {openDropdown === 'attendance' && (
                            <ul className="sidebar-submenu">
                            <li className="sidebar-submenu__item">
                                <Link to="/attendance/student-attendance" className="sidebar-submenu__link">Student Attendancet</Link>
                            </li>
                            <li className="sidebar-submenu__item">
                                <Link to="/attendance/teacher-attendance" className="sidebar-submenu__link">Teacher Attendance </Link>
                            </li>
                            </ul>
                        )}
                    </li>    
                    <li className={`sidebar-menu__item has-dropdown ${openDropdown === 'exam' ? 'open activePage' : ''}`}>
                        <div className="sidebar-menu__link" onClick={() => handleToggle('exam')} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                            <span className="caret-dropdown"><CaretRight /></span>
                            <span className="icon"><Exam /></span>
                            <span className="text" style={{ marginLeft: '8px' }}>Exams</span>
                        </div>

                        {openDropdown === 'exam' && (
                            <ul className="sidebar-submenu">
                            <li className="sidebar-submenu__item">
                                <Link to="/exam/exam-schedule" className="sidebar-submenu__link">Exam Schedule</Link>
                            </li>
                            <li className="sidebar-submenu__item">
                                <Link to="/exam/grade-report" className="sidebar-submenu__link">Grade Report</Link>
                            </li>
                            </ul>
                        )}
                    </li> 
                    <li className={`sidebar-menu__item has-dropdown ${openDropdown === 'fees' ? 'open activePage' : ''}`}>
                        <div className="sidebar-menu__link" onClick={() => handleToggle('fees')} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                            <span className="caret-dropdown"><CaretRight /></span>
                            <span className="icon"><CurrencyCircleDollar /></span>
                            <span className="text" style={{ marginLeft: '8px' }}>Fees</span>
                        </div>

                        {openDropdown === 'fees' && (
                            <ul className="sidebar-submenu">
                            <li className="sidebar-submenu__item">
                                <Link to="/fees/invoice" className="sidebar-submenu__link">Invoice</Link>
                            </li>
                            <li className="sidebar-submenu__item">
                                <Link to="/fees/payment-history" className="sidebar-submenu__link">Payment History</Link>
                            </li>
                            </ul>
                        )}
                    </li> 
                    <li className={`sidebar-menu__item ${isActive('/notice') ? 'activePage' : ''}`}>
                        <Link to="/notice" className="sidebar-menu__link">
                            <span className="icon"><ClipboardText /></span>
                            <span className="text">Notice</span>
                        </Link>
                    </li>   
                    <li className={`sidebar-menu__item ${isActive('/message') ? 'activePage' : ''}`}>
                        <Link to="/message" className="sidebar-menu__link">
                            <span className="icon"><ChatDots /></span>
                            <span className="text">Message</span>
                        </Link>
                    </li> 
                    <li className={`sidebar-menu__item ${isActive('/account-settings') ? 'activePage' : ''}`}>
                        <Link to="/account-settings" className="sidebar-menu__link">
                            <span className="icon"><Gear /></span>
                            <span className="text">Account Settings</span>
                        </Link>
                    </li>                 
                </ul>
            </div>
        </div>
    </aside>
  );
};

export default Sidebar;
