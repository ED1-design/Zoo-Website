import React, { useState } from 'react';
import '../Styles/Animals.css';

// Import -Data 
import { BirdsList } from '../data/BirdsList';
import { MammalsList } from '../data/MammalsList';

// Import Item Components 
import BirdsItem from '../Components/BirdsItem';
import MammalsItem from '../Components/MammalsItem';

const Animals = () => {
    const [activeSection, setActiveSection] = useState('birds');

    return (
        <div>
            <h1>Animals Section 🐾</h1>

            {/* Kabsat Tabdil */}
            <div className="buttons-container">
                <button onClick={() => setActiveSection('birds')}>Birds</button>
                <button onClick={() => setActiveSection('mammals')}>Mammals</button>
            </div>

            {/* Section Birds */}
            {activeSection === 'birds' && (
                <div id="birds" className="section">
                    {BirdsList.map((bird) => (
                        <BirdsItem 
                            key={bird.id} 
                            name={bird.name} 
                            info={bird.info} 
                            img={bird.img} 
                        />
                    ))}
                </div>
            )}

            {/* Section Mammals */}
            {activeSection === 'mammals' && (
                <div id="mammals" className="section">
                    {MammalsList.map((mammal) => (
                        <MammalsItem 
                            key={mammal.id} 
                            name={mammal.name} 
                            info={mammal.info} 
                            img={mammal.img} 
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Animals;