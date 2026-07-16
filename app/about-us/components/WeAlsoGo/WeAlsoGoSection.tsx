import Text from "@/app/components/shared_components/Text/Text"
import "./styles.css"

const WeAlsoGoSection = () => {
  return (
    <div className="we-also-go-section">

      <div className="bg_box">
        <Text extraClass="fade-in-out " variant="h3" color="white" fontSize="L">
          We also go the extra mile<br className="show_mobile"/> by teaming up<br className="hide_mobile"/> with<br className="show_mobile"/> international partners to<br className="show_mobile"/> make sure<br className="hide_mobile"/>  our<br className="show_mobile"/> distribution is as smooth<br className="show_mobile"/> and<br className="hide_mobile"/>  customized as<br className="show_mobile"/> possible.
        </Text>
        <Text extraClass="we_work fade-in-out-reverse " color="white" fontSize="XXS">
          We work closely with local experts, ensuring our solutions fit each region’s unique needs—getting<br className="hide_mobile"/> the right products to the right places in the most efficient<br className="show_mobile"/> way possible.
        </Text>
      </div>

      <div className="divided_section">
        <div className="our_goal half_box enter-left">
          <Text variant="h4" fontSize="L">
            Our goal is to simplify consumers&apos; access to quality products 
          </Text>
          <div className="arrow_text_box">
            <svg  viewBox="0 0 65 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 40H0V41H1V40ZM64.7071 40.7071C65.0976 40.3166 65.0976 39.6834 64.7071 39.2929L58.3431 32.9289C57.9526 32.5384 57.3195 32.5384 56.9289 32.9289C56.5384 33.3195 56.5384 33.9526 56.9289 34.3431L62.5858 40L56.9289 45.6569C56.5384 46.0474 56.5384 46.6805 56.9289 47.0711C57.3195 47.4616 57.9526 47.4616 58.3431 47.0711L64.7071 40.7071ZM1 0H0V2.5H1H2V0H1ZM1 7.5H0V12.5H1H2V7.5H1ZM1 17.5H0V22.5H1H2V17.5H1ZM1 27.5H0V32.5H1H2V27.5H1ZM1 37.5H0V40H1H2V37.5H1ZM1 40V41H3.625V40V39H1V40ZM8.875 40V41H14.125V40V39H8.875V40ZM19.375 40V41H24.625V40V39H19.375V40ZM29.875 40V41H35.125V40V39H29.875V40ZM40.375 40V41H45.625V40V39H40.375V40ZM50.875 40V41H56.125V40V39H50.875V40ZM61.375 40V41H64V40V39H61.375V40Z" fill="#121212"/>
            </svg>
            <Text  fontSize="S" extraClass="arrow_text">
              and foster growth opportunities for partner businesses worldwide.
            </Text>
          </div>
          <div className="black_text_box">
            <Text  fontSize="S">
                <span className="border_span">Pluspalm</span> is redefining what it means  <span className="light_text">to connect businesses and customers</span> with the <span className="light_text">best products and services</span> through our logistics expertise, expansive distribution network, and commitment to customer satisfaction.
            </Text>
          </div>

        </div>
        <div className="business_that_grows half_box enter-right">
             <Text  extraClass="fixed_corner" color="white" fontSize="S">
                <span className="border_span">What our CEO say</span> 
            </Text>
            <Text variant="h4" fontSize="L" color="white">
              “Business that grows<br/> beyond expectations<br className="hide_mobile "/> with<br className="show_on_table"/> scalable structure” 
            </Text>
        </div>
      </div>
    </div>

  )
}

export default WeAlsoGoSection