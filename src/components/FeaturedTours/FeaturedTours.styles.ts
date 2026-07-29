import styled from 'styled-components';

export const ToursContainer = styled.section`
  display: flex;
  flex-direction: column;
  margin: 14px;
  padding: 34px;
  align-items: center;
`;

export const MainTitle = styled.h1`
  font-size: 50px;
  font-weight: bolder;
  margin-bottom: 10px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: 32px;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 22px;
  }
`;

export const SubTitle = styled.h2`
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 30px;
  color: ${({ theme }) => theme.colors.gray[600]};
`;

export const TourCards = styled.div`
  display: flex;
  justify-content: center;
  padding: 34px;
  gap: 52px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-direction: column;
    gap: 24px;
    padding: 0;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    flex-direction: column;
    gap: 12px;
    padding: 0;
  }
`;

export const TourCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 450px;
  width: 360px;
  background-color: #fff;
  border-radius: 6px;
  box-shadow: 0 4px 24px rgba(8, 8, 40, 0.15);
  border: 1px solid #e0e0e0;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: pointer;

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.2);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    width: 100%;
    height: auto;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    width: 100%;
    height: auto;
    min-width: 0;
  }
`;

export const CardImage = styled.img`
  height: 300px;
  width: 360px;
  margin: 0;
  object-fit: cover;
  border-radius: 6px 6px 0 0;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    width: 100%;
    height: 180px;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    width: 100%;
    height: 100px;
  }
`;

export const CardContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 20px;
  width: 100%;
`;

export const InformationCapsules = styled.div`
  display: flex;
  margin: 0 0 20px 0;
  gap: 20px;
  justify-content: center;
`;

export const PriceCapsule = styled.div`
  background-color: ${({ theme }) => theme.colors.primary};
  color: white;
  font-size: 15px;
  border-radius: 5px;
  padding: 6px 12px;
  font-weight: 600;
`;

export const RateCapsule = styled.div`
  background-color: ${({ theme }) => theme.colors.primary};
  color: white;
  font-size: 15px;
  border-radius: 5px;
  padding: 6px 12px;
  font-weight: 600;

  .fas,
  .far {
    color: white;
    padding: 2px;
  }
`;

export const TourInformation = styled.div`
  width: 100%;
  text-align: center;
`;

export const TourDescription = styled.p`
  padding: 5px;
  font-size: 16px;
  line-height: 1.5;
  margin-bottom: 10px;
  color: ${({ theme }) => theme.colors.gray[600]};
`;

export const TourLocation = styled.p`
  padding: 5px;
  font-size: 15px;
  color: ${({ theme }) => theme.colors.gray[500]};
  font-weight: 500;
`;