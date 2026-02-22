import React, { useEffect, useState } from 'react';

function Toast({ message, type = 'success' }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Trigger animation
    requestAnimationFrame(() => setVisible(true));
    return () => setVisible(false);
  }, []);

  const icons = {
    success: '✅',
    error: '❌',
    warning: '⚠️',
    info: 'ℹ️',
  };

  return (
    <div className={`toast toast--${type} ${visible ? 'toast--visible' : ''}`} role="alert">
      <span className="toast__icon">{icons[type] || icons.info}</span>
      <span className="toast__message">{message}</span>
    </div>
  );
}

export default Toast;
