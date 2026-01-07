import logo from './assets/logo.jpg';
import Employees from './components/employees';

import Body from './components/body';
import Table from './components/table';

function App() {
  return (
    <>
    <div className="header">
    <div className='logo'>
      <img src={logo} alt="Logo" width="400px" height="100px" />
      </div>    


    <div className="sidebar">
      <h3 className="h3">Dashbord</h3>
      <h3 className="h3">Krowd Members</h3>
      <h3 className="h3">Payroll Management</h3>
      <h3 className="h3">Attendance Management</h3>
    </div>
    </div>

      <div className='body-container'> 
      <h2 className="krowd-title">Krowd Members Directory</h2>
      <div className='active'>28 Active</div>
      </div>
      <p className="subtitle">Manage your Krowd members and their information</p>      


    <Employees/>
    <div className="main-content">
      <Body/>
      <Table/>
    </div>
    </>
  );
}

export default App;
