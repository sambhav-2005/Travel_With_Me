import styled from 'styled-components';

export const ModalOverlay = styled.div`
  display: flex;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.6);
  align-items: center;
  justify-content: center;
  z-index: 999;
`;

export const Modal = styled.div`
  background: #fff;
  padding: 2.5rem 2rem;
  border-radius: 12px;
  width: 90%;
  max-width: 400px;
  text-align: center;
  position: relative;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
  margin: 0;
`;

export const CloseButton = styled.button`
  position: absolute;
  top: 10px;
  right: 15px;
  font-size: 24px;
  cursor: pointer;
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.gray[500]};
  transition: color 0.2s;

  &:hover {
    color: ${({ theme }) => theme.colors.gray[700]};
  }
`;

export const Logo = styled.img`
  height: 200px;
  width: 200px;
  margin-bottom: 20px;
`;

export const Title = styled.h2`
  margin-top: 10px;
  margin-bottom: 15px;
  font-size: 25px;
  color: ${({ theme }) => theme.colors.gray[700]};
`;

export const GoogleButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  padding: 12px;
  margin: 10px 0;
  border-radius: 25px;
  border: 1px solid #ccc;
  background: #fff;
  cursor: pointer;
  font-size: 16px;
  transition: background-color 0.2s;

  &:hover {
    background-color: #f5f5f5;
  }
`;

export const EmailButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  padding: 12px;
  margin: 10px 0;
  border-radius: 25px;
  border: 1px solid #ccc;
  background: #fff;
  cursor: pointer;
  font-size: 16px;
  transition: background-color 0.2s;

  &:hover {
    background-color: #f5f5f5;
  }

  .fa-envelope {
    font-size: 18px;
  }
`;

export const LoginForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin: 20px 0;
  text-align: left;
`;

export const SignupForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 20px 0;
  text-align: left;
`;

export const Label = styled.label`
  font-weight: 600;
  color: ${({ theme }) => theme.colors.gray[700]};
  margin-bottom: 5px;
`;

export const Input = styled.input`
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #ccc;
  box-sizing: border-box;
  font-size: 16px;
  transition: border-color 0.2s, box-shadow 0.2s;

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.secondary};
    box-shadow: 0 0 5px rgba(76, 175, 239, 0.5);
  }
`;

export const LoginButton = styled.button`
  align-self: center;
  padding: 12px 30px;
  border-radius: 24px;
  background-color: ${({ theme }) => theme.colors.primary};
  color: white;
  border: none;
  cursor: pointer;
  font-size: 16px;
  transition: background-color 0.2s;

  &:hover:not(:disabled) {
    background-color: rgba(8, 8, 40, 0.9);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const SignupButton = styled.button`
  width: 100%;
  padding: 12px;
  background-color: ${({ theme }) => theme.colors.secondary};
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover:not(:disabled) {
    background-color: #3399dd;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const LoginLink = styled.button`
  text-align: center;
  display: block;
  margin-top: 10px;
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.secondary};
  cursor: pointer;
  text-decoration: underline;
  font-size: 14px;

  &:hover {
    color: #3399dd;
  }
`;

export const Message = styled.div`
  margin-top: 10px;
  font-size: 14px;
  text-align: center;
  min-height: 20px;
  transition: color 0.2s, background 0.2s;

  &.error {
    color: ${({ theme }) => theme.colors.error};
    background: #ffeaea;
    border-radius: 6px;
    padding: 6px 12px;
  }

  &.success {
    color: ${({ theme }) => theme.colors.success};
    background: #eaffea;
    border-radius: 6px;
    padding: 6px 12px;
  }
`;

export const Terms = styled.p`
  margin: 22px 0px 0px 0px;
  font-size: 14px;
  color: #555;
  line-height: 1.4;

  a {
    color: ${({ theme }) => theme.colors.success};
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
`;