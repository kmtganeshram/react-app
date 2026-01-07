import { FiRefreshCw, FiUpload, FiFileText, FiDollarSign, FiCheckCircle, FiDownload, FiUserPlus } from 'react-icons/fi';
import "./Body.css";

function Body() {
  return (
    <div className="box">
            <h3 className="h3">All Employees</h3>

        <div className="btn-jsx">
            <button className="refresh"><FiRefreshCw className="icon" /> Refresh Data</button>
            <button className="upload"><FiUpload className="icon"/> Upload LOP</button>
            <button className="generate"><FiFileText className='icon' /> Generate Salary</button>
            <button className="payout"><FiDollarSign className="icon" /> Payout Approval</button>    
            <button className="approve"><FiCheckCircle className="icon"/> Approve Salary</button>
            <button className="download"><FiDownload className="icon"/> Download Salary</button>
            <button className="add"><FiUserPlus className="icon"/> Add Member</button>
        </div>
    </div>
  );
}

export default Body;
