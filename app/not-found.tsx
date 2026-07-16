import Link from 'next/link';
import Bottom from './components/shared_components/Bottom/Bottom';
import ContactForm from './components/Section5/ContactForm/ContactForm';
import Footer from './components/Footer/Footer';
import Text from './components/shared_components/Text/Text';
import Section5 from './components/Section5/Section5';

    export default function NotFound() {
      return (
        <div className='not-found'>
            <div className="banner_not_found">
                <p className='not_found_status'>404</p>
                <div className="text_box_not_found">
                    <Text extraClass='header_not_found' variant='h1' color='white' fontSize='S'>Page Not Found</Text>
                    <Text extraClass='description_not_found' fontSize='S'>Don&apos;t worry about a thing. &apos;Cause every little<br className='hide_mobile'/> link&apos;s<br className='show_mobile'/> gonna be all right. Something sounds<br className='hide_mobile'/> wrong...<br className='show_mobile'/> changing track in a bit.</Text>
                    <Bottom extraClass='btn_not_found' bgArrowColor='black' borderColor='light-border' textColor='white' bgColor='yellow' >
                        <Link scroll={false} href="/">Return home</Link>
                    </Bottom>
                </div>
            </div>
          <Section5/>
          <Footer/>
        </div>
      );
    }