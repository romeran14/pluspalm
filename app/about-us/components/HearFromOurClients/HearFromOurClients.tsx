import Text from "@/app/components/shared_components/Text/Text"
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { useDebouncedValue, useViewportSize } from '@mantine/hooks';
import { Autoplay, Navigation } from 'swiper/modules';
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
       text:"We installed Pluspalm artificial bamboo in our resort, and the result  was stunning — durable, elegant, and completely weather-resistant.",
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
       text:"The roofs keep their color and texture year after year. It’s the best investment we’ve made for our outdoor spaces",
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
       text:"We installed Pluspalm artificial bamboo in our resort, and the result  was stunning — durable, elegant, and completely weather-resistant.",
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
       text:"The roofs keep their color and texture year after year. It’s the best investment we’ve made for our outdoor spaces",
       id:6,
       role:"Establishment Owner",
       calification:4
    },
]


const HearFromOurClients = () => {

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
    <div className="hear_from_hour_clients" >
        <img className="image_only_mobile" src="/images/about-us/hear_from_our_clients/header.png" alt="quote icon" />
        <Text fontSize="L" variant="h2" extraClass="header_with_image fade-in-out" >
            Hear From
            <span>
                <img src="/images/about-us/hear_from_our_clients/header.png" alt="quote icon" />
            </span>
            Our Clients
        </Text>
        <Text color="black-opaque" extraClass="at_workGD fade-in-out-reverse">
          <span>At Pluspalm,</span> we take pride in delivering the best and providing eco-responsible, durable roofing products that exceed expectations. <span>Here’s what our industry clients have to say about the quality, authenticity, and reliability</span> of our synthetic thatched roofs and bamboo materials.
        </Text>

        		<Swiper 
            loop={true}
            autoplay={{
                delay: 4000,
                disableOnInteraction: false,
            }}
            slidesPerView={slidesPerView}
            initialSlide={0.3}
            spaceBetween={spaceBetween}
            grabCursor
            navigation={true}
            modules={[Navigation, Autoplay]}
            className="mySwiper_hear_from_hour_clients"
            
            >
                {carouselImages.map(({ text, client, role, calification }, index) => {
                const { filledStars, emptyStars } = getStars(calification);

                return (
                <SwiperSlide key={index}>
                  <div className="card_client">
                    <Text color="yellow" fontSize="S" extraClass="text_yellow" >
                      {text}
                    </Text>
                    <div className="client_box">
                        
                        <div className="client_info">
                          <Text variant="h5" color="black-opaque" fontSize="XS">{client}</Text>
                          <Text variant="h5" color="yellow" fontSize="XXS">{role}</Text>
                        </div>
                       <div className="stars-container">
                            {filledStars.map((src, i) => (
                            <img key={`filled-${i}`}  src={src} alt="filled star" />
                            ))}
                            {emptyStars.map((src, i) => (
                            <img key={`empty-${i}`} src={src} alt="empty star" />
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

export default HearFromOurClients

const getStars = (calification: number) => {
  const maxStars = 5;
  const filledStars = Math.min(calification, maxStars); // Asegura que no exceda el máximo
  const emptyStars = maxStars - filledStars;

  return {
    filledStars: Array(filledStars).fill("/icons/star-fill.png"), // Rutas de estrellas llenas
    emptyStars: Array(emptyStars).fill("/icons/star-empty.png"), // Rutas de estrellas vacías
  };
};