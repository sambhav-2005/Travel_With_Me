import styled from 'styled-components';

export const FlightContainer = styled.div`
  max-width: 700px;
  margin: auto;
  padding: 20px;
  font-family: "Segoe UI", sans-serif;
  background: #f7f9fc;
  min-height: 100vh;
`;

export const SearchBox = styled.div`
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 6px 20px rgba(0,0,0,0.1);
  text-align: center;
  margin-bottom: 20px;
`;

export const Title = styled.h2`
  margin-bottom: 15px;
  color: #0077cc;
  font-size: 24px;
`;

export const FlightForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

export const FormRow = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    flex-direction: column;
  }
`;

export const Input = styled.input`
  flex: 1;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 0.2s;

  &:focus {
    outline: none;
    border-color: #0077cc;
  }
`;

export const SearchButton = styled.button`
  background: #0077cc;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.2s;
  min-width: 120px;

  &:hover {
    background: #005fa3;
  }
`;

export const Filters = styled.div`
  margin: 10px 0 20px;
  text-align: right;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;

  label {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.gray[700]};
  }
`;

export const SortSelect = styled.select`
  padding: 8px 12px;
  border-radius: 6px;
  border: 1px solid #ccc;
  background: white;
  font-size: 14px;
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: #0077cc;
  }
`;

export const Results = styled.div`
  display: grid;
  gap: 15px;
`;

export const FlightCard = styled.div`
  background: white;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: scale(1.02);
    box-shadow: 0 6px 16px rgba(0,0,0,0.12);
  }
`;

export const FlightRoute = styled.h3`
  margin: 0 0 8px;
  color: #0077cc;
  font-size: 18px;
`;

export const FlightTime = styled.p`
  margin: 5px 0;
  color: ${({ theme }) => theme.colors.gray[600]};
  font-size: 14px;
`;

export const FlightPrice = styled.p`
  margin: 5px 0 0;
  color: ${({ theme }) => theme.colors.gray[700]};
  font-size: 16px;
  font-weight: 600;
`;

export const NoResults = styled.p`
  text-align: center;
  color: #888;
  font-size: 16px;
  padding: 40px;
  background: white;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
`;