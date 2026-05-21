const History = ({ history, onLoad, onClear, isOpen, setIsOpen }) => {
  return (
    <div className={`history-panel ${isOpen ? 'open' : ''}`}>
      <div className="history-header">
        <h3>🕘 Historial</h3>
        <button onClick={onClear} className="clear-history">Limpiar</button>
        <button onClick={() => setIsOpen(false)} className="close-history">✕</button>
      </div>
      
      <div className="history-list">
        {history.length === 0 ? (
          <p className="empty">Aún no hay cálculos</p>
        ) : (
          history.map((item, index) => (
            <div 
              key={index} 
              className="history-item"
              onClick={() => onLoad(item)}
            >
              <div className="expression">{item.expression}</div>
              <div className="result">= {item.result}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default History;