import Text from "@/app/components/shared_components/Text/Text"
import Bottom from "@/app/components/shared_components/Bottom/Bottom"
import Link from "next/link"
import "./styles.css"
import { memo } from "react"
import AnimatedCard from "./AnimatedCard"

// Define benefitsData con la estructura del componente de referencia
const benefitsData = [
    {
        number: "01",
        title: "Durable",
        imageUrl: "/images/products/1.webp",
        altText: "Durable",
        description: (
            <>
                <span>Our synthetic palm thatch roofing is more durable than natural thatch roofing.</span> Our roofing is more resistant to severe weather such as strong winds and heavy rain.
            </>
        ),
    },
    {
        number: "02",
        title: "Pest & Fire Resistant",
        imageUrl: "/images/products/2.webp",
        altText: "Pest & Fire Resistant",
        description: (
            <>
                <span>Our thatch roofs are resistant to many common pests </span> and have minimal upkeep compared to natural thatch roofing. They also boast excellent fire-retardant properties.
            </>
        ),
    },
    {
        number: "03",
        title: "Cost Effective",
        imageUrl: "/images/products/3.webp",
        altText: "Cost Effective",
        description: (
            <>
                <span>Synthetic palm thatch roofing is easy to install. It comes in a variety of design</span>  options to ensure you have a roofing solution that matches your brand whether you’re opening a tropical-themed restaurant or renovating a resort property. 
            </>
        ),
    },
];

const BenefitsOfSynthetic = () => {


  return (
    <div className='benefits-of-synthetic'>
        <Text extraClass="fade-in-out" fontSize="L">Benefits of<br className="show_mobile"/> Synthetic<br className="hide_mobile"/> Palm<br className="show_mobile"/> Thatch Roofing</Text>

            <div className="moving_cards_containers">
                {benefitsData.map((benefit, index) => (
                    <AnimatedCard
                        key={benefit.number}
                        index={index} // Pasamos el índice para el delay
                        number={benefit.number}
                        title={benefit.title}
                        imageUrl={benefit.imageUrl}
                        altText={benefit.altText}
                        description={benefit.description}
                    />
                ))}
            </div>

        <Bottom  extraClass="center_bottom" bgArrowColor="white" textColor="white"  bgColor="yellow" arrowColor="yellow" ><Link scroll={false} href={"/contact-us"}>Get palm thatch roofing</Link></Bottom>
    </div>
  )
}

export default memo(BenefitsOfSynthetic) 