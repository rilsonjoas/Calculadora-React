import { useState, useEffect } from "react";
import Button from "./components/Button";
import Input from "./components/Input";
import { Container, Content, Row } from "./styles";

function App() {
  const [inputValue, setInputValue] = useState("");
  const MAX_LENGTH = 50; // Limite para prevenir overflow
  const MAX_RESULT_LENGTH = 12; // Limite de casas decimais no resultado

  // Valida expressão antes de avaliar: permite apenas dígitos, operadores e ponto
  const isValidExpression = (expr) => {
    return /^[0-9+\-*/. ()]*$/.test(expr);
  };

  const calculate = (expr) => {
    try {
      // Segurança: não executar se caracteres inválidos
      if (!isValidExpression(expr)) return "Erro";
      // Avaliar expressão com Function (mais seguro que eval quando validado)
      const result = Function(`"use strict"; return (${expr})`)();
      
      // Limitar casas decimais
      if (typeof result === 'number') {
        if (!Number.isFinite(result)) return "Erro";
        const resultStr = String(result);
        // Se número muito grande, usar notação científica
        if (resultStr.length > MAX_RESULT_LENGTH) {
          if (resultStr.includes('.')) {
            return result.toFixed(Math.max(0, MAX_RESULT_LENGTH - resultStr.split('.')[0].length - 1));
          }
          return result.toExponential(4);
        }
        return resultStr;
      }
      
      return String(result);
    } catch (e) {
      console.error(e);
      return "Erro";
    }
  };

  const handleBackspace = () => {
    setInputValue((prev) => prev.slice(0, -1));
  };

  const handleClear = () => {
    setInputValue("");
  };

  const handleCopy = async () => {
    if (inputValue) {
      try {
        await navigator.clipboard.writeText(inputValue);
        // Feedback visual: piscar o display
        const inputEl = document.querySelector('input');
        if (inputEl) {
          inputEl.style.opacity = '0.5';
          setTimeout(() => { inputEl.style.opacity = '1'; }, 150);
        }
      } catch (err) {
        console.error('Erro ao copiar:', err);
      }
    }
  };

  const handleButtonClick = (label) => {
    // Limpar totalmente
    if (label === "C") {
      handleClear();
      return;
    }

    // Backspace - deletar último caractere
    if (label === "⌫") {
      handleBackspace();
      return;
    }

    // Calcular resultado
    if (label === "=") {
      if (inputValue.trim() === "") return;
      const result = calculate(inputValue);
      setInputValue(result);
      return;
    }

    // Prevenir overflow: limitar tamanho da expressão
    if (inputValue.length >= MAX_LENGTH) {
      return;
    }

    // Concatenar números e operadores
    // Evitar múltiplos operadores consecutivos (ex: ++, --, **, //)
    const operators = ["+", "-", "*", "/"];
    const lastChar = inputValue.slice(-1);

    if (operators.includes(label)) {
      // Se input vazio e operador for '-', permitir (número negativo)
      if (inputValue === "" && label === "-") {
        setInputValue(label);
        return;
      }
      // Substituir operador anterior por novo operador
      if (operators.includes(lastChar)) {
        setInputValue((prev) => prev.slice(0, -1) + label);
        return;
      }
    }

    // Concatenar normalmente
    setInputValue((prev) => prev + label);
  };

  // Suporte a teclado físico
  useEffect(() => {
    const handleKeyDown = (event) => {
      const { key } = event;

      // Prevenir ação padrão para teclas que vamos usar
      if (['Enter', 'Escape', 'Backspace'].includes(key) || 
          /^[0-9+\-*/.()]$/.test(key)) {
        event.preventDefault();
      }

      // Enter para calcular
      if (key === 'Enter') {
        handleButtonClick("=");
        return;
      }

      // Escape para limpar
      if (key === 'Escape') {
        handleClear();
        return;
      }

      // Backspace para deletar
      if (key === 'Backspace') {
        handleBackspace();
        return;
      }

      // Números e operadores válidos
      if (/^[0-9+\-*/.()]$/.test(key)) {
        handleButtonClick(key);
        return;
      }

      // Ctrl+C ou Cmd+C para copiar
      if ((event.ctrlKey || event.metaKey) && key === 'c') {
        event.preventDefault();
        handleCopy();
        return;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputValue]);

  return (
    <Container>
      <Content>
        <Input 
          placeholder="0" 
          value={inputValue} 
          readOnly 
          onClick={handleCopy}
          title="Clique para copiar"
          style={{ cursor: 'pointer' }}
        />
        <Row>
          <Button label="C" onClick={() => handleButtonClick("C")} />
          <Button label="⌫" onClick={() => handleButtonClick("⌫")} />
          <Button label="(" onClick={() => handleButtonClick("(")} />
          <Button label=")" onClick={() => handleButtonClick(")")} />
        </Row>
        <Row>
          <Button label="7" onClick={() => handleButtonClick("7")} />
          <Button label="8" onClick={() => handleButtonClick("8")} />
          <Button label="9" onClick={() => handleButtonClick("9")} />
          <Button label="/" onClick={() => handleButtonClick("/")} />
        </Row>
        <Row>
          <Button label="4" onClick={() => handleButtonClick("4")} />
          <Button label="5" onClick={() => handleButtonClick("5")} />
          <Button label="6" onClick={() => handleButtonClick("6")} />
          <Button label="*" onClick={() => handleButtonClick("*")} />
        </Row>
        <Row>
          <Button label="1" onClick={() => handleButtonClick("1")} />
          <Button label="2" onClick={() => handleButtonClick("2")} />
          <Button label="3" onClick={() => handleButtonClick("3")} />
          <Button label="-" onClick={() => handleButtonClick("-")} />
        </Row>
        <Row>
          <Button label="0" onClick={() => handleButtonClick("0")} />
          <Button label="." onClick={() => handleButtonClick(".")} />
          <Button label="=" onClick={() => handleButtonClick("=")} />
          <Button label="+" onClick={() => handleButtonClick("+")} />
        </Row>
      </Content>
    </Container>
  );
}

export default App;

function App() {
  const [inputValue, setInputValue] = useState("");
  const MAX_LENGTH = 50; // Limite para prevenir overflow
  const MAX_RESULT_LENGTH = 12; // Limite de casas decimais no resultado

  // Valida expressão antes de avaliar: permite apenas dígitos, operadores e ponto
  const isValidExpression = (expr) => {
    return /^[0-9+\-*/. ()]*$/.test(expr);
  };

  const calculate = (expr) => {
    try {
      // Segurança: não executar se caracteres inválidos
      if (!isValidExpression(expr)) return "Erro";
      // Avaliar expressão com Function (mais seguro que eval quando validado)
      const result = Function(`"use strict"; return (${expr})`)();
      
      // Limitar casas decimais
      if (typeof result === 'number') {
        if (!Number.isFinite(result)) return "Erro";
        const resultStr = String(result);
        // Se número muito grande, usar notação científica
        if (resultStr.length > MAX_RESULT_LENGTH) {
          if (resultStr.includes('.')) {
            return result.toFixed(Math.max(0, MAX_RESULT_LENGTH - resultStr.split('.')[0].length - 1));
          }
          return result.toExponential(4);
        }
        return resultStr;
      }
      
      return String(result);
    } catch (e) {
      console.error(e);
      return "Erro";
    }
  };

  const handleBackspace = useCallback(() => {
    setInputValue((prev) => prev.slice(0, -1));
  }, []);

  const handleClear = useCallback(() => {
    setInputValue("");
  }, []);

  const handleCopy = useCallback(async () => {
    if (inputValue) {
      try {
        await navigator.clipboard.writeText(inputValue);
        // Feedback visual: piscar o display
        const inputEl = document.querySelector('input');
        if (inputEl) {
          inputEl.style.opacity = '0.5';
          setTimeout(() => { inputEl.style.opacity = '1'; }, 150);
        }
      } catch (err) {
        console.error('Erro ao copiar:', err);
      }
    }
  }, [inputValue]);

  const handleButtonClick = useCallback((label) => {
    // Limpar totalmente
    if (label === "C") {
      handleClear();
      return;
    }

    // Backspace - deletar último caractere
    if (label === "⌫") {
      handleBackspace();
      return;
    }

    // Calcular resultado
    if (label === "=") {
      if (inputValue.trim() === "") return;
      const result = calculate(inputValue);
      setInputValue(result);
      return;
    }

    // Prevenir overflow: limitar tamanho da expressão
    if (inputValue.length >= MAX_LENGTH) {
      return;
    }

    // Concatenar números e operadores
    // Evitar múltiplos operadores consecutivos (ex: ++, --, **, //)
    const operators = ["+", "-", "*", "/"];
    const lastChar = inputValue.slice(-1);

    if (operators.includes(label)) {
      // Se input vazio e operador for '-', permitir (número negativo)
      if (inputValue === "" && label === "-") {
        setInputValue(label);
        return;
      }
      // Substituir operador anterior por novo operador
      if (operators.includes(lastChar)) {
        setInputValue((prev) => prev.slice(0, -1) + label);
        return;
      }
    }

    // Concatenar normalmente
    setInputValue((prev) => prev + label);
  }, [inputValue, handleBackspace, handleClear, calculate, MAX_LENGTH]);

  // Suporte a teclado físico
  useEffect(() => {
    const handleKeyDown = (event) => {
      const { key } = event;

      // Prevenir ação padrão para teclas que vamos usar
      if (['Enter', 'Escape', 'Backspace'].includes(key) || 
          /^[0-9+\-*/.()]$/.test(key)) {
        event.preventDefault();
      }

      // Enter para calcular
      if (key === 'Enter') {
        handleButtonClick("=");
        return;
      }

      // Escape para limpar
      if (key === 'Escape') {
        handleClear();
        return;
      }

      // Backspace para deletar
      if (key === 'Backspace') {
        handleBackspace();
        return;
      }

      // Números e operadores válidos
      if (/^[0-9+\-*/.()]$/.test(key)) {
        handleButtonClick(key);
        return;
      }

      // Ctrl+C ou Cmd+C para copiar
      if ((event.ctrlKey || event.metaKey) && key === 'c') {
        event.preventDefault();
        handleCopy();
        return;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inputValue, handleButtonClick, handleBackspace, handleClear, handleCopy]);

  return (
    <Container>
      <Content>
        <Input 
          placeholder="0" 
          value={inputValue} 
          readOnly 
          onClick={handleCopy}
          title="Clique para copiar"
          style={{ cursor: 'pointer' }}
        />
        <Row>
          <Button label="C" onClick={() => handleButtonClick("C")} />
          <Button label="⌫" onClick={() => handleButtonClick("⌫")} />
          <Button label="(" onClick={() => handleButtonClick("(")} />
          <Button label=")" onClick={() => handleButtonClick(")")} />
        </Row>
        <Row>
          <Button label="7" onClick={() => handleButtonClick("7")} />
          <Button label="8" onClick={() => handleButtonClick("8")} />
          <Button label="9" onClick={() => handleButtonClick("9")} />
          <Button label="/" onClick={() => handleButtonClick("/")} />
        </Row>
        <Row>
          <Button label="4" onClick={() => handleButtonClick("4")} />
          <Button label="5" onClick={() => handleButtonClick("5")} />
          <Button label="6" onClick={() => handleButtonClick("6")} />
          <Button label="*" onClick={() => handleButtonClick("*")} />
        </Row>
        <Row>
          <Button label="1" onClick={() => handleButtonClick("1")} />
          <Button label="2" onClick={() => handleButtonClick("2")} />
          <Button label="3" onClick={() => handleButtonClick("3")} />
          <Button label="-" onClick={() => handleButtonClick("-")} />
        </Row>
        <Row>
          <Button label="0" onClick={() => handleButtonClick("0")} />
          <Button label="." onClick={() => handleButtonClick(".")} />
          <Button label="=" onClick={() => handleButtonClick("=")} />
          <Button label="+" onClick={() => handleButtonClick("+")} />
        </Row>
      </Content>
    </Container>
  );
}

export default App;
