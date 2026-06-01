import React from 'react';

const EmployeeItem = ({ name, role, department }) => {
    const seeMore = () => {
        alert(`More info about ${name}: ${role} in ${department}`);
    };

    return (
        <div className="card">
            <h3>{name}</h3>
            <p><strong>Role:</strong> {role}</p>
            <p><strong>Department:</strong> {department}</p>
            <button onClick={seeMore}>See More</button>
        </div>
    );
};

export default EmployeeItem;