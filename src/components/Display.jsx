const Display = ({ current, previous, result, operation, animationClass }) => {
  return (
    <div className={`display ${animationClass}`}>
      <div className="previous">
        {previous} {operation} 
        {result && !previous && `= ${result}`}
      </div>
      <div className="current">
        {current || '0'}
      </div>
    </div>
  );
};

export default Display;