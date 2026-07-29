import styled from 'styled-components';

export const DestinationsContainer = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 40px auto;
  max-width: 1350px;
  padding: 22px;
  box-sizing: border-box;
`;

export const Title = styled.h1`
  font-size: 32px;
  text-align: center;
  margin-bottom: 20px;
  width: 100%;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 22px;
  }
`;

export const SliderWindow = styled.div`
  width: 100%;
  overflow: hidden;
  position: relative;
`;

export const SliderContainer = styled.div`
  position: relative;
  width: 100%;
`;

export const SliderTrack = styled.div`
  display: flex;
  transition: transform 0.4s ease-in-out;
`;

export const ImageContainer = styled.div`
  position: relative;
  min-width: 250px;
  max-width: 280px;
  flex-shrink: 0;
  margin-right: 12px;
  margin-top: 22px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    min-width: 180px;
    max-width: 200px;
    height: 140px;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    min-width: 120px;
    max-width: 140px;
    height: 80px;
  }

  img {
    width: 100%;
    height: 250px;
    object-fit: cover;
    border-radius: 10px;
    cursor: pointer;
    transition: transform 0.2s;

    &:hover {
      transform: scale(1.05);
    }

    @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
      height: 140px;
    }

    @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
      height: 80px;
    }
  }
`;

export const DestinationCaption = styled.div`
  position: absolute;
  left: 0;
  bottom: 0;
  color: #fff;
  padding: 6px 12px;
  border-top-right-radius: 8px;
  font-size: 30px;
  font-weight: bolder;
  background: linear-gradient(45deg, rgba(0,0,0,0.7), transparent);

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 18px;
    padding: 4px 8px;
  }
`;

export const PrevButton = styled.button`
  position: absolute;
  top: 40%;
  left: 10px;
  transform: translateY(-50%);
  background-color: rgba(0, 0, 0, 0.5);
  border: none;
  color: white;
  font-size: 24px;
  cursor: pointer;
  z-index: 2;
  border-radius: 100%;
  padding: 10px;
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s;

  &:hover {
    background-color: rgba(0, 0, 0, 0.7);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    width: 40px;
    height: 40px;
    font-size: 18px;
  }
`;

export const NextButton = styled.button`
  position: absolute;
  top: 40%;
  right: 10px;
  transform: translateY(-50%);
  background-color: rgba(0, 0, 0, 0.5);
  border: none;
  color: white;
  font-size: 24px;
  cursor: pointer;
  z-index: 2;
  border-radius: 100%;
  padding: 10px;
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s;

  &:hover {
    background-color: rgba(0, 0, 0, 0.7);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    width: 40px;
    height: 40px;
    font-size: 18px;
  }
`;