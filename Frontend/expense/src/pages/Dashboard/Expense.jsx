import React, { useEffect } from 'react';
import {useUserAuth} from '../../hooks/useUserAuth.jsx';
import DashboardLayout from '../../components/layouts/DashboardLayout.jsx';
import { API_PATHS } from '../../utils/apiPaths.js';
import ExpenseOverview from '../../components/Expense/ExpenseOverview.jsx';
import ExpenseList from '../../components/Expense/ExpenseList.jsx';
import CustomLineChart from '../../components/Charts/CustomLineChart.jsx';
import AddExpenseForm from '../../components/Expense/ExpenseOverview.jsx';
import Modal from '../../components/Modal.jsx';
import { data } from 'react-router-dom';
import axiosInstance from '../../utils/axiosInstance.js';



const expense = () => {

  useUserAuth();

  const [openAddExpenseModal, setOpenAddExpenseModal] = useState(false);
  
  const [expenseData, setExpenseData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openDeleteAlert, setOpenDeleteAlert] = useState({
    show:false,
    data : null,
  });


    // Get All Expense Details
  const fetchExpenseDetails = async ()=> {
      if(loading) return;

      setLoading(true);

      try {
        const response = await axiosInstance.get(`${API_PATHS.EXPENSE.GET_ALL_EXPENSE}`);

        if(response.data){
          setExpenseData(response.data);
        }

      } catch (error) {
        console.log("something went wrong.Please try again.",error);
      } finally{
        setLoading(false);
      }
  }

  // Handle Add Expense
  const handleAddExpense = async (expense)=>{
    const {category,amount,date,icon} = expense;

    if(!category.trim()){
      toast.error("Category is required");
      return;
    }

    if(!amount || isNaN(amount) || Number(amount)<=0){
      toast.error("Amount should be greater than 0.");
      return;
    }

    if(!date){
      toast.error("Date is required");
      return;
    }

    try{
      await axiosInstance.post(API_PATHS.EXPENSE.ADD_EXPENSE,{
        category,
        amount,
        date,
        icon
      });

      setOpenAddExpenseModal(false);
      toast.success("Expense added successfully");
      fetchExpenseDetails();

    }catch(error){
      console.error(
        "Error adding expense:",
        error.response?.data?.message || error.message
      );
    }
  };

  // Delete Expense
  const deleteExpense = async (id)=>{
    try{
      await axiosInstance.delete(API_PATHS.EXPENSE.DELETE_EXPENSE(id));

      setOpenDeleteAlert({show:false,date:null});
      toast.success("Expense details deleted successfully");
      fetchExpenseDetails();

    }catch(error){
      console.error(
        "Error deleting expense:",
        error.response?.data?.message || error.message
      );
    }
  }

  // Download Expense Details
  const handleDownloadExpenseDetails = async ()=>{
    try{
      const response = await axiosInstance.get(
        API_PATHS.EXPENSE.DOWNLOAD_EXPENSE,
        {
          responseType : "blob",
        }
      );

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download","expense_details.xlsx");
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);

    }catch(error){
      console.error("Error downloading expense details:",error);
      toast.error("Failed to download expense details.Please try again");
    }
  };

  useEffect(()=>{
    fetchExpenseDetails();

    return ()=>{};
  },[]);

  return (
    <DashboardLayout activeMenu="Expense">
      <div className='my-5 mx-auto'>
        <div className='grid grid-cols-1 gap-6'>
          <div className=''>
            <ExpenseOverview
              transactions={expenseData}
              onExpenseIncome={()=>setOpenAddExpenseModal(true)}
            />
          </div>

          <ExpenseList
              transactions={expenseData}
              onDelete={(id)=> {
                setOpenDeleteAlert({show:true,data:id});
              }}
              onDownload={handleDownloadExpenseDetails}
          />
        </div>

        <Modal
          isOpen={openAddExpenseModal}
          onClose={()=> setOpenAddExpenseModal(false)}
          title="Add Expense"
        >
          <AddExpenseForm onAddExpense={handleAddExpense(false)}/>
        </Modal>

        <Modal
        isOpen={openDeleteAlert.show}
        onClose = {()=> setOpenDeleteAlert({show:false,data:null})}
        title = "Delete Expense"
      >
        <DeleteAlert
          content="are you sure you want to delete this Expense detail?"
          onDelete={()=> deleteExpense(openDeleteAlert.data)}
        />
      </Modal>
      </div>
    </DashboardLayout>
  )
}

export default expense

