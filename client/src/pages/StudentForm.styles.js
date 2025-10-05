import styled from 'styled-components';

const PRIMARY_RED = '#E30613';
const TEAL = '#2DC7D8';
const CARD_BG = '#ffffff';
const CARD_SHADOW = '0 10px 30px rgba(2,6,10,0.45)';
const TEXT_DARK = '#0b1320';
const MUTED = '#6b7280';

export const FormContainer = styled.div`
  background: ${CARD_BG};
  padding: 2rem;
  border-radius: 1rem;
  box-shadow: ${CARD_SHADOW};
  max-width: 880px;
  margin: 2rem auto;
  border-left: 6px solid rgba(227,6,19,0.08);
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: -40px;
    right: -120px;
    width: 260px;
    height: 260px;
    background: radial-gradient(circle at 35% 35%, rgba(227,6,19,0.08), rgba(45,199,216,0.05));
    transform: rotate(-20deg);
    border-radius: 50%;
    pointer-events: none;
  }
`;

export const Title = styled.h1`
  font-size: 1.6rem;
  font-weight: 800;
  color: ${TEXT_DARK};
  margin-bottom: 1.25rem;
  text-align: center;
`;

export const Form = styled.form`
  width: 100%;
  display: block;

  @media (min-width: 992px) {
    .row {
      display: flex;
      gap: 1rem;
    }
  }
`;

export const FormField = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 1rem;

  @media (min-width: 992px) {
    flex-direction: row;
  }

  @media (max-width: 991px) {
    flex-direction: column;
    align-items: stretch;
  }

  &:last-of-type {
    margin-bottom: 1.5rem;
  }
`;

export const Label = styled.label`
  width: 25%;
  color: ${MUTED};
  font-weight: 700;
  padding-right: 1rem;
  text-align: right;

  @media (max-width: 991px) {
    width: 100%;
    text-align: left;
    padding-right: 0;
    margin-bottom: 0.35rem;
  }
`;

export const Input = styled.input`
  flex: 1;
  border-radius: 0.6rem;
  padding: 0.7rem 0.9rem;
  border: 1px solid #e6e9ee;
  background: #fff;
  color: ${TEXT_DARK};
  font-size: 1rem;
  box-shadow: 0 6px 18px rgba(9,12,16,0.06);
  transition: box-shadow 160ms ease, border-color 160ms ease;

  &:focus {
    outline: none;
    border-color: ${TEAL};
    box-shadow: 0 0 0 6px rgba(45,199,216,0.08);
  }

  &:disabled {
    background: #f3f4f6;
    cursor: not-allowed;
  }
`;

export const ErrorMessage = styled.div`
  color: #b91c1c;
  text-align: center;
  margin: 0.5rem 0 1rem;
  font-weight: 700;
`;

export const ActionsContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.85rem;
  margin-top: 0.5rem;
`;

export const Button = styled.button`
  font-weight: 700;
  padding: 0.7rem 1.15rem;
  border-radius: 0.7rem;
  cursor: pointer;
  border: none;
  transition: transform 120ms ease, box-shadow 120ms ease;
  box-shadow: 0 6px 18px rgba(2,6,10,0.06);

  &:active { transform: translateY(1px); }
`;

export const CancelButton = styled(Button)`
  background: linear-gradient(180deg, #f3f4f6, #e9edf0);
  color: ${TEXT_DARK};
  border: 1px solid #d1d5db;

  &:hover {
    filter: brightness(0.98);
  }
`;

export const SaveButton = styled(Button)`
  background: linear-gradient(90deg, ${PRIMARY_RED}, #b60b0b);
  color: #fff;
  box-shadow: 0 8px 30px rgba(227,6,19,0.18);

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    box-shadow: none;
  }

  &:hover:not(:disabled) {
    transform: translateY(-1px);
  }
`;
