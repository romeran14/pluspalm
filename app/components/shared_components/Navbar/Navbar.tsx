'use client';
import Image from "next/image"
import "./styles.css"
import Bottom from "../Bottom/Bottom"
import { useRouter, usePathname } from "next/navigation"
import {  useRef, useState } from "react"
import { gsap } from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Link from "next/link";
import { Observer } from 'gsap/Observer';
import { useLoader } from "@/app/context/LoaderContext";

gsap.registerPlugin(Observer ,useGSAP );

const Navbar = () => {
  const router = useRouter();
  const pathName = usePathname();
  const navbarRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  //const isHomePage = pathName === '/' || pathName === '/products/product-palm';
  const ctx = useRef<gsap.Context>(null);
  const lastDirection = useRef(0)
  const { startLoading } = useLoader();
  //const { showLoader } = useLoader();
  
  useGSAP(() => {
    const navbar = navbarRef.current;
    if (!navbar) return;


     ctx.current = gsap.context(() => {

        Observer.create({
          id:'observe',
          type:"scroll",
          onChangeY(self) {
            if (self.deltaY < 0) {
              lastDirection.current = -1;
            } else{
              lastDirection.current = 1;
            }
          },
        });

      const showAnim = gsap.from(navbar, {
        id: "showAnim",
        yPercent: -125,
        paused: true,
        duration: 0.2,
        autoAlpha: 0,
      }).progress(1);

     // if (isHomePage) {
 
     ScrollTrigger.getById("navbar-trigger")?.kill()

    let st: ScrollTrigger;
    const timer = setTimeout(() => {
      // if (lastDirection.current === 1) {
      //   showAnim.revert()
      //   showAnim.progress(1)
      // }
        // ✅ Comprobación de seguridad: Solo creamos el trigger si el scroller existe.
        if (document.querySelector("#smooth-wrapper")) {
        if (st) {
          st.kill();
        }
          st = ScrollTrigger.create({
                id:"navbar-trigger",
                scroller: "#smooth-wrapper",
                start: "top top",
                end: "max",
                //markers: true, 
                onUpdate: (self) => {
                    self.direction === -1 ? showAnim.play() : showAnim.reverse();
                },
            });
        } else {
            // Mensaje útil en caso de que el elemento siga sin encontrarse.
            console.warn("El contenedor de ScrollSmoother ('#smooth-wrapper') no se encontró. El ScrollTrigger del Navbar no se activará.");
        }
    }, 100); // Un retraso de 100ms es seguro para esperar al layout.
    
    const handleResize = () => {
      //ScrollTrigger.refresh();
        if (st) {
            st.refresh(); // Limpia la instancia de ScrollTrigger si fue creada.
        }
    };
    window.addEventListener('resize', handleResize);
    
    // ✅ Función de limpieza robusta
    return () => {

        Observer.getById("observe")?.kill()
        clearTimeout(timer); // Importante: limpia el timeout si el componente se desmonta antes.
        if (st) {
            st.kill(); // Limpia la instancia de ScrollTrigger si fue creada.
        }
        window.removeEventListener('resize', handleResize); 
    };

    }, navbarRef);

    return () =>ctx.current?.revert()
  

  }, { dependencies: [] });


    // ✅ Función para manejar la navegación con animación de salida
  const handleNavigation = (href: string) => {
    if (href === pathName) return;
    // Definimos qué rutas necesitan la animación de salida
    const routesWithLoader = ['/', '/products/product-palm'];

    if (routesWithLoader.includes(href)) {
      startLoading(); // 1. Muestra el loader inmediatamente
      setTimeout(() => {
        router.push(href); // 2. Navega después de un delay
      }, 500);
    } else {
      router.push(href);
    }
  };

  // Hook para el menú desplegable (dropdown)
  useGSAP(() => {
      if (!dropdownRef.current) return;
      const dropdownMenu = dropdownRef.current;
      
      if (isOpen) {
          gsap.to(dropdownMenu, {
              autoAlpha: 1,
              height: "auto",
              duration: 0.3,
              ease: "power2.out",
              display: "block",
          });
      } else {
          gsap.to(dropdownMenu, {
              autoAlpha: 0,
              height: 0,
              duration: 0.2,
              ease: "power2.in",
              onComplete: () => {
                  gsap.set(dropdownMenu, { display: "none" });
              }
          });
      }

      const handleScroll = () => {
        if (isOpen) {
          setIsOpen(false);
        }
      };
    
      window.addEventListener('scroll', handleScroll);
    
      return () => {
        window.removeEventListener('scroll', handleScroll);
      };
  }, [isOpen]);

  const handleOptionClick = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className={'navbar'} ref={navbarRef}>
      <Image 
        priority 
        quality={100} 
        src={"/images/expalm-logo.svg"} 
        className="logo_navbar" 
        sizes=" (min-width: 2250px) 266px, 130px"  
        width={132.29} height={29.19} alt="logo"                     
        onClick={() => handleNavigation("/")}
        role="button" />
       <Link 
        className={`link ${pathName === '/' ? 'active' : ''}`} 
        onNavigate={(e) => { e.preventDefault(); handleNavigation('/'); }}
        href="/"
      >
        Home
      </Link>
      <div className="wrapper">
       <button id="toggleBtn" onClick={handleOptionClick}  className={`link toggleBtn ${pathName.startsWith('/products/') ? 'active' : ''}`}>
         Product 
          <svg  viewBox="0 0 11 6" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M1.57351 1C1.66485 1 1.75618 1.02844 1.8258 1.08577L5.71707 4.2911L9.60835 1.08623C9.74758 0.971562 9.97314 0.971562 10.1124 1.08623C10.2516 1.20091 10.2516 1.38668 10.1124 1.50135L5.96881 4.914C5.82958 5.02867 5.60402 5.02867 5.46479 4.914L1.32122 1.50135C1.18199 1.38668 1.18199 1.20091 1.32122 1.08623C1.39084 1.02844 1.48218 1 1.57351 1Z" fill="#F8F7F3" stroke="#F8F7F3"/>
          </svg>
       </button>
        
        <div ref={dropdownRef} className="select-options-container">
          <ul className="select-options-navbar">
            <li
                onClick={handleOptionClick}
                className={ pathName === '/products/product-palm' ? 'link active inner_link' : 'link inner_link'}
            >
              <Link
                onNavigate={(e) => { e.preventDefault(); handleNavigation('/products/product-palm'); }}
                href="/products/product-palm"
              >
                Product Palm
              </Link>
            </li>
            <li 
                onClick={handleOptionClick}
                className={ pathName === '/products/synthetic-bamboo' ? 'link active inner_link' : 'link inner_link'}
            >
              <Link
                onNavigate={(e) => { e.preventDefault(); handleNavigation('/products/synthetic-bamboo'); }}
                href="/products/synthetic-bamboo"
              >
                Synthetic Bamboo
              </Link>
            </li>
          </ul>
        </div>
      </div>
            <Link
        className={`link ${pathName === '/about-us' ? 'active' : ''}`}
        onNavigate={(e) => { e.preventDefault(); handleNavigation('/about-us'); }}
        href="/about-us"
      >
        About us
      </Link>
      <Link
        className={`link ${pathName === '/technology' ? 'active' : ''}`}
        onNavigate={(e) => { e.preventDefault(); handleNavigation('/technology'); }}
        href="/technology"
      >
        Technology
      </Link>
      <Bottom textColor="white" bgArrowColor="yellow" arrowColor="white" onClick={() => handleNavigation("/contact-us")}>
        Quote now
      </Bottom>
    </nav>
  )
}

export default Navbar;