import React from 'react' 
import { Row, Col } from 'react-bootstrap';
import { BookOpen, Certificate, GraduationCap, UsersThree } from "@phosphor-icons/react";
import './style.css';
import { BarChart } from '@mui/x-charts/BarChart';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar';
import {SquaresFour, MagicWand, Briefcase, DotsThreeOutline } from "@phosphor-icons/react";
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Link from '@mui/material/Link';
import { DataGrid } from '@mui/x-data-grid';
import Paper from '@mui/material/Paper';


const uData = [80, 80, 80, 80, 80, 80, 80];
const pData = [5, 12, 15, 13, 11, 10, 20];
const xLabels = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

const teacherpresentData = [50, 45, 58, 50, 57, 60, 59];
const teacherlateData = [12, 22, 13, 15, 9, 0, 7];
const teacherabsentData = [10, 15, 2, 10, 3, 0, 1];

const teacherLabels = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];




const columns = [
  { field: 'id', headerName: 'ID' , width: 200},
  { field: 'name', headerName: 'Name' , width: 300},
  { field: 'class', headerName: 'Class' , width: 200},
  { field: 'fees', headerName: 'Fees', width: 200},
  { field: 'rank', headerName: 'Rank', width: 200},
];

const rows = [
  { id: 1234567811, name: 'Jordan Nico', class: 'XII A', fees: 'Snow', rank: 'First' },
  { id: 1234567801, name: 'Karen Hope', class: 'XI B', fees: 'Snow', rank: 'First' },
  { id: 1234567501, name: 'Nadila Adja', class: 'VII C', fees: 'Snow', rank: 'First' },
  { id: 1234547231, name: 'James Brown', class: 'VI A', fees: 'Snow', rank: 'First' },
  { id: 1234567456, name: 'Dack Xarma', class: 'XII B', fees: 'Snow', rank: 'First' },
  { id: 1234567231, name: 'James Brown', class: 'VI A', fees: 'Snow', rank: 'First' },
  { id: 1234667456, name: 'Dack Xarma', class: 'XII B', fees: 'Snow', rank: 'First' },
  { id: 1234567911, name: 'Jordan Nico', class: 'XII A', fees: 'Snow', rank: 'First' },
  { id: 1234567101, name: 'Karen Hope', class: 'XI B', fees: 'Snow', rank: 'First' },
  { id: 1234567001, name: 'Nadila Adja', class: 'VII C', fees: 'Snow', rank: 'First' },
];

const paginationModel = { page: 0, pageSize: 5 };


