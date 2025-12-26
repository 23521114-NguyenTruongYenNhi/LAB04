import React from 'react';

export const Card = ({ title, children }) => (
  <div className="card-container">
    <div className="card-title">
      <h4>{title}</h4>
    </div>
    <hr />
    <div className="card-body">
      {children} {/* Section 7.1: Wrapper component with children [cite: 24] */}
    </div>
  </div>
);