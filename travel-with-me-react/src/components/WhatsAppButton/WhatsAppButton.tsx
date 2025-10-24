import React from 'react';
import { WhatsAppWrapper, CircularButton, WhatsAppMessage } from './WhatsAppButton.styles';

const WhatsAppButton: React.FC = () => {
  const handleWhatsAppClick = () => {
    // You can customize this with your WhatsApp number
    window.open('https://wa.me/1234567890', '_blank');
  };

  return (
    <WhatsAppWrapper>
      <CircularButton onClick={handleWhatsAppClick}>
        <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
      </CircularButton>
      <WhatsAppMessage>WhatsApp Us</WhatsAppMessage>
    </WhatsAppWrapper>
  );
};

export default WhatsAppButton;