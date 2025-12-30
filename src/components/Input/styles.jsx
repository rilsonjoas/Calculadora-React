import styled from "styled-components";

export const InputContainer = styled.div`
  width: 100%;
  height: 90px;
  background-color: #1e2a38;
  border-radius: 12px;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  font-size: 32px;
  font-family: 'Segoe UI', sans-serif;
  box-shadow: 
    inset 0 2px 8px rgba(0, 0, 0, 0.4),
    inset 0 1px 2px rgba(0, 0, 0, 0.3);

  input {
    width: 100%;
    height: 100%;
    background-color: transparent;
    border: none;
    outline: none;
    text-align: right;
    padding: 0 20px;
    font-size: 32px;
    font-weight: 300;
    font-family: inherit;
    color: #ecf0f1;
    cursor: default;
    letter-spacing: 1px;
    
    &::placeholder {
      color: #7f8c8d;
      opacity: 0.5;
    }
  }
`;
