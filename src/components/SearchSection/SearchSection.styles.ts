import styled from 'styled-components';

export const SearchContainer = styled.section`
  width: 100%;
  text-align: center;
  margin: 0px 0px 50px;
  font-size: 20px;
  max-width: 1200px;
  margin: 0 auto 50px;
  padding: 0 20px;
`;

export const HeaderTitle = styled.h1`
  font-size: 55px;
  font-weight: bolder;
  margin: 20px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: 32px;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 22px;
    margin: 10px 0;
  }
`;

export const SearchChoices = styled.div`
  ul {
    display: flex;
    justify-content: center;
    margin: 10px 30px;
    padding: 30px 0px 0px 0px;
    gap: 30px;
    list-style: none;

    @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
      flex-direction: column;
      gap: 10px;
      margin: 0;
      padding: 10px 0 0 0;
    }
  }
`;

export const ChoiceItem = styled.li`
  list-style: none;
  margin: 0px 5px;
  padding: 0px 5px 4px;
  cursor: pointer;
  border-bottom: 1px solid transparent;
  transition: border-bottom 0.1s ease;

  &:hover {
    border-bottom: 1px solid ${({ theme }) => theme.colors.primary};
  }

  &.active {
    border-bottom: 1px solid ${({ theme }) => theme.colors.primary};
  }

  i {
    margin-right: 5px;
  }
`;

export const DefaultSearch = styled.div`
  position: relative;
  display: inline-block;
  max-width: 900px;
  margin: 24px auto;

  .fa-solid {
    position: absolute;
    top: 50%;
    left: 43px;
    transform: translateY(-50%);
    color: ${({ theme }) => theme.colors.primary};
    font-size: 18px;
    pointer-events: none;
  }
`;

export const SearchInput = styled.input`
  display: flex;
  width: 100%;
  box-sizing: border-box;
  padding: 16px 120px 12px 40px;
  border: 6px solid ${({ theme }) => theme.colors.primary};
  margin: 22px;
  border-radius: 64px;
  font-size: 17px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: 15px;
    padding: 12px 60px 10px 20px;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 13px;
    padding: 8px 40px 8px 10px;
    margin: 10px 0;
  }
`;

export const SearchButton = styled.button`
  position: absolute;
  right: -10px;
  top: 15%;
  height: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100px;
  padding: 20px;
  color: white;
  border-radius: 28px;
  background: ${({ theme }) => theme.colors.primary};
  border: none;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background: rgba(8, 8, 40, 0.9);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    width: 70px;
    padding: 10px;
    font-size: 13px;
  }
`;

export const FlightsSearch = styled.div`
  margin: 25px;
  display: flex;
  justify-content: center;

  form {
    display: flex;
    margin: 25px;
    gap: 14px;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;

    @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
      flex-direction: column;
      gap: 8px;
      margin: 10px 0;
    }
  }
`;

export const InputGroup = styled.div`
  display: flex;
  align-items: center;
  padding: 10px 20px;
  background-color: #f7f9fa;
  border: 1px solid #e0e4e6;
  border-radius: 50px;
  flex-grow: 1;
  max-width: 250px;

  i {
    color: ${({ theme }) => theme.colors.primary};
    margin-right: 8px;
  }

  input {
    border: none;
    background-color: transparent;
    width: 100%;
    font-size: 1rem;
    outline: none;
    color: #8c8c8c;
  }
`;

export const FixedText = styled.span`
  color: ${({ theme }) => theme.colors.primary};
  font-weight: bold;
  margin-right: 5px;
`;