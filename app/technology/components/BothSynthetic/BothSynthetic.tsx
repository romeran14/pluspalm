import Text from "@/app/components/shared_components/Text/Text"
import "./styles.css"
import { useDebouncedValue, useViewportSize } from "@mantine/hooks";

const BothSynthetic = () => {

      const viewportSize = useViewportSize();
      const [debouncedViewportSize] = useDebouncedValue(viewportSize, 500)
      const isMobile = debouncedViewportSize.width < 1025;

    return (
        <div className="both-synthetic">

            <div className="yellow_card enter-left">
                <div className="icon_box">
                    <Text extraClass="card_upper_text" fontSize="S" color="white"  ><span>About our products</span></Text>
                    <img className="leaf" src="/images/product/leaf.png" loading="lazy" alt="eco-friendly leaf image" />
                </div>
                <Text variant="h4" extraClass="card_header_text" fontSize="L" color="white"  >Both <span className="opaque_span">synthetic thatch</span><br/> roofing and <span className="opaque_span">synthetic<br/> bamboo </span> represent<br className="show_mobile"/> a more<br className="hide_mobile"/> modern solution to<br className="show_mobile"/> an<br className="hide_mobile"/> ancient problem. </Text>
                <Text extraClass="first_p" color="white" fontSize="S"><span className="opaque_span">Traditionally,</span> thatch roofs were used as effective barriers to prevent wind and water intrusion into a structure. <span className="opaque_span">Natural products were used prior to the advancement in</span> manufacturing technology.</Text>
                <Text extraClass="second_p"  color="white" fontSize="S">However, now there’s no need to rely on harvesting natural resources when better alternatives are on the table.</Text>
            </div>

            <div className="image_cont enter-right">
                <img className="both_image" loading="lazy" src={isMobile?"/images/technology/both_mobile.webp":"/images/technology/both.webp"} alt="Both synthetic thatch roofing" />
                <img className="both_image2" loading="lazy" src="/images/technology/both2.webp" alt="synthetic bamboo" />
            </div>
            
        </div>
    )
}

export default BothSynthetic
