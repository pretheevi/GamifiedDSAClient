import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import './notify.css';

class NotificationManager {
  constructor() {
    this.listeners = [];
    this.queue = [];
    this.isShowing = false;
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notify(message, type = 'info') {
    const id = Date.now();
    const notification = { id, message, type };
    
    this.queue.push(notification);
    
    if (!this.isShowing) {
      this.showNext();
    }
    
    return id;
  }

  success(message) {
    return this.notify(message, 'success');
  }

  error(message) {
    return this.notify(message, 'error');
  }

  info(message) {
    return this.notify(message, 'info');
  }

  showNext() {
    if (this.queue.length === 0) {
      this.isShowing = false;
      return;
    }

    this.isShowing = true;
    const notification = this.queue.shift();
    
    this.listeners.forEach(listener => {
      listener(notification);
    });
    
    setTimeout(() => {
      this.showNext();
    }, 3000);
  }

  remove(id) {
    this.queue = this.queue.filter(notification => notification.id !== id);
  }
}

export const notificationManager = new NotificationManager();

function NotificationPortal({ children }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  if (!mounted) return null;

  const notificationRoot = document.getElementById('notification-root');
  if (!notificationRoot) return null;

  return createPortal(children, notificationRoot);
}

function NotificationSystem() {
  const [notification, setNotification] = useState(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    return notificationManager.subscribe((notif) => {
      setNotification(notif);
      setShow(true);
      
      setTimeout(() => {
        setShow(false);
      }, 2500);
    });
  }, []);

  if (!notification) return null;

  return (
    <NotificationPortal>
      <div className={`notification-container ${show ? 'show' : 'hide'}`}>
        <div className={`notification-card ${notification.type}`}>
          <div className="notification-icon">
            {notification.type === 'success' && '✓'}
            {notification.type === 'error' && '✕'}
            {notification.type === 'info' && 'ℹ'}
          </div>
          <div className="notification-content">
            <div className="notification-title">
              {notification.type.charAt(0).toUpperCase() + notification.type.slice(1)}
            </div>
            <div className="notification-message">{notification.message}</div>
          </div>
          <button 
            className="notification-close"
            onClick={() => setShow(false)}
          >
            ×
          </button>
        </div>
      </div>
    </NotificationPortal>
  );
}

export default NotificationSystem;