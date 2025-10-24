import React from 'react';
import {
  FooterContainer,
  FooterContent,
  FooterLogo,
  FooterTitle,
  FooterLinks,
  FooterSocial,
  FooterBottom,
} from './Footer.styles';

const Footer: React.FC = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterLogo>
          <img src="/images/favicon-32x32.png" alt="Travel With Me Logo" width="50" height="50" />
          <FooterTitle>Travel With Me</FooterTitle>
        </FooterLogo>
        <FooterLinks>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a href="#privacy">Privacy Policy</a>
        </FooterLinks>
        <FooterSocial>
          <a href="#facebook" aria-label="Facebook">
            <i className="fab fa-facebook-f"></i>
          </a>
          <a href="#twitter" aria-label="Twitter">
            <i className="fab fa-twitter"></i>
          </a>
          <a href="#instagram" aria-label="Instagram">
            <i className="fab fa-instagram"></i>
          </a>
          <a href="#linkedin" aria-label="LinkedIn">
            <i className="fab fa-linkedin-in"></i>
          </a>
        </FooterSocial>
      </FooterContent>
      <FooterBottom>
        &copy; 2025 Travel With Me. All rights reserved.
      </FooterBottom>
    </FooterContainer>
  );
};

export default Footer;