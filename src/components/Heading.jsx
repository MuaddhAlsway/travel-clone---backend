import './Heading.css';
import travelVideo from '../assets/Travel.mp4';


function Heading() {
  return (
    <div className="videoContainer">
      <video 
        src={travelVideo} 
        autoPlay 
        muted 
        loop 
        playsInline
      ></video>

      <nav className="highlight">
        <h4>BETWEEN YOU AND THE WORLD IS TICKET</h4>
        <button>TAKE YOUR TICKET</button>
      </nav>
    </div>
  )
}

export default Heading