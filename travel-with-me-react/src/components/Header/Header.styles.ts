import styled from 'styled-components';

export const HeaderContainer = styled.header`
  width: 100%;
  background: ${({ theme }) => theme.colors.white};
  box-shadow: ${({ theme }) => theme.shadows.small};
  position: sticky;
  top: 0;
  z-index: 1000;
`;

export const Navbar = styled.nav`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

export const NavList = styled.ul`
  display: flex;
  flex-direction: row;
  justify-content: space-around;
  align-items: center;
  height: 100px;
  list-style: none;
  margin: 0;
  padding: 0;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-direction: column;
    height: auto;
    gap: 10px;
    padding: 20px 0;
  }
`;

export const NavItem = styled.li`
  list-style: none;
  cursor: pointer;
  position: relative;

  &.capsule {
    border-radius: 18px;
    padding: 8px;
    transition: background-color 0.1s;

    &:hover {
      background-color: rgb(239, 237, 237);
    }
  }
`;

export const Logo = styled.img`
  height: 220px;
  width: 230px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    height: 120px;
    width: 130px;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    height: 70px;
    width: 80px;
  }
`;

export const Dropdown = styled.ul`
  display: none;
  position: absolute;
  width: 220px;
  height: auto;
  top: calc(100% + 10px);
  left: 50%;
  transform: translateX(-50%);
  background: rgb(253, 253, 245);
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 0;
  margin: 0;
  overflow: visible;
  list-style: none;
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
  z-index: 100;

  &.active {
    display: block;
  }

  &::before {
    content: "";
    position: absolute;
    top: -10px;
    left: 50%;
    transform: translateX(-50%);
    border-left: 8px solid transparent;
    border-right: 8px solid transparent;
    border-bottom: 10px solid rgb(253, 253, 245);
  }

  &::after {
    content: "";
    position: absolute;
    top: -12px;
    left: 50%;
    transform: translateX(-50%);
    border-left: 9px solid transparent;
    border-right: 9px solid transparent;
    border-bottom: 12px solid #ddd;
    z-index: -1;
  }

  li {
    padding: 10px 15px;
    margin: 0;
    list-style: none;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
    width: 100%;
    cursor: pointer;
    box-sizing: border-box;

    &:hover {
      background: rgb(239, 237, 237);
    }
  }
`;

export const AuthButtons = styled.div`
  display: flex;
  gap: 10px;

  button {
    border-radius: 30px;
    padding: 10px 20px;
    background-color: ${({ theme }) => theme.colors.primary};
    color: white;
    cursor: pointer;
    border: none;
    font-size: 14px;
    transition: background-color 0.2s;

    &:hover {
      background-color: rgba(8, 8, 40, 0.9);
    }
  }
`;

export const UserDashboard = styled.div`
  position: relative;
  display: flex;
  align-items: center;

  button {
    padding: 12px;
    border-radius: 80%;
    cursor: pointer;
    box-shadow: rgba(0, 0, 0, 0.2);
    color: ${({ theme }) => theme.colors.primary};
    font-size: 22px;
    background: none;
    border: none;
    transition: background-color 0.2s;

    &:hover {
      background-color: rgba(8, 8, 40, 0.1);
    }

    .fas {
      font-size: 20px;
    }
  }
`;

export const Tooltip = styled.span`
  visibility: hidden;
  opacity: 0;
  width: max-content;
  background-color: ${({ theme }) => theme.colors.primary};
  color: #fff;
  text-align: center;
  padding: 5px 10px;
  border-radius: 6px;
  position: absolute;
  top: 120%;
  left: 50%;
  transform: translateX(-50%);
  transition: opacity 0.3s;
  font-size: 14px;
  white-space: nowrap;
  z-index: 100;

  ${UserDashboard}:hover & {
    visibility: visible;
    opacity: 1;
  }
`;