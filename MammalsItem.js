import React from 'react';

const MammalsItem = ({ name, info, img }) => {
    const seeMore = () => {
        alert(`More info about ${name}`);
    };

    return (
        <div className="card">
            <img src={img} alt={name} />
            <h3>{name}</h3>
            <p>{info}</p>
            <button onClick={seeMore}>See More</button>
        </div>
    );
};

export default MammalsItem;