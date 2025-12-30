import { InputContainer } from "./styles";

function Input({ placeholder = "", value, onChange, ...rest }) {
  // Renderiza um input real dentro do wrapper (styled.div)
  // Propagamos `...rest` para o elemento <input> para suportar readOnly, name, etc.
  return (
    <InputContainer>
      <input placeholder={placeholder} value={value} onChange={onChange} {...rest} />
    </InputContainer>
  );
}

export default Input;
