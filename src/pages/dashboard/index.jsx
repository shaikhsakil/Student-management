import React from 'react' 
import { Row, Col } from 'react-bootstrap';
import './style.css';

import EventsList from '../../components/eventlist';
import Table from '../../components/table';
import Barchart from '../../components/chart/barchartone';
import BarchartTwo from '../../components/chart/barcharttwo';
import StatsRow from '../../components/card/StatRow';
import Calendar from '../../components/calendar';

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
                <StatsRow />
                <Row>
                    <Col lg={6}>
                        <Barchart />
                    </Col>
                    <Col lg={6}>
                        <BarchartTwo />
                    </Col>
                </Row>
                <Table/>
            </Col>
            <Col lg={3}>
            <div className="card">
                <div className='card-body'>
                    <div className="mb-20 flex-between flex-wrap flex-col justify-items-start align-items-start gap-8">
                        <h4 className="mb-0">School Calendar</h4>
                        <Calendar />
                    </div>
                    <EventsList />
                </div>
            </div>
            </Col>
        </Row>
    </div>
  )
}

export default Dashboard
