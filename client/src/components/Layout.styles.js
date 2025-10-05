import styled from 'styled-components';
import { Link } from 'react-router-dom';

const PRIMARY_RED = '#E30613';
const TEAL = '#2DC7D8';
const BG_DARK_START = '#071018';
const BG_DARK_END = '#0f1a1d';
const TEXT_LIGHT = '#E6EEF4';
const MUTED = '#9AA6B2';

export const Container = styled.div`
  min-height: 100vh;
  display: flex;
  background: linear-gradient(180deg, ${BG_DARK_START} 0%, ${BG_DARK_END} 100%);
  color: ${TEXT_LIGHT};
  font-family: 'Poppins', Inter, system-ui, -apple-system, 'Segoe UI', Roboto, Arial;
`;

export const Sidebar = styled.aside`
  width: 18rem;
  background: rgba(6, 10, 13, 0.95);
  color: ${TEXT_LIGHT};
  display: flex;
  flex-direction: column;
  height: 100vh;
  position: sticky;
  top: 0;
  box-shadow: 4px 0 18px rgba(0,0,0,0.6);
  z-index: 40;
`;

export const SidebarHeader = styled.div`
  padding: 1.5rem 1.25rem;
  border-bottom: 1px solid rgba(255,255,255,0.04);
  display: flex;
  align-items: center;
  gap: 0.75rem;
  justify-content: center;
`;

export const SidebarTitle = styled.h1`
  font-size: 1.25rem;
  font-weight: 800;
  letter-spacing: 0.02em;
  color: ${TEXT_LIGHT};
  display: flex;
  align-items: center;
  gap: 0.5rem;

  span {
    color: ${PRIMARY_RED};
    font-weight: 900;
    font-size: 1.1rem;
  }
`;

export const SidebarNav = styled.nav`
  padding: 1rem 0.75rem;
  flex: 1;
  overflow: auto;
`;

export const SidebarNavTitle = styled.h2`
  font-size: 0.78rem;
  font-weight: 600;
  color: ${MUTED};
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin: 0 0 0.75rem 0;
  padding: 0 0.5rem;
`;

export const SidebarNavItem = styled.li`
  list-style: none;
  margin-bottom: 0.5rem;
`;

export const SidebarNavLink = styled(Link)`
  display: block;
  padding: 0.6rem 0.9rem;
  border-radius: 0.6rem;
  color: ${TEXT_LIGHT};
  text-decoration: none;
  font-weight: 600;
  transition: all 180ms ease;
  margin: 0 0.5rem;

  background: transparent;
  box-shadow: none;

  &:hover {
    background: rgba(255,255,255,0.03);
    transform: translateX(3px);
  }

  &.active {
    background: linear-gradient(90deg, rgba(227,6,19,0.12), rgba(45,199,216,0.03));
    color: ${TEXT_LIGHT};
    border-left: 4px solid ${PRIMARY_RED};
    padding-left: 0.6rem;
  }
`;

export const MainContent = styled.main`
  flex: 1;
  padding: 3rem 4rem;
  color: ${TEXT_LIGHT};
  min-height: 100vh;

  .page-inner {
    max-width: 1200px;
    margin: 0 auto;
  }

  background-image:
    radial-gradient(circle at 85% 10%, rgba(227,6,19,0.06) 0, rgba(227,6,19,0.00) 28%),
    radial-gradient(circle at 10% 90%, rgba(45,199,216,0.06) 0, rgba(45,199,216,0.00) 28%);
`;
