import { useState, useEffect } from 'react';

export const useKeyboardVisibility = () => {
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);

  useEffect(() => {
    const handleFocus = (e) => {
      // Check if the focused element is an input or textarea
      if (e.target.matches('input, textarea, [contenteditable]')) {
        setIsKeyboardVisible(true);
      }
    };

    const handleBlur = () => {
      // Small delay to prevent flicker when switching between inputs
      setTimeout(() => {
        if (!document.activeElement?.matches('input, textarea, [contenteditable]')) {
          setIsKeyboardVisible(false);
        }
      }, 100);
    };

    // Also detect viewport changes (more reliable on iOS)
    const handleViewportChange = () => {
      if (window.visualViewport) {
        const hasKeyboard = window.visualViewport.height < window.innerHeight * 0.75;
        setIsKeyboardVisible(hasKeyboard);
      }
    };

    // Add event listeners
    document.addEventListener('focusin', handleFocus);
    document.addEventListener('focusout', handleBlur);
    
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', handleViewportChange);
    }

    return () => {
      document.removeEventListener('focusin', handleFocus);
      document.removeEventListener('focusout', handleBlur);
      
      if (window.visualViewport) {
        window.visualViewport.removeEventListener('resize', handleViewportChange);
      }
    };
  }, []);

  return isKeyboardVisible;
};