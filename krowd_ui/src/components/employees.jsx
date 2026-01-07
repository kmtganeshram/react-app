import "./Employees.css";
import { FaUsers, FaUserCheck, FaBuilding } from "react-icons/fa";

function Employees() {
    const stats = [
  {
    className: "active0",
    spanClass: "span",
    number: "28",
    text: "TOTAL EMPLOYEES",
    icon: <FaUsers />
  },
  {
    className: "active0",
    spanClass: "span",
    number: "28 ",
    text: " ACTIVE EMPLOYEES",
    icon: <FaUserCheck />
  },
  {
    className: "active0",
    spanClass: "span",
    number: "2",
    text: "DEPARTMENTS",
    icon: <FaBuilding />
  },
];
    return (
        <>
        <div className="employees">
            {stats.map((item, index) => (
                <div key={index} className={item.className}>
                  
                    <span className={item.spanClass}>{item.icon}</span> 
                    <div className="number-item">
                    <div className="number">{item.number}</div>
                    <div className="text">{item.text}</div>
                    </div>

                </div>
    ))}
        </div>
        </>
    );
  }

export default Employees;