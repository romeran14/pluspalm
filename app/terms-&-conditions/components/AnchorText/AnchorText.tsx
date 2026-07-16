import Text from "@/app/components/shared_components/Text/Text";
import "./styles.css";
import {  useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin"; // Importa el plugin ScrollTo
import { useGSAP } from "@gsap/react";
import { useDebouncedValue, useViewportSize } from "@mantine/hooks";

// Registra el plugin ScrollTo para que GSAP pueda usarlo
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const AnchorText = () => {
  const container = useRef(null);

  const viewportSize = useViewportSize();
  const [debouncedViewportSize] = useDebouncedValue(viewportSize, 500)

useGSAP(() => {
    const mm = gsap.matchMedia();
    
    mm.add("(min-width: 1024px)", () => {
      const links = gsap.utils.toArray(".anchor_nav a");

      // Función definida para manejar el clic y poder removerla después
      //@ts-expect-error dev
      const handleLinkClick = (e) => {
        e.preventDefault();
        const target = e.currentTarget.getAttribute("href");
        if (target) {
          gsap.to(window, {
            duration: 1,
            scrollTo: target,
            ease: "power2.inOut",
          });
        }
      };

      // Añadir el event listener
      links.forEach((link) => {
        //@ts-expect-error dev
        link.addEventListener("click", handleLinkClick);
      });

      // Retrasar la creación del ScrollTrigger para evitar race conditions
      const pinTimeout = setTimeout(() => {
        //@ts-expect-error dev
        const navHeight = gsap.utils.toArray(".anchor_nav")[0].offsetHeight;
        
        ScrollTrigger.create({
          trigger: ".anchor_nav",
          start: "top top+=1%",
          endTrigger: ".anchor_text",
          end: `bottom top+=${navHeight}`,
          pin: true,
          pinSpacing: false,
          id: "id1",
        });
      }, 100);

      // Función de limpieza para cuando el componente se desmonte
      return () => {
        clearTimeout(pinTimeout);

        // Remover el event listener usando la misma referencia de la función
        links.forEach((link) => {
          //@ts-expect-error dev
          link.removeEventListener("click", handleLinkClick);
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
          <Text fontWeight='medium' extraClass="navbar_header" fontSize="M" color="white">Terms & Conditions</Text>
          <div className="a_cont">
            <a href="#acceptance-of-terms">1. Acceptance of Terms</a>
          </div>
          <div className="a_cont">
            <a href="#products-and-services">2. Products and Services</a>
          </div>
          <div className="a_cont">
            <a href="#orders-and-payments">3. Orders and Payments</a>
          </div>
          <div className="a_cont">
            <a href="#shipping-and-delivery">4. Shipping and Delivery</a>
          </div>
          <div className="a_cont">
            <a href="#returns-and-refunds">5. Returns and Refunds</a>
          </div>
          <div className="a_cont">
            <a href="#intellectual-property">6. Intellectual Property</a>
          </div>
          <div className="a_cont">
            <a href="#limitation-of-liability">7. Limitation of Liability</a>
          </div>
          <div className="a_cont">
            <a href="#privacy-policy">8. Privacy Policy</a>
          </div>
          <div className="a_cont">
            <a href="#user-conduct">9. User Conduct</a>
          </div>
          <div className="a_cont">
            <a href="#changes-to-terms">10. Changes to Terms & Conditions</a>
          </div>
          <div className="a_cont">
            <a href="#contact-information">11. Contact Information</a>
          </div>
        </nav>
       </div> 
        <nav className="anchor_nav_mobile">
          <div className="iconbox">
            <Text fontWeight="bold" fontSize="XXS" extraClass="icon_text">Last Updated: 03/11/25</Text>
            <img src="images/legal/thunder.png" alt="icon anchor navbar" />
          </div>
          <Text fontWeight='medium' extraClass="navbar_header" fontSize="M" color="white">Terms & Conditions</Text>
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

        <h3 id="acceptance-of-terms">1. Acceptance of Terms</h3>
        <p>
          By accessing or using our website, you acknowledge that you have read,
          understood, and agreed to these Terms and Conditions. If you do not
          agree with any part of these terms, please do not use our website. We
          reserve the right to update, modify, or replace any part of these
          Terms at our discretion. It is your responsibility to check this page
          periodically for changes.
        </p>

        <h3 id="products-and-services">2. Products and Services</h3>
        <p>
          Pluspalm specializes in designing and manufacturing synthetic
          roofing for huts. We aim to provide high-quality and durable products
          that are environmentally friendly.
        </p>

        <h4>2.1 Product Descriptions</h4>
        <p>
          All product descriptions, specifications, and prices are subject to
          change without notice. While we strive for accuracy, we do not
          guarantee that all information on our site is completely error-free.
          Any reliance on product descriptions is at your own risk.
        </p>

        <h4>2.2 Custom Orders</h4>
        <p>
          For custom roofing solutions, additional terms may apply. Please
          contact our team for detailed requirements, production timelines, and
          cost estimates.
        </p>

        <h4>2.3 Limited Warranty</h4>
        <p>
          Our products come with a limited warranty covering manufacturing
          defects for a specified period. This warranty does not cover damage
          caused by improper installation, misuse, or natural disasters.
        </p>

        <h3 id="orders-and-payments">3. Orders and Payments</h3>

        <h4>3.1 Order Processing</h4>
        <p>
          All orders are subject to acceptance and availability. We reserve the
          right to refuse or cancel an order at our discretion. In case of order
          cancellation, you will be notified and refunded promptly.
        </p>

        <h4>3.2 Pricing and Fees</h4>
        <p>
          Prices are displayed in [currency] and may be subject to applicable
          taxes, duties, and shipping fees. We strive to maintain accurate
          pricing, but errors may occur. In such cases, we will notify you
          before processing your order.
        </p>

        <h4>3.3 Payment Methods</h4>
        <p>
          We accept various payment methods, including credit/debit cards, bank
          transfers, and digital payment platforms. Payments must be completed
          before an order is processed and shipped.
        </p>

        <h3 id="shipping-and-delivery">4. Shipping and Delivery</h3>

        <h4>4.1 Shipping Policy</h4>
        <p>
          We offer worldwide shipping through trusted carriers. Shipping costs
          and estimated delivery times are provided at checkout. Please note
          that these estimates may vary based on your location and external
          factors beyond our control.
        </p>

        <h4>4.2 Delivery Issues</h4>
        <p>
          Pluspalm is not responsible for delays caused by third-party
          carriers, customs processes, or unforeseen circumstances. If your
          package is lost or damaged during transit, please contact our customer
          support team for assistance.
        </p>

        <h3 id="returns-and-refunds">5. Returns and Refunds</h3>

        <h4>5.1 Return Policy</h4>
        <p>
          We accept returns within [number] days of delivery, provided that the
          product is unused, in its original packaging, and accompanied by proof
          of purchase. Certain custom-made products may not be eligible for
          returns.
        </p>

        <h4>5.2 Refund Process</h4>
        <p>
          Once we receive and inspect the returned item, refunds will be
          processed within [number] business days. Refunds will be issued to the
          original payment method. Shipping costs are non-refundable.
        </p>

        <h3 id="intellectual-property">6. Intellectual Property</h3>
        <p>
          All content on this website, including but not limited to text,
          images, logos, graphics, and product designs, is the property of
          Pluspalm and is protected by intellectual property laws.
          Unauthorized reproduction, distribution, or modification of our
          content is strictly prohibited.
        </p>

        <h3 id="limitation-of-liability">7. Limitation of Liability</h3>
        <p>
          Pluspalm is not responsible for any direct, indirect, or incidental
          damages resulting from the use or inability to use our website or
          products. We provide our services `&quot;`as is`&quot;` without any express or
          implied warranties. You agree that any reliance on information or
          materials found on this website is at your own risk.
        </p>

        <h3 id="privacy-policy">8. Privacy Policy</h3>
        <p>
          Your personal information is handled according to our Privacy Policy,
          which explains how we collect, use, and protect your data. By using
          our website, you consent to the collection and processing of your
          personal information as described in our Privacy Policy.
        </p>

        <h3 id="user-conduct">9. User Conduct</h3>

        <h4>9.1 Prohibited Activities</h4>
        <p>
          Users are prohibited from engaging in unlawful or abusive activities
          on our website, including but not limited to:
        </p>
        <ul>
          <li>Posting false or misleading information</li>
          <li>Uploading harmful or malicious content</li>
          <li>Attempting to hack or disrupt website functionality</li>
          <li>Violating any applicable laws or regulations</li>
        </ul>

        <h4>9.2 Account Security</h4>
        <p>
          If you create an account on our website, you are responsible for
          maintaining the confidentiality of your login credentials. We are not
          liable for any unauthorized access to your account.
        </p>

        <h3 id="changes-to-terms">10. Changes to Terms and Conditions</h3>
        <p>
          We reserve the right to update these terms at any time. Any changes
          will be posted on this page, and your continued use of our website
          constitutes acceptance of the revised terms.
        </p>

        <h3 id="contact-information">11. Contact Information</h3>
        <p>
          If you have any questions regarding these Terms and Conditions, please
          contact us at example@testplaceholder.com.
        </p>
        <p>
          Thank you for choosing Pluspalm. We appreciate your trust in our
          products and services.
        </p>
      </div>
    </div>
    </section>

  );
};

export default AnchorText;