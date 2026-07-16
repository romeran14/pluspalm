'use client';

import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {DrawSVGPlugin} from "gsap/DrawSVGPlugin"
import { useGSAP } from '@gsap/react';
import "./globals.css";
import Navbar from './components/shared_components/Navbar/Navbar';
import NavbarMobile from './components/shared_components/NavbarMobile/NavbarMobile';
import AudioPlayer from './components/shared_components/AudioPlayer/AudioPlayer';
import { useEffect, useLayoutEffect, useRef} from 'react';
import { useLoader, LoaderProvider } from './context/LoaderContext';
import Loader from './components/Loader/Loader';

if (typeof window !== 'undefined') {
	gsap.registerPlugin(ScrollTrigger, ScrollSmoother, DrawSVGPlugin,useGSAP);
}

	// Rutas donde el loader debe aparecer
	const loaderRoutes = ['/', '/products/product-palm'];

function LayoutContent({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {

	const pathname = usePathname();
	const { isLoading, startLoading } = useLoader();
	const smootherRef = useRef<ScrollSmoother | null>(null);

	useEffect(() => {
		// Si la ruta actual está en nuestra lista, llamamos a showLoader

		if (loaderRoutes.includes(pathname)) {
			startLoading(); // Usamos la nueva función que resetea todo
		}

	}, [pathname,startLoading]); // Se ejecuta cada vez que la ruta cambia


	useLayoutEffect(() => {
		// Se crea la instancia de ScrollSmoother una sola vez cuando el componente se monta
		if (!smootherRef.current) {
			smootherRef.current = ScrollSmoother.create({
				wrapper: "#smooth-wrapper",
				content: "#smooth-content",
				smooth: 1,
				effects: false,
				smoothTouch: 0.1,
				ignoreMobileResize: true,
				normalizeScroll: true,
				
			});
			}

		// La función de limpieza se ejecutará solo cuando el layout se desmonte por completo
		return () => {
			smootherRef.current?.kill();
			smootherRef.current = null
		};
	}, []); 


    useLayoutEffect(() => {
        // 1. Volver al inicio de la página en cada cambio de ruta.
        // Usamos el método de smoother para que funcione correctamente con el scroll suavizado.
        // El `true` es para que lo haga instantáneamente, sin animación.
        const refreshTimeout = setTimeout(() => {
            const smoother = smootherRef.current;
            if (!smoother) return;

            // Verificamos si la página no está en el top
            if (smoother.scrollTop() > 0) {
                smoother.scrollTo(0, true); // Forzamos el scroll al inicio
            }

            // Recreamos los efectos de parallax
            smoother.effects().forEach(item => item.kill());
            smoother.effects('[data-lag], [data-speed]');

        }, 150); // Un delay para asegurar que el DOM esté listo.

        return () => {
            // Limpiamos el timeout si el usuario navega a otra página rápidamente.
            clearTimeout(refreshTimeout);
        };
    }, [pathname]);

	return (
		<>
		{isLoading && <Loader />} 
		<Navbar />
		<NavbarMobile/>
		<div id="smooth-wrapper" >
			<div id="smooth-content" >
				{children}
			</div>
		</div>
		<AudioPlayer/>
		</>

	);
}

// Componente principal que exportamos
export default function AppLayoutClient({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<LoaderProvider>
			<LayoutContent>{children}</LayoutContent>
		</LoaderProvider>
	);
}

