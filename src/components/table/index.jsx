import { Row, Col } from 'react-bootstrap';
import { DataGrid } from '@mui/x-data-grid';
import Paper from '@mui/material/Paper';


const Table =()=>{
    const columns = [
  { field: 'id', headerName: 'Admission No' , width: 130},
  { field: 'roll_no', headerName: 'Roll No' , width: 90},
  { field: 'name', headerName: 'Name' , width: 200},
  { field: 'class', headerName: 'Class' , width: 80},
  { field: 'gender', headerName: 'Gender', width: 80},
  { field: 'dob', headerName: 'DOB', width: 100},
  { field: 'action', headerName: 'Action', width: 200},
];

const rows = [
  { id: 1234567801, roll_no: '3015', name: 'Sakil A', class: 'XII A', gender: 'M', dob: 'First', action: 'First'  },
  { id: 1234567802, roll_no: '3016', name: 'Sakil A', class: 'XII A', gender: 'M', dob: 'First', action: 'First'  },
  { id: 1234567803, roll_no: '3017', name: 'Sakil A', class: 'XII A', gender: 'M', dob: 'First', action: 'First'  },
  { id: 1234567804, roll_no: '3018', name: 'Sakil A', class: 'XII A', gender: 'M', dob: 'First', action: 'First'  },
  { id: 1234567805, roll_no: '3019', name: 'Sakil A', class: 'XII A', gender: 'M', dob: 'First', action: 'First'  },
  { id: 1234567806, roll_no: '3020', name: 'Sakil A', class: 'XII A', gender: 'M', dob: 'First', action: 'First'  },
  { id: 1234567807, roll_no: '3021', name: 'Sakil A', class: 'XII A', gender: 'M', dob: 'First', action: 'First'  },
  { id: 1234567808, roll_no: '3022', name: 'Sakil A', class: 'XII A', gender: 'M', dob: 'First', action: 'First'  },
  { id: 1234567809, roll_no: '3023', name: 'Sakil A', class: 'XII A', gender: 'M', dob: 'First', action: 'First'  },
  { id: 1234567810, roll_no: '3024', name: 'Sakil A', class: 'XII A', gender: 'M', dob: 'First', action: 'First'  },
  { id: 1234567811, roll_no: '3025', name: 'Sakil A', class: 'XII A', gender: 'M', dob: 'First', action: 'First'  },
  { id: 1234567812, roll_no: '3026', name: 'Sakil A', class: 'XII A', gender: 'M', dob: 'First', action: 'First'  },
  { id: 1234567813, roll_no: '3027', name: 'Sakil A', class: 'XII A', gender: 'M', dob: 'First', action: 'First'  },
  { id: 1234567814, roll_no: '3028', name: 'Sakil A', class: 'XII A', gender: 'M', dob: 'First', action: 'First'  },
  { id: 1234567815, roll_no: '3029', name: 'Sakil A', class: 'XII A', gender: 'M', dob: 'First', action: 'First'  },
  { id: 1234567816, roll_no: '3030', name: 'Sakil A', class: 'XII A', gender: 'M', dob: 'First', action: 'First'  },
  { id: 1234567817, roll_no: '3031', name: 'Sakil A', class: 'XII A', gender: 'M', dob: 'First', action: 'First'  },
  { id: 1234567818, roll_no: '3032', name: 'Sakil A', class: 'XII A', gender: 'M', dob: 'First', action: 'First'  },
  { id: 1234567819, roll_no: '3033', name: 'Sakil A', class: 'XII A', gender: 'M', dob: 'First', action: 'First'  },
  { id: 1234567820, roll_no: '3034', name: 'Sakil A', class: 'XII A', gender: 'M', dob: 'First', action: 'First'  },
  { id: 1234567821, roll_no: '3035', name: 'Sakil A', class: 'XII A', gender: 'M', dob: 'First', action: 'First'  },
  { id: 1234567822, roll_no: '3036', name: 'Sakil A', class: 'XII A', gender: 'M', dob: 'First', action: 'First'  },
];

const paginationModel = { page: 0, pageSize: 5 };
    return(        
        <>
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
        </>        
    )
}
export default Table;