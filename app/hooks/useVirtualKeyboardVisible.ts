"use client"

import { useEffect, useState } from 'react';

export const useVirtualKeyboardVisible = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const checkKeyboard = () => {
            if (window.visualViewport) {
                // Un umbral común para detectar el teclado es si el viewport pierde más del 30% de su altura.
                const isLikelyOpen = window.visualViewport.height < window.innerHeight * 0.7;
                setIsVisible(isLikelyOpen);
            }
        };

        const visualViewport = window.visualViewport;
        if (visualViewport) {
            visualViewport.addEventListener('resize', checkKeyboard);
            return () => visualViewport.removeEventListener('resize', checkKeyboard);
        }

        // Fallback para navegadores más antiguos (menos preciso)
        window.addEventListener('resize', checkKeyboard);
        return () => window.removeEventListener('resize', checkKeyboard);
    }, []);

    return isVisible;
};
