import Text from "@/app/components/shared_components/Text/Text"
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import { useDebouncedValue, useViewportSize } from '@mantine/hooks';
import { Navigation } from 'swiper/modules';
import "./styles.css"


const carouselImages = [
    {
       client:"Ana Rodríguez",
       url:"1",
       text:"The quality of Pluspalm synthetic thatch roofs exceeded our expectations. They look completely natural and require zero maintenance",
       id:1,
       role:"Architectural Designer",
       calification:5
    },
    {
       client:"Luke Jhonson Jr.",
       url:"2",
       text:"We installed Pluspalm artificial bamboo in our resort, and the result was stunning — durable, elegant, and completely weather-resistant.",
       id:2,
       role:"Operations Manager",
       calification:5      
    },
    {
       client:"Anwali Jadesh",
       url:"3",
       text:"Combining modern design with sustainable materials has never been easier. Pluspalm is, without a doubt, our go-to partner.",
       id:3,
       role:"Interior Designer",
       calification:4
    },
    {
       client:"George Joel",
       url:"3",
       text:"Excellent service and outstanding product quality. Our clients are always amazed by how realistic the thatch finish looks.",
       id:33,
       role:"Builder & Contractor",
       calification:4
    },
    {
       client:"Mary A. Leal",
       url:"4",
       text:"We chose Pluspalm for their innovation and authenticity. Every product reflects a true commitment to excellence.",
       id:4,
       role:"Real Estate Developer",
       calification:5
    },
    {
       client:"Mikkel Owens",
       url:"2",
       text:"The roofs keep their color and texture year after year. It's the best investment we've made for our outdoor spaces",
       id:6,
       role:"Establishment Owner",
       calification:4
    },
    {
       client:"Ana Rodríguez",
       url:"1",
       text:"The quality of Pluspalm synthetic thatch roofs exceeded our expectations. They look completely natural and require zero maintenance",
       id:1,
       role:"Architectural Designer",
       calification:5
    },
    {
       client:"Luke Jhonson Jr.",
       url:"2",
       text:"We installed Pluspalm artificial bamboo in our resort, and the result was stunning — durable, elegant, and completely weather-resistant.",
       id:2,
       role:"Operations Manager",
       calification:5      
    },
    {
       client:"Anwali Jadesh",
       url:"3",
       text:"Combining modern design with sustainable materials has never been easier. Pluspalm is, without a doubt, our go-to partner.",
       id:3,
       role:"Interior Designer",
       calification:4
    },
    {
       client:"George Joel",
       url:"3",
       text:"Excellent service and outstanding product quality. Our clients are always amazed by how realistic the thatch finish looks.",
       id:33,
       role:"Builder & Contractor",
       calification:4
    },
    {
       client:"Mary A. Leal",
       url:"4",
       text:"We chose Pluspalm for their innovation and authenticity. Every product reflects a true commitment to excellence.",
       id:4,
       role:"Real Estate Developer",
       calification:5
    },
    {
       client:"Mikkel Owens",
       url:"2",
       text:"The roofs keep their color and texture year after year. It's the best investment we've made for our outdoor spaces",
       id:6,
       role:"Establishment Owner",
       calification:4
    },
]


const Testimonials = () => {

    const viewportSize = useViewportSize();
    const [debouncedViewportSize] = useDebouncedValue(viewportSize, 500)
    const isMobile = debouncedViewportSize.width < 980;
  
    let slidesPerView = 3.25
    let spaceBetween = 30
    if (isMobile) {
      slidesPerView = 1.35
      spaceBetween = 15
    }

  return (
    <div className="testimonials" >
        <img src="/images/home/testimonials.webp" loading="lazy" className="testimonial-title-img fade-in-out" alt="testimonials" />
        <Text fontSize="L" variant="h2" color="white" extraClass="header_with_image fade-in-out" >
            What our clients say
        </Text>
        <Text color="white-opaque" extraClass="at_workGD fade-in-out-reverse">
          Snippets of client reviews emphasizing quality and reliability.
        </Text>

        <Swiper 
            loop={true}
            slidesPerView={slidesPerView}
            initialSlide={1.3}
            spaceBetween={spaceBetween}
            grabCursor
            navigation={true}
            modules={[Navigation]}
            className="mySwiper_hear_from_hour_clients fade-in-out-reverse"
            
            >
                {carouselImages.map(({ text, client, role, calification }, index) => {
                const { filledStars, emptyStars } = getStars(calification);

                return (
                    <SwiperSlide key={index}>
                    <div className="card_client">
                        <Text color="white" fontSize="S" extraClass="text_yellow">
                        {text}
                        </Text>
                        <div className="client_box">
                        <div className="client_info">
                            <Text variant="h5" color="white-opaque" fontSize="XS">
                            {client}
                            </Text>
                            <Text variant="h5" color="yellow" fontSize="XXS" extraClass="role_text">
                            {role}
                            </Text>
                        </div>
                        <div className="stars-container">
                            {filledStars.map((src, i) => (
                            <img key={`filled-${i}`}  src={src} alt="filled star" />
                            ))}
                            {emptyStars.map((src, i) => (
                            <img key={`empty-${i}`}  src={src} alt="empty star" />
                            ))}
                        </div>
                        </div>
                    </div>
                    </SwiperSlide>
                );
                })}
        </Swiper>
    </div>
  )
}

export default Testimonials

const getStars = (calification: number) => {
  const maxStars = 5;
  const filledStars = Math.min(calification, maxStars); // Asegura que no exceda el máximo
  const emptyStars = maxStars - filledStars;

  return {
    filledStars: Array(filledStars).fill("/icons/star-fill.png"), // Rutas de estrellas llenas
    emptyStars: Array(emptyStars).fill("/icons/star-empty.png"), // Rutas de estrellas vacías
  };
};