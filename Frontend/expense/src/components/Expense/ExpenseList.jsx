import React from 'react'
import { LuDownload } from 'react-icons/lu'
import expense from '../../pages/Dashboard/Expense.jsx'
import TransactionInfoCard from '../Cards/TransactionInfoCard.jsx';

const ExpenseList = ({transactions,onDelete,onDownload}) => {
  return (
    <div className=''>
      <div className='flex items-center justify-between'>
        <h5 className='text-lg'>All Expenses</h5>

        <button className='' onClick={onDownload}>
            <LuDownload className='text-base'/> DownLoad
        </button>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2'>
        { transactions?.map((expense)=>(
            <TransactionInfoCard
                key={expense._id}
                title={expense.category}
                icon={expense.icon}
                date={moment(expense.date).format("Do MMM YYYY")}
                amount={expense.amount}
                type="expense"
                onDelete={()=> onDelete(expense._id)}
            />
        ))}
      </div>
    </div>
  )
}

export default ExpenseList
