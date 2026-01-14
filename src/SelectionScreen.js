import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import './SelectionScreen.css';

function SelectionScreen() {
  const navigate = useNavigate();
  const [selectedMachine, setSelectedMachine] = useState('');

  // Get machines from localStorage or use default list
  const getMachines = () => {
    const machines = localStorage.getItem('machines');
    return machines ? JSON.parse(machines) : [
      { id: '1', name: 'Budan Fully Automatic Espresso Machine', image: '/path/to/budan.jpg', price: '₹8,999' },
      { id: '2', name: 'Pigeon Brewster Coffee Maker', image: '/path/to/pigeon.jpg', price: '₹9,299' },
      { id: '3', name: 'AGARO Regency Espresso Machine', image: '/path/to/agaro.jpg', price: '₹9,499' },
      { id: '4', name: 'Wonderchef Regenta Coffee Maker', image: '/path/to/wonderchef.jpg', price: '₹9,299' },
      { id: '5', name: 'Regenta Automatic Coffee Maker', image: '/path/to/regenta.jpg', price: '₹9,199' }
    ];
  };

  const handleCreateMachine = () => {
    navigate('/create-machine');
  };

  const handleStartDemo = () => {
    if (selectedMachine) {
      navigate('/FeedbackForm', { state: { machineId: selectedMachine } });
    } else {
      alert('Please select a machine first');
    }
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: '0px',
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };

  return (
    <div className="selection-screen">
      <h2>Select Machine</h2>
      
      <div className="slider-container">
        <Slider {...settings}>
          {getMachines().map((machine) => (
            <div key={machine.id}>
              <div 
                className={`machine-slide ${selectedMachine === machine.id ? 'selected' : ''}`}
                onClick={() => setSelectedMachine(machine.id)}
              >
                <img 
                  src={machine.image} 
                  alt={machine.name} 
                  className="machine-image"
                />
                <div className="machine-info">
                  <h3>{machine.name}</h3>
                  <p className="price">{machine.price}</p>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      <div className="action-buttons">
        <button 
          className="create-button"
          onClick={handleCreateMachine}
        >
          Create New Machine
        </button>
        
        <button 
          className="start-demo-button"
          onClick={handleStartDemo}
          disabled={!selectedMachine}
        >
          Start Demo
        </button>
      </div>
    </div>
  );
}

export default SelectionScreen;

