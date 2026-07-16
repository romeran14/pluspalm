"use client";
import { useRef, memo, useState } from "react";
// Paso 1: Importa GSAP y sus plugins
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "./styles.css";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { useLoader } from "@/app/context/LoaderContext";


const NavbarMobile = () => {
    const { startLoading } = useLoader();
    const router = useRouter();
    const pathName = usePathname();

    const containerRef = useRef(null); // Ref para el scope de todo el componente
    const navbarRef = useRef(null);
    const menuRef = useRef(null);
    const tl = useRef(null);

    // ✅ El estado sigue siendo nuestra "fuente de la verdad"
    const [isMenuOpen, setIsMenuOpen] = useState(false);


    // Este es el hook principal que define TODAS las animaciones una sola vez
    useGSAP(() => {
        const mm = gsap.matchMedia();

        mm.add("(max-width: 767px)", () => {
            // Se define la animación del menú. Inicia pausada y revertida (cerrada).
            tl.current = gsap.timeline({ paused: true, reversed: true })
                .to(menuRef.current, {
                    x: 0,
                    duration: 0.4,
                    ease: "power2.out",
                });

            const showAnim = gsap.from(navbarRef.current, {
                yPercent: -150,
                paused: true,
                duration: 0.2,
            }).progress(1);
            
            // Esperamos un ciclo para asegurar que ScrollSmoother esté listo
            const timer = setTimeout(() => {
                   let lastDirection = 0; 
                ScrollTrigger.create({
                    id: "navbar-show-hide",
                    scroller: "#smooth-wrapper",
                    start: "top top",
                    end: "max",
                onUpdate: self => {
                    const currentDirection = self.direction;
                    const currentVelocity = self.getVelocity();

                    // Solo reaccionamos si la dirección ha cambiado Y la velocidad es
                    // suficientemente alta para ser considerada un gesto real.
                    if (currentDirection !== lastDirection && Math.abs(currentVelocity) > 150) {
                        
                        // Si la nueva dirección es hacia abajo, ocultamos.
                        if (currentDirection === 1) {
                            showAnim.reverse();
                        } 
                        // Si la nueva dirección es hacia arriba, mostramos.
                        else {
                            showAnim.play();
                        }

                        // ✅ Actualizamos la última dirección conocida.
                        lastDirection = currentDirection;
                    }
              
                },
                });
            }, 100);

            return () => {
                clearTimeout(timer);
                ScrollTrigger.getById("navbar-show-hide")?.kill()
            };
        });

        return () => mm.revert();
    }, { scope: containerRef });

    // ✅ Usamos useEffect para REACCIONAR al cambio de estado
    // Este es el puente entre el estado de React y la animación de GSAP
    useGSAP(() => {
        if (isMenuOpen) {
            tl.current?.play();
        } else {
            tl.current?.reverse();
        }

        return () => {
            tl.current?.kill();
         };
    }, { dependencies: [isMenuOpen] });


    const handleNavigation = (href) => {
        setIsMenuOpen(false); // 1. Cambia el estado para que el useEffect cierre el menú
        
        if (href === pathName) return;
        
        const routesWithLoader = ['/', '/products/product-palm'];

        // 2. Esperamos a que la animación de cierre termine para navegar
        setTimeout(() => {
            if (routesWithLoader.includes(href)) {
                startLoading();
                // Damos un pequeño extra para la animación de entrada del loader
                setTimeout(() => router.push(href), 300);
            } else {
                router.push(href/*, { scroll: false }*/);
            }
        }, 400); // 400ms es la duración de la animación de cierre
    };

    return (
        <div ref={containerRef}>
            <nav ref={navbarRef} className="navbar-mobile">
                <Image
                    quality={100} priority
                    className="navbar_mobile_icon"
                    src={"/images/expalm-logo.svg"}
                    width={135} height={30} alt="logo"
                    onClick={() => handleNavigation("/")}
                    role="button"
                />
                <button className="menu-open-btn" onClick={() => setIsMenuOpen(true)}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3 12H21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M3 6H21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M3 18H21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                </button>
            </nav>

            <div ref={menuRef} className="menu-container">
                <div className="menu-header">
                    <Image quality={100} priority className="menu_logo_icon" src={"/images/navbar_mobile_icon.webp"} width={135} height={30} alt="logo" />
                    <button className="menu-close-btn" onClick={() => setIsMenuOpen(false)}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M18 6L6 18" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M6 6L18 18" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </button>
                </div>
                
                <ul className="menu-list">
                    {menuItems.map(({ label, url }) => (
                        <li key={url} className={`menu-item ${pathName === url ? "active" : ""}`}>
                            <Link href={url} onClick={(e) => { e.preventDefault(); handleNavigation(url); }}>
                                {label}
                            </Link>
                        </li>
                    ))}
                </ul>
                <ul className="menu-list-extra">
                    {menuExtraItems.map(({ label, url }) => (
                        <li key={url} className="menu-item">
                            <Link
                                href={url}
                                onClick={(e) => {
                                    e.preventDefault();
                                    handleNavigation(url);
                                }}
                            >
                                {label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default memo(NavbarMobile);

const menuItems = [
    {label:"Home", url:"/"},
    {label:"Product Palm", url:"/products/product-palm"},
    {label:"Synthetic Bamboo", url:"/products/synthetic-bamboo"},
    {label:"About Us", url:"/about-us"},
    {label:"Technology", url:"/technology"},
    {label:"Contact Us", url:"/contact-us"},
];

const menuExtraItems = [
    {label:"Privacy Policy", url:"/privacy-policy"},
    {label:"Terms & Conditions", url:"/terms-&-conditions"},
];