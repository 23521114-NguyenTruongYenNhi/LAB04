import React from 'react';

export const Panel = ({ title, children, isActive, onShow }) => (
  <div className="panel-wrapper">
    <div className="panel-header" onClick={onShow}>
      <strong>{title}</strong>
      <span>{isActive ? '−' : '+'}</span>
    </div>
    {isActive && (
      <div className="panel-content">
        {children}
      </div>
    )}
  </div>
);