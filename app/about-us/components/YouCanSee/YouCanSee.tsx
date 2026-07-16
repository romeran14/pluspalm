import Text from "@/app/components/shared_components/Text/Text"
import Bottom from "@/app/components/shared_components/Bottom/Bottom"
import Link from "next/link"
import "./styles.css"

const YouCanSee = () => {



  return (
    <div className="you-can-see">
        <div className="yellow_card enter-left-bigger">
             <Text  extraClass="corner_text" color="white" fontSize="XS">
                See Our Work
            </Text>
            <Text variant="h3" fontSize="M" extraClass="card_header" color="white">
              You can see our synthetic<br/> roofing solutions at a variety<br/> of locations, including resorts, condos, restaurants, and<br/> more.
            </Text>
            <Text fontSize="S" color="white-opaque" extraClass="card_description" >
              You can see our synthetic roofing solutions at a variety of locations, including resorts, condos, restaurants, and more.
            </Text>
            <Bottom bgColor="yellow" textColor="white" bgArrowColor="white" arrowColor="yellow">
                <Link scroll={false} href={"/contact-us"}>Contact us today</Link>
            </Bottom>
        </div>
        <div className="three_picture enter-right-bigger">
            <img className="main_image_1" src="/images/about-us/you_can_see/1.webp" alt="" />
            <div className="mini_divided">
                <img className="mini_image_2" src="/images/about-us/you_can_see/2.webp" alt="" />
                <img className="mini_image_3" src="/images/about-us/you_can_see/3.webp" alt="" />
            </div>
        </div>
    </div>
  )
}

export default YouCanSee