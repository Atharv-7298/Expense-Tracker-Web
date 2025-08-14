import React, { useEffect, useState } from 'react';
import {LuPlus} from 'react-icons/lu';


const ExpenseOverview = ({transactions,onExpenseIncome}) => {


    const [chartData,setChartData] = useState([]);

    useEffect(()=>{
        const result = prepareExpenseLineChartData(transactions);
        setChartData(result);

        return ()=>{};

    },[transactions]);

  return <div className='card'>
                <div className=''>
                <div className=''>
                    <h5>Expense Overview</h5>
                    <p className=''>
                        Track your spending trends over time and gain insights your money goes.
                    </p>
                </div>
                <button className='' onClick={onExpenseIncome}>
                    <LuPlus className=''/>
                    Add Expense
                </button>
            </div>

            <div className='mt-10'>
                <CustomLineChart data={chartData}/>
            </div>
        </div>
}

export default ExpenseOverview
