import styled from 'styled-components';

export const WhatsAppWrapper = styled.div`
  position: fixed;
  bottom: 10px;
  right: 2px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  z-index: 1000;
`;

export const CircularButton = styled.button`
  height: 50px;
  width: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${({ theme }) => theme.colors.whatsapp};
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  cursor: pointer;
  z-index: 1000;
  border: none;
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: scale(1.1);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  }

  .fa-whatsapp {
    color: white;
    font-size: 28px;
  }
`;

export const WhatsAppMessage = styled.div`
  background: ${({ theme }) => theme.colors.whatsapp};
  color: white;
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 14px;
  margin-bottom: 30px;
  opacity: 0;
  transform: translateY(15px) scale(0.95);
  pointer-events: none;
  transition: all 0.3s ease;
  white-space: nowrap;

  ${WhatsAppWrapper}:hover & {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`;