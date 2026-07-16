import Text from '@/app/components/shared_components/Text/Text';
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';
import { EffectFade, Navigation, Pagination} from 'swiper/modules';
import "./styles.css";  
import { Fragment } from 'react';


const carouselItems = [
    {
        key: 1,
        src: "1_image.webp",
        src_icon: "1_icon.png",
        alt: "Our Successful Story 1",
        title: <Fragment>Founded in 2023 by roofing <br/> veterans with over 25 years <br/> of experience</Fragment>,
        text:[<Fragment key={1}> <span> Pluspalm </span> began its mission to make a meaningful environmental impact</Fragment>,<Fragment key={2}>Seeing the growing concern around overharvesting, <span>Pluspalm set out to address this issue head-on.</span></Fragment>]
    },
        {
        key: 2,
        src: "2_image.webp",
        src_icon: "1_icon.png",
        alt: "Our Successful Story 1",
        title: <Fragment>Founded in 2023 by roofing <br/> veterans with over 25 years <br/> of experience</Fragment>,
        text:[<Fragment key={1}> <span> Pluspalm </span> began its mission to make a meaningful environmental impact</Fragment>,<Fragment key={2}>Seeing the growing concern around overharvesting, <span>Pluspalm set out to address this issue head-on.</span></Fragment>]
    },
        {
        key: 3,
        src: "3_image.webp",
        src_icon: "1_icon.png",
        alt: "Our Successful Story 1",
        title: <Fragment>Founded in 2023 by roofing <br/> veterans with over 25 years <br/> of experience</Fragment>,
        text:[<Fragment key={1}> <span> Pluspalm </span> began its mission to make a meaningful environmental impact</Fragment>,<Fragment key={2}>Seeing the growing concern around overharvesting, <span>Pluspalm set out to address this issue head-on.</span></Fragment>]
    },
]

const OurSuccesfulStoryCarousel = () => {
  return (
    <div className='our_successfull_story'>
        <Text extraClass='fade-in-out' color='white' fontSize='L' variant='h2'>Our Successful Story</Text>
		<Swiper 
         spaceBetween={30}
            slidesPerView={1}
            effect={'fade'}
            navigation={true}
            pagination={{
              clickable: true,
            }}
            fadeEffect={{ crossFade: true }}
            modules={[EffectFade, Navigation, Pagination]}
            className="mySwiper_our_successfull_story"
          
            >
			{carouselItems.map(({key,src,src_icon,alt,title,text}) => (
				<SwiperSlide key={key}>
                    <div className="divided_slide">
                        <div className='text_container'>
                            <img className='slide-icon' src={`/images/about-us/our_story_carousel/${src_icon}`} alt='icon slide' />
                            <Text fontSize='M' color='white'>{title}</Text>
                            {text.map((item, index) => (
                                <Text fontSize='S' extraClass='parragraph_slide' color='white-opaque' key={`${index}-${key}`}>{item}</Text>
                            ))}
                        </div>
                        <img style={{pointerEvents:'none'}} className='slide_image_w' src={`/images/about-us/our_story_carousel/${src}`} alt={alt} />
                    </div>
					
				</SwiperSlide>
			))}
		</Swiper>
    </div>
  )
}

export default OurSuccesfulStoryCarousel