const Dashboard = () => {
    const [anchorEl, setAnchorEl] = React.useState(null);
    const open = Boolean(anchorEl);
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };
  return (
    <div className='dashboard-body'>
        <Row>
            <Col lg={9}>                
                <Row>
                    <Col xxl={3} sm={6}>
                        <div className="card">
                            <div className="card-body">
                                <h4 className="mb-2">2000</h4>
                                <span className="text-gray-600">Total Students</span>
                                <div className="flex-between gap-8 mt-16">
                                    <span className="flex-shrink-0 w-48 h-48 flex-center rounded-circle bg-main-600 text-white text-2xl">
                                        <BookOpen /></span>
                                </div>
                            </div>
                        </div>
                    </Col>
                    <Col xxl={3} sm={6}>
                        <div className="card">
                            <div className="card-body">
                                <h4 className="mb-2">1800</h4>
                                <span className="text-gray-600">Active Students</span>
                                <div className="flex-between gap-8 mt-16">
                                    <span className="flex-shrink-0 w-48 h-48 flex-center rounded-circle bg-main-two-600 text-white text-2xl">
                                        <Certificate />
                                    </span>
                                </div>
                            </div>
                        </div>
                    </Col>
                    <Col xxl={3} sm={6}>
                        <div className="card">
                            <div className="card-body">
                                <h4 className="mb-2">1500</h4>
                                <span className="text-gray-600">Today's Attendance</span>
                                <div className="flex-between gap-8 mt-16">
                                    <span className="flex-shrink-0 w-48 h-48 flex-center rounded-circle bg-purple-600 text-white text-2xl"> 
                                        <GraduationCap /></span>
                                </div>
                            </div>
                        </div>
                    </Col>
                    <Col xxl={3} sm={6}>
                        <div className="card">
                            <div className="card-body">
                                <h4 className="mb-2">18k+</h4>
                                <span className="text-gray-600">Community Support</span>
                                <div className="flex-between gap-8 mt-16">
                                    <span className="flex-shrink-0 w-48 h-48 flex-center rounded-circle bg-warning-600 text-white text-2xl">
                                        <UsersThree /></span>
                                </div>
                            </div>
                        </div>
                    </Col>
                </Row>
                <Row>
                    <Col lg={6}>
                        <div className="card mt-24">
                            <div className="card-body">
                                <div className="mb-20 flex-between flex-wrap flex-col justify-items-start align-items-start gap-8">
                                    <h4 className="mb-0">Class-wise attendance</h4>
                                    <BarChart
                                    height={300}
                                    width={540}
                                    series={[
                                        { data: pData, label: 'Total Absent', id: 'pvId', stack: 'total' },
                                        { data: uData, label: 'Total students', id: 'uvId', stack: 'total' },
                                    ]}
                                    xAxis={[{ data: xLabels }]}
                                    yAxis={[{ width: 30 }]}
                                    />
                                </div>
                            </div>
                        </div>
                    </Col>
                    <Col lg={6}>
                        <div className="card mt-24">
                            <div className="card-body">
                                <div className="mb-20 flex-between flex-wrap flex-col justify-items-start align-items-start gap-8">
                                    <h4 className="mb-0">Teacher attendance</h4>
                                    <BarChart
                                        height={300}
                                        width={540}
                                        series={[
                                            { data: teacherpresentData, label: 'Present', stack: 'stack1' },
                                            { data: teacherlateData, label: 'Late', stack: 'stack1' },
                                            { data: teacherabsentData, label: 'Absent'},
                                        ]}
                                        xAxis={[{ data: teacherLabels }]}
                                        yAxis={[{ width: 50 }]}
                                        />
                                </div>
                            </div>
                        </div>
                    </Col>
                </Row>
                <Row>
                    <Col lg={12}>
                        <div className="card mt-24">
                            <div className='card-body'>
                                <div className="mb-20 flex-between flex-wrap flex-col justify-items-start align-items-start gap-8">
                                <h4 className="mb-0">Unpaid Student Intuition</h4>
                                <Paper sx={{ height: 400, width: '100%' }}>
                                <DataGrid
                                    rows={rows}
                                    columns={columns}
                                    initialState={{ pagination: { paginationModel } }}
                                    pageSizeOptions={[5, 10]}
                                    checkboxSelection
                                    sx={{ border: 0 }}
                                />
                                </Paper> 
                                </div>
                            </div>
                        </div>                                       
                    </Col>
                </Row>
            </Col>
            <Col lg={3}>
            <div className="card">
                <div className='card-body'>
                    <div className="mb-20 flex-between flex-wrap flex-col justify-items-start align-items-start gap-8">
                        <h4 className="mb-0">School Calendar</h4>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DateCalendar />
                        </LocalizationProvider>
                    </div>
                    <div className="">
                        <div className="mt-24 mb-24">
                            <div className="flex-align mb-8 gap-16">
                                <span className="text-sm text-gray-300 flex-shrink-0">Today</span>
                                <span className="border border-gray-50 border-dashed flex-grow-1"></span>
                            </div>
                            <div className="event-item bg-gray-50 rounded-8 p-16">
                                <div className=" flex-between gap-4">
                                    <div className="flex-align gap-8">
                                        <span className="icon d-flex w-44 h-44 bg-white rounded-8 flex-center text-2xl">
                                            <SquaresFour />
                                        </span>
                                        <div className="">
                                            <h6 className="mb-2">Element of design test</h6>
                                            <span className="">10:00 - 11:00 AM</span>
                                        </div>
                                    </div>
                                    <div className="dropdown flex-shrink-0">
                                        <Button
                                            id="basic-button1"
                                            aria-controls={open ? 'basic-menu' : undefined}
                                            aria-haspopup="true"
                                            aria-expanded={open ? 'true' : undefined}
                                            onClick={handleClick}
                                            className='text-gray-400 text-xl d-flex rounded-4 p-0 min-w-[10px]'
                                        >
                                            <DotsThreeOutline />
                                        </Button>
                                        <Menu
                                            id="basic-menu"
                                            anchorEl={anchorEl}
                                            open={open}
                                            onClose={handleClose}
                                            slotProps={{
                                            list: {
                                                'aria-labelledby': 'basic-button',
                                            },
                                            }}
                                        >                                                    
                                            <MenuItem onClick={handleClose}>Remove</MenuItem>
                                        </Menu>
                                        <div className="dropdown-menu dropdown-menu--md border-0 bg-transparent p-0">
                                            <div className="card border border-gray-100 rounded-12 box-shadow-custom">
                                                <div className="card-body p-12">
                                                    <div className="max-h-200 overflow-y-auto scroll-sm pe-8">
                                                        <ul>
                                                            <li className="mb-0">
                                                                <button type="button" className="delete-btn py-6 text-15 px-8 hover-bg-gray-50 text-gray-300 w-100 rounded-8 fw-normal text-xs d-block text-start hover-text-gray-600">
                                                                    <span className="text d-flex align-items-center gap-8"> <i class="ph ph-trash"></i> Remove</span>
                                                                </button>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>   
                                </div>
                            </div>
                            <div className="">
                                <div className="mt-24">
                                    <div className="flex-align mb-8 gap-16">
                                        <span className="text-sm text-gray-300 flex-shrink-0">Sat, Aug 24</span>
                                        <span className="border border-gray-50 border-dashed flex-grow-1"></span>
                                    </div>
                                    <div className="event-item bg-gray-50 rounded-8 p-16">
                                        <div className=" flex-between gap-4">
                                            <div className="flex-align gap-8">
                                                <span className="icon d-flex w-44 h-44 bg-white rounded-8 flex-center text-2xl">
                                                    <MagicWand />
                                                </span>
                                                <div className="">
                                                    <h6 className="mb-2">Design Principles test</h6>
                                                    <span className="">10:00 - 11:00 AM</span>
                                                </div>
                                            </div>
                                            <div className="dropdown flex-shrink-0">
                                                <Button
                                                    id="basic-button2"
                                                    aria-controls={open ? 'basic-menu' : undefined}
                                                    aria-haspopup="true"
                                                    aria-expanded={open ? 'true' : undefined}
                                                    onClick={handleClick}
                                                    className='text-gray-400 text-xl d-flex rounded-4 p-0 min-w-[10px]'
                                                >
                                                    <DotsThreeOutline />
                                                </Button>
                                                <Menu
                                                    id="basic-menu"
                                                    anchorEl={anchorEl}
                                                    open={open}
                                                    onClose={handleClose}
                                                    slotProps={{
                                                    list: {
                                                        'aria-labelledby': 'basic-button',
                                                    },
                                                    }}
                                                >                                                    
                                                    <MenuItem onClick={handleClose}>Remove</MenuItem>
                                                </Menu>
                                                <div className="dropdown-menu dropdown-menu--md border-0 bg-transparent p-0">
                                                    <div className="card border border-gray-100 rounded-12 box-shadow-custom">
                                                        <div className="card-body p-12">
                                                            <div className="max-h-200 overflow-y-auto scroll-sm pe-8">
                                                                <ul>
                                                                    <li className="mb-0">
                                                                        <button type="button" className="delete-btn py-6 text-15 px-8 hover-bg-gray-50 text-gray-300 w-100 rounded-8 fw-normal text-xs d-block text-start hover-text-gray-600">
                                                                            <span className="text d-flex align-items-center gap-8"> <i class="ph ph-trash"></i> Remove</span>
                                                                        </button>
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>   
                                        </div>
                                    </div>
                                            
                                    <div className="event-item bg-gray-50 rounded-8 p-16 mt-16">
                                        <div className=" flex-between gap-4">
                                            <div className="flex-align gap-8">
                                                <span className="icon d-flex w-44 h-44 bg-white rounded-8 flex-center text-2xl">
                                                    <Briefcase />
                                                </span>
                                                <div className="">
                                                    <h6 className="mb-2">Prepare Job Interview</h6>
                                                    <span className="">09:00 - 10:00 AM</span>
                                                </div>
                                            </div>
                                            <div className="dropdown flex-shrink-0">
                                                <Button
                                                    id="basic-button3"
                                                    aria-controls={open ? 'basic-menu' : undefined}
                                                    aria-haspopup="true"
                                                    aria-expanded={open ? 'true' : undefined}
                                                    onClick={handleClick}
                                                    className='text-gray-400 text-xl d-flex rounded-4 p-0 min-w-[10px]'
                                                >
                                                    <DotsThreeOutline />
                                                </Button>
                                                <Menu
                                                    id="basic-menu"
                                                    anchorEl={anchorEl}
                                                    open={open}
                                                    onClose={handleClose}
                                                    slotProps={{
                                                    list: {
                                                        'aria-labelledby': 'basic-button',
                                                    },
                                                    }}
                                                >                                                    
                                                    <MenuItem onClick={handleClose}>Remove</MenuItem>
                                                </Menu>
                                                <div className="dropdown-menu dropdown-menu--md border-0 bg-transparent p-0">
                                                    <div className="card border border-gray-100 rounded-12 box-shadow-custom">
                                                        <div className="card-body p-12">
                                                            <div className="max-h-200 overflow-y-auto scroll-sm pe-8">
                                                                <ul>
                                                                    <li className="mb-0">
                                                                        <button type="button" className="delete-btn py-6 text-15 px-8 hover-bg-gray-50 text-gray-300 w-100 rounded-8 fw-normal text-xs d-block text-start hover-text-gray-600">
                                                                            <span className="text d-flex align-items-center gap-8"> <i class="ph ph-trash"></i> Remove</span>
                                                                        </button>
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>   
                                        </div>
                                    </div>
                                </div>
                                <Link to="/" className="btn btn-main w-100 mt-24">All Events</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            </Col>
        </Row>
    </div>
  )
}

export default Dashboard
