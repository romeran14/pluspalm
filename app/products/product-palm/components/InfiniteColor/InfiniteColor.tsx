import Text from "@/app/components/shared_components/Text/Text"
import "./styles.css"
//import { useDebouncedValue, useViewportSize } from "@mantine/hooks";

const InfiniteColor = () => {

    //   const viewportSize = useViewportSize();
    //   const [debouncedViewportSize] = useDebouncedValue(viewportSize, 300)
    //   const isMobile = debouncedViewportSize.width < 768;

    //   if (isMobile) return null;
  return (
    <div className="infinite_color">
        <Text variant="h2" fontSize="L" color="white" extraClass="header_infinite_color fade-in-out">
            Infinite Color Options
        </Text>
        <div className="divided_section">
            <div className="text_half_box enter-left">
                <svg className="svg_icon" viewBox="0 0 112 112" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="56" cy="56" r="56" fill="#FCF6EC" fillOpacity="0.15"/>
                    <circle cx="56" cy="57" r="37" fill="#FCF6EC" fillOpacity="0.23"/>
                    <path d="M70.2827 66.5387C69.7413 66.0383 68.9456 65.9152 68.2647 65.8004C67.3214 65.6445 66.9604 65.4723 66.4108 64.9801C65.2378 63.9383 65.2378 62.4289 66.4108 61.3871L68.8964 59.1805C72.7026 55.8172 72.7026 50.3047 68.8964 46.9414C66.0909 44.4723 62.3257 43.25 58.4128 43.25C53.8437 43.25 49.0694 44.9152 45.3862 48.1801C38.5366 54.234 38.5366 64.1516 45.3862 70.2055C48.7905 73.216 53.3843 74.7172 57.9288 74.75H58.0683C62.6128 74.75 67.0917 73.2816 70.2745 70.4516C71.4558 69.4098 71.2581 67.4492 70.2827 66.5387Z" stroke="white" strokeWidth="2" strokeMiterlimit="10"/>
                    <path d="M46.8125 57.6875C48.2622 57.6875 49.4375 56.5122 49.4375 55.0625C49.4375 53.6128 48.2622 52.4375 46.8125 52.4375C45.3628 52.4375 44.1875 53.6128 44.1875 55.0625C44.1875 56.5122 45.3628 57.6875 46.8125 57.6875Z" fill="white"/>
                    <path d="M47.4688 66.1367C48.9185 66.1367 50.0938 64.9615 50.0938 63.5117C50.0938 62.062 48.9185 60.8867 47.4688 60.8867C46.019 60.8867 44.8438 62.062 44.8438 63.5117C44.8438 64.9615 46.019 66.1367 47.4688 66.1367Z" fill="white"/>
                    <path d="M53.375 52.4375C54.8247 52.4375 56 51.2622 56 49.8125C56 48.3628 54.8247 47.1875 53.375 47.1875C51.9253 47.1875 50.75 48.3628 50.75 49.8125C50.75 51.2622 51.9253 52.4375 53.375 52.4375Z" fill="white"/>
                    <path d="M56 72.043C58.1746 72.043 59.9375 70.2801 59.9375 68.1055C59.9375 65.9308 58.1746 64.168 56 64.168C53.8254 64.168 52.0625 65.9308 52.0625 68.1055C52.0625 70.2801 53.8254 72.043 56 72.043Z" fill="white"/>
                    <path d="M61.9062 52.4375C63.356 52.4375 64.5312 51.2622 64.5312 49.8125C64.5312 48.3628 63.356 47.1875 61.9062 47.1875C60.4565 47.1875 59.2812 48.3628 59.2812 49.8125C59.2812 51.2622 60.4565 52.4375 61.9062 52.4375Z" fill="white"/>
                </svg>
                <Text extraClass="infinite_header" variant="h4" color="white" fontSize="M">We are committed to delivering<br/> high-quality, customizable solutions<br/>  in synthetic thatch to meet the<br/>  diverse needs of our clients.</Text>
                <Text extraClass="infinite_text_opaque"  color="white-opaque" fontSize="S">We understand that every project is unique, which is why we offer a broad selection of synthetic thatch options in a wide range of colors — from natural tones that mimic traditional thatching to bold, custom hues that align with your brand or design vision.</Text>
                <Text extraClass="infinite_text_white" color="white" fontSize="S">All you need to do is reach out to us with your requirements, and we’ll take care of the rest</Text>
            </div>
            <img loading="lazy" className="image_half_box enter-right" src="/images/product/infinite.webp" alt="color options" />
        </div>
    </div>
  )
}

export default InfiniteColor