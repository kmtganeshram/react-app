import { FaEye, FaEdit, FaDownload, FaTrash } from "react-icons/fa";
import "./Table.css";
function Table() {
    const table = [
        {
            ID: 'KD001',
            Name: 'Ankush',
            Email: 'ankush@gmail.com',
            Designation: 'ENGINEER',
            Department: 'IT',
            Status: 'ACTIVE',
            Actions: '...',
        },
         {
            ID: 'KD002',
            Name: 'Ankush',
            Email: 'ayush@gmail.com',
            Designation: 'HR_MANAGER',
            Department: 'HR',
            Status: 'ACTIVE',
            Actions: '...',
        },
         {
            ID: 'KD003',
            Name: 'Ram',
            Email: 'ram@gmail.com',
            Designation: 'HR_MANAGER',
            Department: 'HR',
            Status: 'ACTIVE',
            Actions: '...',
        },
        {
            ID: 'KD004',
            Name: 'Manoj',
            Email: 'manoj@gmail.com',
            Designation: 'ENGINEER',
            Department: 'IT',
            Status: 'ACTIVE',
            Actions: ' ',
        },
        {
            ID: 'KD005',
            Name: 'Ramesh',
            Email: 'Ramesh@gmail.com',
            Designation: 'ENGINEER',
            Department: 'IT',
            Status: 'ACTIVE',
            Actions: ' ',
        },
        {
            ID: 'KD006',
            Name: 'Anil',
            Email: 'anil@gmail.com',
            Designation: 'ENGINEER',
            Department: 'IT',
            Status: 'ACTIVE',
            Actions: '',
        },

    ];
    return (
        <table>
         <thead>
           <tr>
            <th>Corporate ID</th>
            <th>Name</th>
            <th>Designation</th>
            <th>Department</th>
            <th>Member Status</th>
            <th>Actions</th>
          </tr>
         </thead>
            <tbody>
                {table.map((row, index) => (
                    <tr key={index}>
                        <td>{row.ID}</td>
                        <td>
                            <div className="user-box">
                                <div className="user-name">{row.Name}</div>
                                <div className="user-email">{row.Email}</div>
                            </div>
                        </td>
                        <td><div className="Designation">{row.Designation}</div></td>
                        <td><div className="Department">{row.Department}</div></td>
                        <td><div className="Active">{row.Status}</div></td>
                        <td className="action-buttons">
                            <button className="actions"><FaEye /></button>
                            <button className="actions"><FaEdit /></button>
                            <button className="actions"><FaDownload /></button>
                            <button className="actions"><FaTrash /></button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

export default Table;