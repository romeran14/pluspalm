// app/context/LoaderContext.tsx

'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode, useEffect } from 'react';

// Interfaz para el tipo de contexto

interface LoaderContextType {
  isLoading: boolean;
  progress: number;
  startLoading: () => void;
  registerImages: (count: number) => void;
  reportImageLoaded: () => void;
  setAnimationReady: (isReady: boolean) => void; // <- NUEVA FUNCIÓN FLAG
}

  //const event = window.dispatchEvent(new Event('loaderExitComplete'))

  //window.dispatchEvent(new Event('loaderExitComplete'))
// Creación del contexto
const LoaderContext = createContext<LoaderContextType | undefined>(undefined);

// Hook personalizado para usar el contexto
export const useLoader = () => {
  const context = useContext(LoaderContext);
  if (!context) {
    throw new Error('useLoader debe ser usado dentro de un LoaderProvider');
  }
  return context;
};

// Proveedor del contexto
export const LoaderProvider = ({ children }: { children: ReactNode }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [totalImages, setTotalImages] = useState(0);
  const [loadedImages, setLoadedImages] = useState(0);
  const [isAnimationReady, setAnimationReady] = useState(false); // <- NUEVO ESTADO FLAG
  const [isFinishing, setIsFinishing] = useState(false);

  const progress = totalImages > 0 ? (loadedImages / totalImages) * 100 : 0;

  // Lógica para determinar cuándo empezar a ocultar el loader
  useEffect(() => {
    // Ambas condiciones deben cumplirse
    if (progress >= 100 && isAnimationReady) {
      setIsFinishing(true);
    }
  }, [progress, isAnimationReady]);


  const startLoading = useCallback(() => {
    setIsLoading(true);
    setTotalImages(0);
    setLoadedImages(0);
    setAnimationReady(false); // Reseteamos el flag en cada nueva carga
    setIsFinishing(false);
  }, []);
  
  const registerImages = useCallback((count: number) => {
    setTotalImages((prevTotal) => prevTotal + count);
  }, []);

  const reportImageLoaded = useCallback(() => {
    setLoadedImages((prevLoaded) => prevLoaded + 1);
  }, []);

  // Función que se llamará desde los componentes de animación
  const setAnimationReadyCallback = useCallback((isReady: boolean) => {
    setAnimationReady(isReady);
  }, []);
  
  // Oculta el loader del DOM después de que la animación de salida termine
  const onExitAnimationComplete = () => {
    setIsLoading(false);

    window.dispatchEvent(new Event('loaderExitComplete'))
  };

  const value = {
    isLoading,
    progress: progress,
    isFinishing, // <- Pasamos el estado para que el loader sepa cuándo salir
    onExitAnimationComplete, // <- Para que el loader avise que terminó
    startLoading,
    registerImages,
    reportImageLoaded,
    setAnimationReady: setAnimationReadyCallback,
  };

  return (
    <LoaderContext.Provider value={value}>
      {children}
    </LoaderContext.Provider>
  );
};