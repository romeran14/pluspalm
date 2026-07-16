import Text from "@/app/components/shared_components/Text/Text"
import "./styles.css"
import { useDebouncedValue, useViewportSize } from "@mantine/hooks";

const BetterPerformance = () => {

      const viewportSize = useViewportSize();
      const [debouncedViewportSize] = useDebouncedValue(viewportSize, 300)
      const isMobile = debouncedViewportSize.width < 1025;

	return (
		<div className="better-performance">
			<Text variant="h2" fontSize="L" extraClass="header_better-performance fade-in-out">
                Better Performance
                {isMobile ?
                    <br  className="show_on_mobile"/> 
                    :     
                    <svg viewBox="0 0 54 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M53.0876 22.2023L32.0149 1.12965C31.0236 0.13838 29.4115 0.13838 28.4202 1.12965C27.4289 2.12092 27.4289 3.7331 28.4202 4.72437L45.1465 21.4507L2.7125 21.4561C1.3073 21.4561 0.16897 22.5945 0.168969 23.9997C0.168968 25.4049 1.3073 26.5432 2.7125 26.5432L45.1465 26.5378L28.4202 43.2641C27.4289 44.2554 27.4289 45.8676 28.4202 46.8588C29.4115 47.8501 31.0236 47.8501 32.0149 46.8588L53.0821 25.7916C54.0789 24.8058 54.0789 23.1936 53.0876 22.2023Z" fill="#AB8E4C"/>
                    </svg>
                    }
                without <br className="hide_on_mobile"/> Sacrificing<br className="show_on_mobile"/>  Aesthetic
		    </Text>
            <Text extraClass="desc_text fade-in-out-reverse">
                One of the biggest draws to this type of thatched roof is that it’s more durable and requires less maintenance than natural roofs. With that in mind, the production and installation process of synthetic palm thatched roofs provide a natural look. 
            </Text>
            <div className="divided_container">
                <img loading="lazy" className="better_performance_image enter-left" src="/images/product/better_performance.webp" alt="better performance image" />
                <div className="yellow_card enter-right">
                    <Text extraClass="card_upper_text" fontSize="S" color="white"  >Despite   <span>being manufactured</span>     from high-density polyethylene</Text>
                    <Text variant="h4" extraClass="header-of-divided-container" color="white" fontSize="L">Synthetic thatched roofs offer several eco-friendly benefits<img className="leaf" src="/images/product/leaf.png" alt="eco-friendly leaf image" /></Text>
                    <Text extraClass="card_lower_text" color="white-opaque" fontSize="S" >This style of roofing <span>ensures that fewer natural resources</span> are<br/> harvested to produce it.</Text>
                </div>
            </div>
	    </div>
	)
}

export default BetterPerformance
