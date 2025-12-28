'use client';

import { useEffect } from 'react';

export function RemoveFdProcessedId() {
  useEffect(() => {
    // Function to remove fdprocessedid attributes
    const removeFdProcessedId = () => {
      if (typeof window === 'undefined') return;
      
      // Remove from all elements
      document.querySelectorAll('[fdprocessedid]').forEach(el => {
        el.removeAttribute('fdprocessedid');
      });
    };

    // Run on initial load
    removeFdProcessedId();

    // Run after DOM mutations
    const observer = new MutationObserver(removeFdProcessedId);
    observer.observe(document.documentElement, {
      attributes: true,
      childList: true,
      subtree: true,
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
