import { useState, useEffect } from 'react';
import Button from './Button';
import Display from './Display';
import History from './History';

const Calculator = () => {
  const [current, setCurrent] = useState('');
  const [previous, setPrevious] = useState('');
  const [operation, setOperation] = useState('');
  const [result, setResult] = useState('');
  const [history, setHistory] = useState([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [displayAnimation, setDisplayAnimation] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false); // Light por defecto

  // Toggle Dark Mode (solo afecta la calculadora)
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  // ===================== FUNCIONES DE CÁLCULO =====================
  const handleNumber = (num) => {
    if (num === '.' && current.includes('.')) return;
    if (current.length > 12) return;
    
    setCurrent(current + num);
    setDisplayAnimation('pulse');
    setTimeout(() => setDisplayAnimation(''), 200);
  };

  const handleOperator = (op) => {
    if (!current) {
      if (previous) setOperation(op);
      return;
    }
    if (previous && current) calculate(true);
    else {
      setPrevious(current);
      setOperation(op);
      setCurrent('');
    }
  };

  const calculate = (chain = false) => {
    if (!previous || !current || !operation) return;

    let computation;
    const prev = parseFloat(previous);
    const curr = parseFloat(current);

    switch (operation) {
      case '+': computation = prev + curr; break;
      case '-': computation = prev - curr; break;
      case '×': computation = prev * curr; break;
      case '÷':
        if (curr === 0) {
          alert("¡No se puede dividir entre cero! ✨");
          clearAll();
          return;
        }
        computation = prev / curr; 
        break;
      default: return;
    }

    const finalResult = parseFloat(computation.toFixed(8));
    const expression = `${previous} ${operation} ${current}`;

    setHistory(prevHistory => [{
      expression, result: finalResult, full: `${expression} = ${finalResult}`
    }, ...prevHistory].slice(0, 12));

    setResult(finalResult);
    setCurrent(finalResult.toString());
    setPrevious(chain ? finalResult.toString() : '');
    setOperation(chain ? operation : '');

    setDisplayAnimation('result-pop');
    setTimeout(() => setDisplayAnimation(''), 600);
  };

  const handleEquals = () => current && previous && calculate();
  const clearAll = () => {
    setCurrent(''); setPrevious(''); setOperation(''); setResult('');
    setDisplayAnimation('clear');
    setTimeout(() => setDisplayAnimation(''), 300);
  };
  const deleteLast = () => current && setCurrent(current.slice(0, -1));
  const toggleSign = () => current && setCurrent((parseFloat(current) * -1).toString());
  const percentage = () => current && setCurrent((parseFloat(current) / 100).toString());

  const loadFromHistory = (item) => {
    setCurrent(item.result.toString());
    setPrevious(''); setOperation(''); setResult('');
    setIsHistoryOpen(false);
    setDisplayAnimation('history-load');
    setTimeout(() => setDisplayAnimation(''), 800);
  };

  const clearHistory = () => window.confirm("¿Eliminar todo el historial?") && setHistory([]);

  // Keyboard
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Enter' || e.key === '=') handleEquals();
      if (e.key === 'Backspace') deleteLast();
      if (e.key === 'Escape') clearAll();
      if (e.key === '%') percentage();
      if (!isNaN(e.key) || e.key === '.') handleNumber(e.key);
      
      const opMap = { '+': '+', '-': '-', '*': '×', '/': '÷' };
      if (opMap[e.key]) handleOperator(opMap[e.key]);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [current, previous, operation]);

  return (
    <div className={`calculator-container ${isDarkMode ? 'dark' : ''}`}>
      {/* Toggle Dark Mode */}
      {/*<button onClick={toggleDarkMode} className="theme-toggle">
        {isDarkMode ? '☀️' : '🌙'}
      </button>*/}

      <Display 
        current={current} 
        previous={previous} 
        result={result} 
        operation={operation}
        animationClass={displayAnimation}
      />

      <div className="buttons-grid">
        <Button onClick={clearAll} className="top-btn" type="operator">AC 🧼</Button>
        <Button onClick={toggleSign} className="top-btn" type="operator">+/-</Button>
        <Button onClick={percentage} className="top-btn" type="operator">%</Button>
        <Button onClick={() => setIsHistoryOpen(!isHistoryOpen)} className="top-btn history-btn" type="operator">🕘</Button>

        <Button onClick={() => handleNumber('7')}>7</Button>
        <Button onClick={() => handleNumber('8')}>8</Button>
        <Button onClick={() => handleNumber('9')}>9</Button>
        <Button onClick={() => handleOperator('÷')} className="operator">÷</Button>

        <Button onClick={() => handleNumber('4')}>4</Button>
        <Button onClick={() => handleNumber('5')}>5</Button>
        <Button onClick={() => handleNumber('6')}>6</Button>
        <Button onClick={() => handleOperator('×')} className="operator">×</Button>

        <Button onClick={() => handleNumber('1')}>1</Button>
        <Button onClick={() => handleNumber('2')}>2</Button>
        <Button onClick={() => handleNumber('3')}>3</Button>
        <Button onClick={() => handleOperator('-')} className="operator">-</Button>

        <Button onClick={() => handleNumber('0')} className="zero">0</Button>
        <Button onClick={() => handleNumber('.')}>.</Button>
        <Button onClick={handleEquals} className="equal">✨</Button>
        <Button onClick={() => handleOperator('+')} className="operator">+</Button>

        <Button onClick={deleteLast} className="delete-btn">⬅️</Button>
      </div>

      <History 
        history={history}
        onLoad={loadFromHistory}
        onClear={clearHistory}
        isOpen={isHistoryOpen}
        setIsOpen={setIsHistoryOpen}
      />
    </div>
  );
};

export default Calculator;