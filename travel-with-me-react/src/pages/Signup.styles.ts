import styled from 'styled-components';

export const SignupContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
  font-family: ${({ theme }) => theme.fonts.primary};
  font-optical-sizing: auto;
  font-weight: 800;
  font-style: normal;
`;

export const Logo = styled.img`
  height: 180px;
  width: 180px;
  max-width: 80vw;
  margin-bottom: 20px;
`;

export const Title = styled.h2`
  text-align: center;
  color: #333;
  font-size: 28px;
  margin-bottom: 20px;
`;

export const SuccessMessage = styled.div`
  display: block;
  color: ${({ theme }) => theme.colors.success};
  text-align: center;
  margin-bottom: 20px;
  background: #eaffea;
  padding: 10px 20px;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.colors.success};

  p {
    margin: 0;
    font-weight: 600;
  }
`;

export const SignupForm = styled.form`
  background-color: rgba(255, 255, 255, 0.95);
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  width: 100%;
  max-width: 440px;
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

export const Input = styled.input`
  width: 100%;
  padding: 12px;
  margin: 8px 0;
  box-sizing: border-box;
  border-radius: 8px;
  border: 1px solid #ccc;
  font-size: 16px;
  transition: border-color 0.2s, box-shadow 0.2s;

  &:focus {
    outline: none;
    border: 1px solid ${({ theme }) => theme.colors.secondary};
    box-shadow: 0 0 5px rgba(76, 175, 239, 0.5);
  }
`;

export const ErrorMessage = styled.small`
  color: ${({ theme }) => theme.colors.error};
  font-size: 12px;
  margin-top: -5px;
  display: block;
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
  margin-top: 10px;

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

export const Terms = styled.p`
  font-size: 13px;
  color: #555;
  text-align: center;
  margin-top: 20px;
  max-width: 440px;

  a {
    color: ${({ theme }) => theme.colors.success};
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
`;