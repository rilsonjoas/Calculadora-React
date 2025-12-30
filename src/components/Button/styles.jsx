import styled from "styled-components";

export const ButtonContainer = styled.button`
  flex: 1;
  min-width: 0;
  height: 64px;
  background-color: ${props => {
    // Botões de operadores em laranja
    if (['+', '-', '*', '/'].includes(props.children)) return '#e67e22';
    // Botão igual em verde
    if (props.children === '=') return '#27ae60';
    // Botão limpar (C) em vermelho suave — distinto mas próximo do tema
    if (props.children === 'C') return '#e74c3c';
    // Botão backspace em laranja-avermelhado — sinaliza ação de remoção
    if (props.children === '⌫') return '#d35400';
    // Números em cinza claro
    return '#95a5a6';
  }};
  border: none;
  border-radius: 12px;
  color: #ffffff;
  font-size: 24px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;
  box-shadow: 
    0 4px 0 ${props => {
      if (['+', '-', '*', '/'].includes(props.children)) return '#d35400';
      if (props.children === '=') return '#229954';
      if (props.children === 'C') return '#c0392b';
      if (props.children === '⌫') return '#b03a1f';
      return '#7f8c8d';
    }},
    0 6px 8px rgba(0, 0, 0, 0.2);
  position: relative;
  top: 0;

  &:hover {
    filter: brightness(1.1);
    transform: translateY(-1px);
    box-shadow: 
      0 5px 0 ${props => {
  if (['+', '-', '*', '/'].includes(props.children)) return '#d35400';
  if (props.children === '=') return '#229954';
  if (props.children === 'C') return '#c0392b';
  if (props.children === '⌫') return '#b03a1f';
  return '#7f8c8d';
      }},
      0 7px 10px rgba(0, 0, 0, 0.25);
  }

  &:active {
    transform: translateY(3px);
    box-shadow: 
      0 1px 0 ${props => {
  if (['+', '-', '*', '/'].includes(props.children)) return '#d35400';
  if (props.children === '=') return '#229954';
  if (props.children === 'C') return '#c0392b';
  if (props.children === '⌫') return '#b03a1f';
  return '#7f8c8d';
      }},
      0 2px 4px rgba(0, 0, 0, 0.2);
  }
  
  @media (max-width: 480px) {
    height: 56px;
    font-size: 20px;
  }
`;