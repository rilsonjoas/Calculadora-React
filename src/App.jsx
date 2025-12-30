import { useState, useEffect } from "react";
import Button from "./components/Button";
import Input from "./components/Input";
import { Container, Content, Row } from "./styles";

function App() {
  const [inputValue, setInputValue] = useState("");
  const MAX_LENGTH = 50;
  const MAX_RESULT_LENGTH = 12;

  const isValidExpression = (expr) => {
    return /^[0-9+\-*/. ()]*$/.test(expr);
  };

  const calculate = (expr) => {
    try {
      if (!isValidExpression(expr)) return "Erro";
      const result = Function(`"use strict"; return (${expr})`)();
      
      if (typeof result === 'number') {
        if (!Number.isFinite(result)) return "Erro";
        const resultStr = String(result);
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
    if (label === "C") {
      handleClear();
      return;
    }

    if (label === "⌫") {
      handleBackspace();
      return;
    }

    if (label === "=") {
      if (inputValue.trim() === "") return;
      const result = calculate(inputValue);
      setInputValue(result);
      return;
    }

    if (inputValue.length >= MAX_LENGTH) {
      return;
    }

    const operators = ["+", "-", "*", "/"];
    const lastChar = inputValue.slice(-1);

    if (operators.includes(label)) {
      if (inputValue === "" && label === "-") {
        setInputValue(label);
        return;
      }
      if (operators.includes(lastChar)) {
        setInputValue((prev) => prev.slice(0, -1) + label);
        return;
      }
    }

    setInputValue((prev) => prev + label);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      const { key } = event;

      if (['Enter', 'Escape', 'Backspace'].includes(key) || 
          /^[0-9+\-*/.()]$/.test(key)) {
        event.preventDefault();
      }

      if (key === 'Enter') {
        handleButtonClick("=");
        return;
      }

      if (key === 'Escape') {
        handleClear();
        return;
      }

      if (key === 'Backspace') {
        handleBackspace();
        return;
      }

      if (/^[0-9+\-*/.()]$/.test(key)) {
        handleButtonClick(key);
        return;
      }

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
