import styled from 'styled-components';

export const DashboardContainer = styled.div`
  display: flex;
  height: 100vh;
  background: #f5f7fa;
`;

export const Sidebar = styled.aside`
  width: 220px;
  background: #2c3e50;
  color: white;
  padding: 20px;
  box-shadow: 2px 0 5px rgba(0, 0, 0, 0.1);

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    width: 200px;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    width: 100%;
    height: auto;
    padding: 15px;
  }
`;

export const SidebarTitle = styled.h2`
  margin: 0 0 20px;
  font-size: 22px;
  color: white;
`;

export const SidebarList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

export const SidebarItem = styled.li`
  margin: 15px 0;
  cursor: pointer;
  font-size: 16px;
  padding: 10px;
  border-radius: 8px;
  transition: background-color 0.2s;
  display: flex;
  align-items: center;
  gap: 10px;

  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }

  i {
    width: 20px;
    text-align: center;
  }
`;

export const MainContent = styled.main`
  flex: 1;
  padding: 20px;
  overflow-y: auto;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 15px;
  }
`;

export const DashboardHeader = styled.header`
  margin-bottom: 30px;

  h1 {
    font-size: 28px;
    color: ${({ theme }) => theme.colors.gray[700]};
    margin: 0;

    @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
      font-size: 24px;
    }
  }
`;

export const Cards = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
  margin-bottom: 40px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
    gap: 15px;
  }
`;

export const Card = styled.div`
  background: white;
  border-radius: 10px;
  padding: 20px;
  text-align: center;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0px 8px 20px rgba(0, 0, 0, 0.15);
  }
`;

export const CardIcon = styled.div`
  i {
    font-size: 40px;
    margin-bottom: 10px;
    color: ${({ theme }) => theme.colors.secondary};
  }
`;

export const CardTitle = styled.h3`
  margin: 10px 0;
  font-size: 20px;
  color: ${({ theme }) => theme.colors.gray[700]};
`;

export const CardDescription = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.gray[500]};
  line-height: 1.5;
`;

export const TravelHistory = styled.section`
  margin-top: 40px;
`;

export const HistoryTitle = styled.h2`
  font-size: 24px;
  margin-bottom: 20px;
  color: ${({ theme }) => theme.colors.gray[700]};
`;

export const HistoryList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
    gap: 15px;
  }
`;

export const HistoryCard = styled.div`
  background: white;
  display: flex;
  align-items: center;
  gap: 15px;
  border-radius: 10px;
  padding: 15px;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-2px);
  }
`;

export const HistoryImage = styled.img`
  width: 80px;
  height: 80px;
  border-radius: 8px;
  object-fit: cover;
`;

export const HistoryContent = styled.div`
  flex: 1;
`;

export const HistoryDestination = styled.h3`
  margin: 0;
  font-size: 18px;
  color: ${({ theme }) => theme.colors.gray[700]};
`;

export const HistoryDate = styled.p`
  margin: 5px 0 0;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.gray[500]};
`;