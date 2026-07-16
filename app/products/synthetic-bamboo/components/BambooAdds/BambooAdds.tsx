import Text from "@/app/components/shared_components/Text/Text"
import "./styles.css"

const BambooAdds = () => {
  return (
    <div className="bamboo-adds">
        <Text variant="h2" extraClass="bamboo_header fade-in-out" fontSize="L">Bamboo <img className="bamboo_icon" src="/images/product/synthetic-bamboo/bamboo.png" alt="bambo icon" /> 
        adds   <img className="roof_picture" src="/images/product/synthetic-bamboo/roof.png" alt="roof picture" /> 
        a<br className="show_on_mobile"/> natural and warm<br className="hide_on_mobile"/> touch to<br className="show_on_mobile"/> commercial <img className="our_work" src="/images/product/synthetic-bamboo/our_work.webp" alt="our work picture" /><br className="show_on_mobile"/>
        establishments,<br className="hide_on_mobile"/>  eco-lodges<br className="show_on_mobile"/>  <img className="stars_icon" src="/images/product/synthetic-bamboo/stars.png" alt="stars icon" />   and restaurants.</Text>
        <Text extraClass="bamboo_desc fade-in-out-reverse" fontSize="S">
            By using synthetic materials for your home, such as synthetic bamboo<br className="hide_on_mobile"/>  fancy supplies, 
            <span> you are helping to reduce the environmental impacts</span><br className="hide_on_mobile"/>  associated with excessive bamboo harvesting. 
        </Text>
    </div>
  )
}

export default BambooAdds