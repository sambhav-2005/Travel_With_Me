import styled from 'styled-components';

export const FooterContainer = styled.footer`
  background: #181818;
  color: #f3f3f3;
  padding: 40px 0 0 0;
  font-size: 1rem;
  margin-top: 40px;
`;

export const FooterContent = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-direction: column;
    gap: 24px;
    text-align: center;
  }
`;

export const FooterLogo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    justify-content: center;
  }
`;

export const FooterTitle = styled.span`
  font-size: 1.5rem;
  font-weight: bold;
`;

export const FooterLinks = styled.div`
  display: flex;
  gap: 24px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    justify-content: center;
    flex-wrap: wrap;
    gap: 16px;
  }

  a {
    color: #f3f3f3;
    text-decoration: none;
    transition: color 0.2s;

    &:hover {
      color: #ffd700;
    }
  }
`;

export const FooterSocial = styled.div`
  display: flex;
  gap: 16px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    justify-content: center;
  }

  a {
    color: #f3f3f3;
    font-size: 1.3rem;
    transition: color 0.2s;

    &:hover {
      color: #ffd700;
    }
  }
`;

export const FooterBottom = styled.div`
  text-align: center;
  padding: 18px 0 10px 0;
  font-size: 0.95rem;
  color: #bdbdbd;
  background: #151515;
  margin-top: 24px;
`;