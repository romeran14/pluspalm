"use client"
import Link from "next/link"
import "./styles.css"
import { usePathname, useRouter } from "next/navigation"
import { useLoader } from "@/app/context/LoaderContext";

const Footer = () => {

   const pathName = usePathname();
   const router = useRouter();
   const { startLoading } = useLoader();

   const handleNavigation = (href: string) => {
    if (href === pathName) return;
    const routesWithLoader = ['/', '/products/product-palm'];

    if (routesWithLoader.includes(href)) {
      startLoading();
      setTimeout(() => {
        router.push(href);
      }, 500);
    } else {
      router.push(href);
    }
  };

  return (
    <footer className="footer">
        <div className="superio_box">
                   
            <img loading="lazy" className="world_image desktop" src={"/images/expalm-logo.svg"} alt="exoplam logo" />
            <div className="links_section">
                <div className="links">
                    <Link onClick={(e) => { e.preventDefault(); handleNavigation('/'); }} className={`menu-links ${pathName === '/'? "active" : ""}`} href="/">Home</Link>
                    <Link onClick={(e) => { e.preventDefault(); handleNavigation('/about-us'); }} className={`menu-links ${pathName === '/about-us'? "active" : ""}`} href="/about-us">About Us</Link>
                    <Link onClick={(e) => { e.preventDefault(); handleNavigation('/products/synthetic-bamboo'); }} className={`menu-links ${pathName === '/products/synthetic-bamboo'? "active" : ""}`} href={"/products/synthetic-bamboo"} >Bamboo</Link>
                    <Link onClick={(e) => { e.preventDefault(); handleNavigation('/products/product-palm'); }} className={`menu-links ${pathName === '/products/product-palm'? "active" : ""}`} href={"/products/product-palm"} >Palm</Link>
                    <Link onClick={(e) => { e.preventDefault(); handleNavigation('/contact-us'); }} className={`menu-links ${pathName === "/contact-us"? "active" : ""}`} href="/contact-us">Contact us</Link>
                </div>
                <div className="social_media">
                    <address className="links_box">
                        <Link className={"menu-links active"} target='_blank' href="mailto:example@testplaceholder.com" rel="noopener noreferrer">example@testplaceholder.com</Link>
                        <Link className={"menu-links active"} href="tel:+0 000 000 0000" target="_blank" rel="noopener noreferrer">+0 000 000 0000</Link>
                        <Link className={"menu-links active"} href="https://maps.app.goo.gl/BqY7E6e2LW1HMgfn6" target="_blank" rel="noopener noreferrer">560 NE 26th court,<br/> Pompano Beach FL 3364</Link>
                    </address>
                    <div className="links_box_2">
                        <Link className={"menu-links"} target="_blank"  href="https://www.instagram.com/" rel="noopener noreferrer">Instagram</Link>
                        <Link className={"menu-links"} target="_blank" href="https://www.facebook.com/share/1Fp36SnbgJ/?mibextid=wwXIfr" rel="noopener noreferrer">Facebook</Link>
                    </div>    
                </div>   
            </div>
        </div>

        <div className="policies_mobile">
            <Link onClick={(e) => { e.preventDefault(); handleNavigation('/terms-&-conditions'); }} className={`menu-links  ${pathName === '/terms-&-conditions'? "active" : ""}`} href="/terms-&-conditions">Terms & Conditions</Link>
            <Link onClick={(e) => { e.preventDefault(); handleNavigation('/privacy-policy'); }} className={`menu-links policy ${pathName === '/privacy-policy'? "active" : ""}`} href="/privacy-policy">Privacy Policy</Link>           
        </div>
        <div className="image_footer">
            <img loading="lazy" className="world_image mobile" src={"/images/expalm-logo.svg"}  alt="Pluspalm" />
        </div>

        <div className="last_links" >
            <span className={"menu-links active"}>© All rights reserved 2025</span>
            <div className="policies">
                <Link onClick={(e) => { e.preventDefault(); handleNavigation('/privacy-policy'); }} className={`menu-links cookies-policy ${pathName === '/privacy-policy'? "active" : ""}`} href="/privacy-policy">Cookies Policy</Link>
                <Link onClick={(e) => { e.preventDefault(); handleNavigation('/terms-&-conditions'); }} className={`menu-links terms-condition ${pathName === '/terms-&-conditions'? "active" : ""}`} href="/terms-&-conditions">Terms & Conditions</Link>
                <Link onClick={(e) => { e.preventDefault(); handleNavigation('/privacy-policy'); }} className={`menu-links policy ${pathName === '/privacy-policy'? "active" : ""}`} href="/privacy-policy">Privacy Policy</Link>           
            </div>
        </div>
    </footer>
  )
}

export default Footer