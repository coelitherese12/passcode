import React, { useState } from 'react';
import './App.css';

function App() {
  const [pin, setPin] = useState('1234567890');
  const [input, setInput] = useState('');
  const [message, setMessage] = useState('INPUT CODE');
  const [step, setStep] = useState('NORMAL');

  function handleDigit(digit) {

    setInput(function(prev) {
      return prev + digit;
    });
  }

  function handleEnter() {
    if (step === 'NORMAL') {
      if (input === pin) {
        setMessage('OPEN');
      } else {
        setMessage('LOCKED');
      }
      setInput('');
    } else if (step === 'ENTER_CURRENT') {
      if (input === pin) {
        setStep('ENTER_NEW');
        setMessage('ENTER NEW CODE');
      } else {
        setMessage('INVALID CODE');
      }
      setInput('');
    } else if (step === 'ENTER_NEW') {
      if (input.length >= 8) {
        setPin(input);
        setStep('NORMAL');
        setMessage('CHANGE CODE SUCCESSFUL');
      } else {
        setMessage('CODE SHOULD BE 8 DIGITS');
      }
      setInput('');
    }
  }

  function handlePin() {
    setStep('ENTER_CURRENT');
    setMessage('ENTER CURRENT CODE');
    setInput('');
  }

  function handleReset() {
    setStep('NORMAL');
    setMessage('INPUT CODE');
    setInput('');
  }

  function handleName() {
    setStep('NORMAL');
    setMessage('COELI THERESE BRILLANTE');
    setInput('');
  }

  function handleSubj() {
    setStep('NORMAL');
    setMessage('CPEITEL3');
    setInput('');
  }

  const displayText = input.length > 0 ? input : message;

  return (
    <div className="locker-container">
      <div className="display-panel">
        <div className="display">{displayText}</div>
      </div>
      <div className="keypad">

        <button onClick={function() { handleDigit('1'); }}>1</button>
        <button onClick={function() { handleDigit('2'); }}>2</button>
        <button onClick={function() { handleDigit('3'); }}>3</button>
        
        <button onClick={function() { handleDigit('4'); }}>4</button>
        <button onClick={function() { handleDigit('5'); }}>5</button>
        <button onClick={function() { handleDigit('6'); }}>6</button>
        
        <button onClick={function() { handleDigit('7'); }}>7</button>
        <button onClick={function() { handleDigit('8'); }}>8</button>
        <button onClick={function() { handleDigit('9'); }}>9</button>
        
        <button className="control-btn reset-btn" onClick={handleReset}>RESET</button>
        <button onClick={function() { handleDigit('0'); }}>0</button>
        <button className="control-btn enter-btn" onClick={handleEnter}>ENTER</button>
        
        <button className="control-btn name-btn" onClick={handleName}>NAME</button>
        <button className="control-btn subj-btn" onClick={handleSubj}>SUBJ</button>
        <button className="control-btn pin-btn" onClick={handlePin}>PIN</button>
      </div>
    </div>
  );
}

export default App;