import Text from '../shared_components/Text/Text';
import ContactForm from './ContactForm/ContactForm';
import { FC, PropsWithChildren } from 'react';
import "./styles.css";

interface Props {
    children?: React.ReactNode;
    urlImage?: string;
}

const Section5:FC<PropsWithChildren<Props>> = ({children}) => {



    return (
        <section className="section section5 panel">
            <>
            {children}
            </>
                <div className="parallax_container">
                    <div className="contact_banner"  data-speed="0.75"  ></div>
                </div>
            <div className="contact_container">
                <div className="text_box">
                    <div className="upper_text">
                    <Text fontSize='XXL' variant='h2'>
                        Get in touch<br/>with Pluspalm
                    </Text>
                    <Text extraClass='have_a_question'  fontWeight='medium' >Have a question or need assistance? Contact us and our team at Pluspalm will get back to you as soon as possible.</Text>
                    </div>
                   <a className='email' type="" target='_blank' rel="noopener noreferrer" href="mailto:example@testplaceholder.com">
                        <Text fontWeight='medium' fontSize='S'>
                        example@testplaceholder.com
                        </Text>
                    </a>
                   
                </div>
                <ContactForm/>
            </div>
        </section>
    );
};

export default Section5;