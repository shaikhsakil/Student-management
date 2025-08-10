import { BarChart } from '@mui/x-charts/BarChart';
const BarchartTwo = () =>{
    const teacherpresentData = [50, 45, 58, 50, 57, 60, 59];
    const teacherlateData = [12, 22, 13, 15, 9, 0, 7];
    const teacherabsentData = [10, 15, 2, 10, 3, 0, 1];
    
    const teacherLabels = [
      'Mon',
        'Tues',
        'Wed',
        'Thu',
        'Fri',
        'Sat',
        'Sun',
    ];
    return(
        <>
        <div className="card mt-24">
            <div className="card-body">
                <h4 className="mb-20">Teacher attendance</h4>
                    <BarChart
                        height={300}
                        series={[
                            { data: teacherpresentData, label: 'Present', stack: 'stack1' },
                            { data: teacherlateData, label: 'Late', stack: 'stack1' },
                            { data: teacherabsentData, label: 'Absent'},
                        ]}
                        xAxis={[
                            {
                                scaleType: 'band',
                                data: teacherLabels ,
                                categoryGapRatio: 0.3,
                                barGapRatio: 0.2,
                              },
                        ]}
                        yAxis={[{ width: 50 }]}
                        />
                </div>
            </div>            
        </>
    )
}

export default BarchartTwo;