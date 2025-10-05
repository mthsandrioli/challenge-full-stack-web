import styled from 'styled-components';
import { Link } from 'react-router-dom';

const PRIMARY_RED = '#E30613';
const TEAL = '#2DC7D8';
const CARD_BG = '#ffffff';
const CARD_SHADOW = '0 10px 30px rgba(2,6,10,0.45)';
const TEXT_DARK = '#0b1320';

export const StudentListContainer = styled.div`
  background: ${CARD_BG};
  padding: 2rem;
  border-radius: 1rem;
  box-shadow: ${CARD_SHADOW};
  max-width: 1100px;
  margin: 2rem auto;
`;

export const Title = styled.h1`
  font-size: 1.6rem;
  font-weight: 800;
  color: ${TEXT_DARK};
  margin-bottom: 1.25rem;
  text-align: center;
`;

export const SearchContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  margin-bottom: 1.25rem;
  flex-wrap: wrap;
`;

export const SearchInput = styled.input`
  border: 1px solid #e6e9ee;
  border-radius: 0.6rem;
  padding: 0.55rem 0.9rem;
  width: 46%;
  font-size: 0.95rem;
  box-shadow: 0 6px 18px rgba(2,6,10,0.04);

  &:focus {
    outline: none;
    border-color: ${TEAL};
    box-shadow: 0 0 0 8px rgba(45,199,216,0.06);
  }

  @media (max-width: 820px) {
    width: 100%;
  }
`;

export const Button = styled.button`
  border-radius: 0.6rem;
  padding: 0.65rem 1rem;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  border: none;
  transition: transform 120ms ease;
`;

export const SearchButton = styled(Button)`
  background: linear-gradient(90deg, ${TEAL}, #20b2dd);
  color: white;

  &:hover { transform: translateY(-2px); }
`;

export const RegisterLink = styled(Link)`
  display: inline-block;
  background: linear-gradient(90deg, ${PRIMARY_RED}, #b60b0b);
  color: white;
  text-decoration: none;
  border-radius: 0.6rem;
  padding: 0.45rem 0.9rem;
  font-weight: 600;
  font-size: 0.9rem;
  vertical-align: middle;

  &:hover { transform: translateY(-2px); }
`;

export const TableContainer = styled.div`
  overflow-x: auto;
  margin-top: 1rem;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.95rem;
`;

export const TableHeader = styled.thead`
  background: linear-gradient(90deg, #0b1320, #0f1720);
  color: #fff;
`;

export const TableHeaderCell = styled.th`
  padding: 0.9rem 1.25rem;
  text-align: left;
  font-weight: 700;
  font-size: 0.95rem;
`;

export const TableBody = styled.tbody`
  color: ${TEXT_DARK};
  background: #fff;
`;

export const TableRow = styled.tr`
  border-bottom: 1px solid #eef2f5;

  &:hover {
    background: #f7fafc;
  }
`;

export const TableCell = styled.td`
  padding: 0.75rem 1.25rem;
  white-space: nowrap;
  vertical-align: middle;
  color: ${TEXT_DARK};

  &.actions { text-align: center; }
`;

export const ActionsContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 0.5rem;
`;

export const ActionLink = styled(Link)`
  background: linear-gradient(90deg, ${TEAL}, #20b2dd);
  color: white;
  text-decoration: none;
  border-radius: 0.5rem;
  padding: 0.4rem 0.8rem;
  font-weight: 600;
  font-size: 0.85rem;

  &:hover { transform: translateY(-2px); }
`;

export const ActionButton = styled.button`
  background: linear-gradient(90deg, ${PRIMARY_RED}, #b60b0b);
  color: white;
  border-radius: 0.5rem;
  padding: 0.4rem 0.8rem;
  font-weight: 600;
  font-size: 0.85rem;
  border: none;
  cursor: pointer;

  &:hover { transform: translateY(-2px); }
`;
