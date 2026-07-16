import Text from "@/app/components/shared_components/Text/Text";
import "./styles.css";
import { useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useDebouncedValue, useViewportSize } from "@mantine/hooks";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const PrivacyText = () => {
  const container = useRef(null);
  const viewportSize = useViewportSize();
  const [debouncedViewportSize] = useDebouncedValue(viewportSize, 500)

  useGSAP(() => {
    // Media query para vistas de 1024px o más
    const mm = gsap.matchMedia();
    
    mm.add("(min-width: 1024px)", () => {
      // Animación de desplazamiento suave para los enlaces
      const links = gsap.utils.toArray(".anchor_nav a");
      links.forEach((link) => {
        //@ts-expect-error dev
        link.addEventListener("click", (e) => {
          e.preventDefault();
          gsap.to(window, {
            duration: 0.5,
            scrollTo: e.target.getAttribute("href"),
            ease: "power2.inOut",
          });
        });
      });

      // Se envuelve la creación del ScrollTrigger en un setTimeout
      const pinTimeout = setTimeout(() => {
        // Se calcula la altura aquí para asegurar que tenga el valor final
        //@ts-expect-error dev
        const navHeight = gsap.utils.toArray(".anchor_nav")[0].offsetHeight;
        
        // Pin de la barra de navegación al hacer scroll
        ScrollTrigger.create({
          trigger: ".anchor_nav",
          start: "top top+=1%",
          endTrigger: ".anchor_text",
          end: `bottom top+=${navHeight}`,
          pin: true,
          //markers: true,
          pinSpacing: false,
          id: "id1",
        });
      }, 100); // Un pequeño retraso de 100ms suele ser suficiente

      // Remueve el eventListener y mata el ScrollTrigger cuando el componente se desmonte
      return () => {
        // Limpiar el timeout en la función de limpieza
        clearTimeout(pinTimeout);

        links.forEach((link) => {
          //@ts-expect-error dev
          link.removeEventListener("click", (e) => {
            e.preventDefault();
            gsap.to(window, {
              duration: 0.5,
              scrollTo: e.target.getAttribute("href"),
              ease: "power2.inOut",
            });
          });
        });
        ScrollTrigger.getById("id1")?.kill();
      };
    });
  }, { scope: container, dependencies: [debouncedViewportSize.width], revertOnUpdate: true });

  return (
    <section ref={container}>
      <div className="anchor_text" >
        <div className="wrapper_nav">
          <nav className="anchor_nav">
            <div className="iconbox">
              <Text fontWeight="bold" fontSize="XXS" extraClass="icon_text">Last Updated: 03/11/25</Text>
              <img src="images/legal/thunder.png" alt="icon anchor navbar" />
            </div>
            <Text fontWeight='medium' extraClass="navbar_header" fontSize="M" color="white">Privacy Policy</Text>
            <div className="a_cont">
              <a href="#information-we-collect">1. Information We Collect</a>
            </div>
            <div className="a_cont">
              <a href="#how-we-use-your-information">2. How We Use Your Information</a>
            </div>
            <div className="a_cont">
              <a href="#how-we-share-your-information">3. How We Share Your Information</a>
            </div>
            <div className="a_cont">
              <a href="#data-protection-and-security">4. Data Protection and Security</a>
            </div>
            <div className="a_cont">
              <a href="#cookies-and-tracking-technologies">5. Cookies and Tracking Technologies</a>
            </div>
            <div className="a_cont">
              <a href="#your-rights">6. Your Rights</a>
            </div>
            <div className="a_cont">
              <a href="#third-party-links">7. Third-Party Links</a>
            </div>
            <div className="a_cont">
              <a href="#childrens-privacy">8. Children&apos;s Privacy</a>
            </div>
            <div className="a_cont">
              <a href="#changes-to-this-privacy-policy">9. Changes to This Privacy Policy</a>
            </div>
            <div className="a_cont">
              <a href="#contact-information">10. Contact Information</a>
            </div>
          </nav>
        </div>
        <nav className="anchor_nav_mobile">
          <div className="iconbox">
            <Text fontWeight="bold" fontSize="XXS" extraClass="icon_text">Last Updated: 03/11/25</Text>
            <img src="images/legal/thunder.png" alt="icon anchor navbar" />
          </div>
          <Text fontWeight='medium' extraClass="navbar_header" fontSize="M" color="white">Privacy Policy</Text>
        </nav>
        <div className="container_text">
          <b>Last Updated: 03/11/25</b>
          <br/>
          <br/>
          <p>
            Welcome to Pluspalm. By accessing and using our website, you agree
            to the following terms and conditions. Please read them carefully
            before using our services.
          </p>
          
          <h3 id="information-we-collect">1. Information We Collect</h3>
          <p>
            We collect personal and non-personal information to enhance your experience on our website.
          </p>

          <h4>1.1 Personal Information</h4>
          <p>
            When you interact with our website, we may collect the following information:
          </p>
          <ul>
            <li>Name, email address, phone number, and shipping address</li>
            <li>Payment details for order processing</li>
            <li>Account login credentials (if applicable)</li>
            <li>Communications and inquiries submitted to us</li>
          </ul>

          <h4>1.2 Non-Personal Information</h4>
          <p>
            We may collect technical and analytical data, including:
          </p>
          <ul>
            <li>IP address and browser type</li>
            <li>Device information and operating system</li>
            <li>Website usage data through cookies and tracking technologies</li>
          </ul>

          <h3 id="how-we-use-your-information">2. How We Use Your Information</h3>
          <p>
            We use the collected information for the following purposes:
          </p>
          <ul>
            <li>To process and fulfill orders</li>
            <li>To provide customer support and respond to inquiries</li>
            <li>To improve website functionality and user experience</li>
            <li>To send promotional and marketing communications (with your consent)</li>
            <li>To detect and prevent fraud, security issues, or violations of our policies</li>
            <li>To comply with legal obligations</li>
          </ul>

          <h3 id="how-we-share-your-information">3. How We Share Your Information</h3>
          <p>
            We do not sell or rent your personal data. However, we may share your information with trusted third parties:
          </p>
          <ul>
            <li>Service providers: Payment processors, shipping carriers, and IT support providers</li>
            <li>Legal authorities: If required by law, court orders, or government regulations</li>
            <li>Business transfers: In case of a merger, acquisition, or asset sale, your data may be transferred to the new entity</li>
          </ul>

          <h3 id="data-protection-and-security">4. Data Protection and Security</h3>
          <p>
            We implement appropriate security measures to protect your personal data from unauthorized access, loss, or misuse. However, no data transmission over the internet is completely secure. By using our website, you acknowledge this risk.
          </p>

          <h3 id="cookies-and-tracking-technologies">5. Cookies and Tracking Technologies</h3>
          <p>
            Our website uses cookies and similar tracking technologies to enhance user experience and analyze website traffic.
          </p>

          <h4>5.1 Types of Cookies We Use</h4>
          <ul>
            <li>Essential cookies: Required for website functionality</li>
            <li>Analytics cookies: Help us understand user behavior</li>
            <li>Marketing cookies: Used for personalized advertising</li>
          </ul>
          <p>
            You may disable cookies through your browser settings, but this may impact website functionality.
          </p>

          <h3 id="your-rights">6. Your Rights</h3>
          <p>
            You have the right to:
          </p>
          <ul>
            <li>Access, correct, or delete your personal data</li>
            <li>Withdraw consent for marketing communications</li>
            <li>Request a copy of the personal data we store</li>
            <li>Restrict or object to data processing under certain circumstances</li>
          </ul>
          <p>
            To exercise these rights, please contact us at [email/contact information].
          </p>

          <h3 id="third-party-links">7. Third-Party Links</h3>
          <p>
            Our website may contain links to third-party websites. We are not responsible for their privacy practices and encourage you to review their policies before providing personal information.
          </p>

          <h3 id="childrens-privacy">8. Children&apos;s Privacy</h3>
          <p>
            Our website is not intended for children under 13. We do not knowingly collect personal data from children. If we become aware of such data collection, we will take steps to delete it.
          </p>

          <h3 id="changes-to-this-privacy-policy">9. Changes to This Privacy Policy</h3>
          <p>
            We may update this Privacy Policy from time to time. Any changes will be posted on this page, and continued use of our website implies acceptance of the revised policy.
          </p>

          <h3 id="contact-information">10. Contact Information</h3>
          <p>
            If you have any questions about this Privacy Policy or your data, please contact us at [email/contact information].
          </p>
          <p>
            Thank you for trusting Pluspalm with your personal information.
          </p>
        </div>
      </div>
    </section>

  );
};

export default PrivacyText;