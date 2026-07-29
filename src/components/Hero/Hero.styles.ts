import styled from 'styled-components';

export const HeroContainer = styled.section`
  height: 500px;
  width: 1280px;
  max-width: 100%;
  background-color: ${({ theme }) => theme.colors.primary};
  color: white;
  border-radius: 20px;
  display: flex;
  justify-self: center;
  margin: 0 auto;
  cursor: pointer;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    width: 100%;
    flex-direction: column;
    height: auto;
    border-radius: 0;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    flex-direction: column;
    height: auto;
    border-radius: 0;
    width: 100%;
    padding: 0;
  }
`;

export const LeftSection = styled.div`
  height: 100%;
  min-width: 0;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  flex: 1 1 0;
  margin: 7px 55px 10px 5px;
  padding: 25px;
  position: relative;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    width: 100%;
    margin: 0;
    padding: 10px;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    margin: 0;
    padding: 5px 0;
    min-width: 0;
    box-sizing: border-box;
  }
`;

export const Slideshow = styled.div`
  width: 100%;
  height: 80%;
  position: relative;
  overflow: hidden;
  margin: auto;
  margin-left: 38px;
  border-radius: 10px;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.3);

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    width: 100%;
    margin-left: 0;
    margin-right: 0;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    width: 100%;
    height: 120px;
    margin-left: 0;
    margin-right: 0;
  }
`;

export const Slide = styled.div`
  width: 100%;
  height: 100%;
  position: absolute;
  display: none;

  &.active {
    display: block;
  }

  img {
    height: 100%;
    width: 100%;
    object-fit: cover;
  }
`;

export const MentionCapsule = styled.div`
  background-color: ${({ theme }) => theme.colors.primary};
  width: 80px;
  position: absolute;
  border-radius: 20px;
  justify-content: center;
  border: 1px solid white;
  padding: 6px;
  bottom: 78px;
  left: 70px;

  p {
    margin: 0;
    font-size: 14px;
    text-align: center;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    left: 5px;
    bottom: 10px;
    width: 40px;
    font-size: 0.8rem;
    padding: 3px;
  }
`;

export const Partition = styled.div`
  height: 440px;
  width: 0.1px;
  background-color: white;
  margin-top: 24px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: none;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    display: none;
  }
`;

export const RightSection = styled.div`
  height: 100%;
  min-width: 0;
  flex: 1 1 0;
  box-sizing: border-box;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    margin: 0;
    padding: 10px;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    margin: 0;
    padding: 5px;
  }
`;

export const Content = styled.div`
  height: 80%;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 35px;
  margin: 20px 0px;
  padding: 25px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    gap: 10px;
    margin: 0;
    padding: 5px 0;
    width: 100%;
  }
`;

export const Heading = styled.h1`
  width: 350px;
  font-size: 48px;
  margin: 10px;
  text-align: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: 28px;
    width: 100%;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 18px;
    width: 100%;
    margin: 0;
  }
`;

export const Description = styled.p`
  font-size: 18px;
  text-align: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 0.95rem;
  }
`;

export const BookButton = styled.button`
  padding: 10px 20px;
  border-radius: 20px;
  font-size: 18px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  background: white;
  color: ${({ theme }) => theme.colors.primary};
  border: none;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 1rem;
    padding: 8px 16px;
    border-radius: 14px;
  }
`;