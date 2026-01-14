import { useNavigate } from 'react-router-dom';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

function Selection() {
  const navigate = useNavigate();

  const handleMachineSelect = (machineName) => {
    // Navigate to feedback form with machine name
    navigate('/feedbackform', { state: { machineName: machineName } });
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1
  };

  return (
    <div className="phone-container">
      <div className="selection-screen">
        <div className="logo">
          <h1>SELECT MACHINE</h1>
        </div>

        <Slider {...settings}>
          <div>
            <button 
              className="machine-button"
              onClick={() => handleMachineSelect('Machine 1')}
            >
              <img src="path/to/machine1.jpg" alt="Machine 1" className="machine-image" />
              <span className="machine-name">Machine 1</span>
            </button>
          </div>

          <div>
            <button
              className="machine-button" 
              onClick={() => handleMachineSelect('Machine 2')}
            >
              <img src="path/to/machine2.jpg" alt="Machine 2" className="machine-image" />
              <span className="machine-name">Machine 2</span>
            </button>
          </div>

          <div>
            <button
              className="machine-button"
              onClick={() => handleMachineSelect('Machine 3')} 
            >
              <img src="path/to/machine3.jpg" alt="Machine 3" className="machine-image" />
              <span className="machine-name">Machine 3</span>
            </button>
          </div>

          <div>
            <button
              className="machine-button"
              onClick={() => handleMachineSelect('Machine 4')}
            >
              <img src="path/to/machine4.jpg" alt="Machine 4" className="machine-image" />
              <span className="machine-name">Machine 4</span>
            </button>
          </div>
        </Slider>
      </div>
    </div>
  );
} 