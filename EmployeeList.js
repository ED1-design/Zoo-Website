import React from 'react';
import { EmployeeList } from '../data/EmployeeList'; 
import '../Styles/App.css'; 

const Employees = () => {
  return (
    <div className="employees-page">
      <h2>Employees 🧑‍💼💼</h2> 

      <table className="employees-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Position</th>
          </tr>
        </thead>
        <tbody>
          {EmployeeList.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.phone}</td>
              <td>{emp.position}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
};

export default Employees;