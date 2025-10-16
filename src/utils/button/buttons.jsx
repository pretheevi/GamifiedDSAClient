import React from 'react';
import './button.css';

export function Buttons(props) {
  // Determine button class based on type prop
  const buttonClass = `custom-btn ${props.type || 'default'}`;
  
  return (
    <div className="button-container">
      <button className={buttonClass} onClick={props.onClick}>
        {props.children}
      </button>
    </div>
  );
}

// Additional specialized button components
export function SuccessButton(props) {
  return <Buttons type="success" {...props} />;
}

export function InfoButton(props) {
  return <Buttons type="info" {...props} />;
}

export function DangerButton(props) {
  return <Buttons type="danger" {...props} />;
}

export function WarningButton(props) {
  return <Buttons type="warning" {...props} />;
}