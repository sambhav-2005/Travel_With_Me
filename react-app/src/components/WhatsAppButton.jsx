import './WhatsAppButton.css';

const WhatsAppButton = () => {
  return (
    <div className="whatsapp-wrapper">
      <div className="circular_btn">
        <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
      </div>
      <div className="whatsapp-message">WhatsApp Us</div>
    </div>
  );
};

export default WhatsAppButton;
