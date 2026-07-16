import Text from "@/app/components/shared_components/Text/Text";
import "./styles.css";
import Bottom from "@/app/components/shared_components/Bottom/Bottom";
import Link from "next/link";
// AnimatedCard se importa o define aquí arriba
import AnimatedCard from './AnimatedCard'; 

// Datos de las tarjetas para mantener el JSX limpio
const benefitsData = [
    {
        number: "01",
        title: "Durable",
        imageUrl: "/images/product/synthetic-bamboo/swipe_card1.webp",
        altText: "Durable",
        description: (
            <>
                <span>Our synthetic bamboo product is more durable than natural bamboo.</span> Our product is more resistant to severe weather, such as strong winds and heavy rain.
            </>
        ),
    },
    {
        number: "02",
        title: "Fire Resistant",
        imageUrl: "/images/product/synthetic-bamboo/swipe_card2.webp",
        altText: "Fire Resistant",
        description: (
            <>
                <span>One of the best properties of synthetic bamboo product made from HDPE (high-density polyethylene)</span> is its fire-retardant properties.
            </>
        ),
    },
    {
        number: "03",
        title: "Cost Effective",
        imageUrl: "/images/product/synthetic-bamboo/swipe_card3.webp",
        altText: "Cost Effective",
        description: (
            <>
                <span>Synthetic bamboo is easy to install. It comes in a variety of design options to ensure you have a decoration solution that matches the look and feel of your building.</span>It’s also a relatively UV-stable product, ensuring it won’t fade or bleach from sun exposure.
            </>
        ),
    },
];


const BenefitsOfSyntheticBamboo = () => {
    // Ya no necesitamos el observer aquí
    return (
        <div className='benefits-of-synthetic-bamboo'>
            <Text color="white" extraClass="fade-in-out" fontSize="L">Benefits of<br className="hide_mobile"/> Synthetic Bamboo </Text>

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

            <Bottom extraClass="center_bottom" borderColor="light-border" bgArrowColor="yellow" textColor="white" bgColor="black" arrowColor="white">
                <Link scroll={false} href={"/contact-us"}>Get palm thatch roofing</Link>
            </Bottom>
        </div>
    );
}

export default BenefitsOfSyntheticBamboo;