import * as React from 'react';
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import { Link as RouterLink } from 'react-router-dom';
import Table from '../../components/table';


function handleClick(event) {
  event.preventDefault();
  console.info('You clicked a breadcrumb.');
}
const Student = () => {
  return (
    <div className="dashboard-body">
      <h4>Students List </h4>
      <div role="presentation" onClick={handleClick} className='breadcrumb-with-buttons mb-24 flex-between flex-wrap gap-8'>
        <Breadcrumbs aria-label="breadcrumb">
          <Link component={RouterLink} underline="hover" color="inherit" to="/">
            Home
          </Link>
          <Typography sx={{ color: 'text.primary' }}>Students</Typography>
        </Breadcrumbs>
      </div>
      <Table />
    </div>
  )
}

export default Student
