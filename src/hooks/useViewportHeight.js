import { useEffect } from 'react';

export const useViewportHeight = () => {
  useEffect(() => {
    // Function to update CSS variable with actual viewport height
    const updateViewportHeight = () => {
      // Use visualViewport if available (better for mobile keyboards)
      const vh = window.visualViewport 
        ? window.visualViewport.height 
        : window.innerHeight;
      
      // Set CSS variable for use in CSS
      document.documentElement.style.setProperty('--vh', `${vh}px`);
      document.documentElement.style.setProperty('--vh-unit', `${vh * 0.01}px`);
    };

    // Initial call
    updateViewportHeight();

    // Update on resize
    window.addEventListener('resize', updateViewportHeight);
    
    // Update on orientation change
    window.addEventListener('orientationchange', updateViewportHeight);
    
    // If visualViewport is available, use it for better accuracy
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', updateViewportHeight);
      window.visualViewport.addEventListener('scroll', updateViewportHeight);
    }

    // Cleanup
    return () => {
      window.removeEventListener('resize', updateViewportHeight);
      window.removeEventListener('orientationchange', updateViewportHeight);
      
      if (window.visualViewport) {
        window.visualViewport.removeEventListener('resize', updateViewportHeight);
        window.visualViewport.removeEventListener('scroll', updateViewportHeight);
      }
    };
  }, []);
};