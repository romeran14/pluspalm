"use client";
import Footer from "../components/Footer/Footer";
import ContactBanner from "./components/ContactBanner/ContactBanner";
import "./styles.css"


export default function Page() {

  // useEffect(() => {
  //   window.scrollTo(0, 0); // Scrolls to the top-left corner
  // }, []);
  return (
        <div id="contact-us">
          <ContactBanner/>
          <Footer />
        </div>
  );
}