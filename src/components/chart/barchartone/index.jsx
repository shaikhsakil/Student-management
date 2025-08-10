import React from 'react'
import { BarChart } from '@mui/x-charts/BarChart';


const Barchart = () => {
    const uData = [80, 80, 80, 80, 80, 80, 80];
    const pData = [5, 12, 15, 13, 11, 10, 20];
    const xLabels = [
    'Mon',
    'Tues',
    'Wed',
    'Thu',
    'Fri',
    'Sat',
    'Sun',
    ];
  return (
    <>        
        <div className="card mt-24">
            <div className="card-body">                
                    <h4 className="mb-20">Class-wise attendance</h4>
                    <BarChart
                    height={300}
                    series={[
                        { data: pData, label: 'Total Absent', id: 'pvId', stack: 'total' },
                        { data: uData, label: 'Total students', id: 'uvId', stack: 'total' },
                    ]}
                    xAxis={[
                        {
                            data: xLabels ,
                            categoryGapRatio: 0.3,
                            barGapRatio: 0.2,
                          },
                    ]}
                    />
                </div>
            </div>
    </>
  )
}

export default Barchart
