import React, { useRef } from 'react';
import './style.css';

const InputControl = () => {
  const inputRef = useRef(null);

  const handleFocus = () => {
    inputRef.current.focus();
  };

  const handleClear = () => {
    inputRef.current.value = ''; 
    inputRef.current.focus();  
  };
  const handleFillDemo = () => {
    inputRef.current.value = 'Hello React'; 
    inputRef.current.focus();             
  };

  return (
    <div className="input-container">
      <input 
        ref={inputRef} 
        type="text" 
        placeholder="Введите текст..." 
        className="custom-input"
      />
      
      <div className="button-group">
        <button onClick={handleFocus} className="btn focus-btn">
          Focus
        </button>
        <button onClick={handleClear} className="btn clear-btn">
          Clear
        </button>
        <button onClick={handleFillDemo} className="btn demo-btn">
          Fill Demo
        </button>
      </div>
    </div>
  );
};

export default InputControl;