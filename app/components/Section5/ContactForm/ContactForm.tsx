"use client"
import { FormEvent, useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Bottom from "../../shared_components/Bottom/Bottom"
import "./styles.css"
import AnimatedSelect from "./AnimatedSelect";
import Text from "../../shared_components/Text/Text";
import Portal from "../../shared_components/Portal/Portal";
import { useVirtualKeyboardVisible } from "../../../hooks/useVirtualKeyboardVisible";


interface Props{
    blackButton?: boolean;
}

const ContactForm = ({ blackButton }: Props) => {

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });
    const [productValue, setProductValue] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [formResponse, setFormResponse] = useState<{ success: boolean; message: string } | null>(null);
        const responseRef = useRef<HTMLDivElement>(null);
        const [isMobile, setIsMobile] = useState(false);
    const isKeyboardVisible = useVirtualKeyboardVisible();

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 1024);
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

            useGSAP(() => {
        if (formResponse) {
            const fromY = isMobile ? 100 : 20;
            gsap.fromTo(responseRef.current, 
                { y: fromY, autoAlpha: 0 }, 
                { y: 0, autoAlpha: 1, duration: 0.5, ease: 'power3.out' }
            );
        }
    }, [formResponse, isMobile]);

    useEffect(() => {
        if (formResponse) {
            const timer = setTimeout(() => {
                gsap.to(responseRef.current, {
                    autoAlpha: 0,
                    y: isMobile ? 100 : 20,
                    duration: 0.5,
                    ease: 'power3.in',
                    onComplete: () => {
                        setFormResponse(null);
                    }
                });
            }, 4000);

            return () => clearTimeout(timer);
        }
    }, [formResponse, isMobile]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const send = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setFormResponse(null);

        if (!formData.name.trim()) {
            setFormResponse({ success: false, message: 'Please enter your full name.' });
            return;
        }
        // Validation
        const emailRegex = /^\S+@\S+\.\S+$/;
        if (!emailRegex.test(formData.email)) {
            setFormResponse({ success: false, message: 'Please enter a valid email address.' });
            return;
        }

        if (!formData.phone.trim()) {
            setFormResponse({ success: false, message: 'The phone field is empty.' });
            return;
        }
        const phoneRegex = /^[+]*[0-9]+$/;
        if (!phoneRegex.test(formData.phone)) {
            setFormResponse({ success: false, message: 'Phone number can only contain numbers' });
            return;
        }

        if (formData.phone.length < 7) {
            setFormResponse({ success: false, message: 'The phone field must have at least 7 characters.' });
            return;
        }

        if (productValue === "") {
            setFormResponse({ success: false, message: 'Please select a product.' });
            return;
        }

        if (formData.message.trim().length < 10) {
            setFormResponse({ success: false, message: 'The message field must have at least 10 characters.' });
            return;
        }

        setIsLoading(true);

        const dataToSend = { ...formData, type: productValue };

        try {
            const response = await fetch(process.env.NEXT_PUBLIC_API_URL as string || "https://api.pluspalm.com/api/contact", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(dataToSend),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Something went wrong. Please try again.');
            }

            setFormResponse({ success: true, message: 'Form submitted successfully!' });
            // Reset form
            setFormData({ name: '', email: '', phone: '', message: '' });
            setProductValue("");

        } catch (error) {
            console.log(error);
            const message = 'An unexpected error occurred.';
            setFormResponse({ success: false, message });
        } finally {
            setIsLoading(false);
        }
    };

            const responseElement = formResponse ? (
        <div ref={responseRef} className={`form-response ${isMobile ? 'toast' : ''} ${isKeyboardVisible ? 'keyboard-visible' : ''} ${formResponse.success ? 'success' : 'error'}`}>
            {formResponse.message}
        </div>
    ) : null;

    return (
        <form style={{ opacity: isLoading ? 0.5 : 1, pointerEvents: isLoading ? 'none' : 'auto', transition: 'opacity 0.3s ease' }} className="contact_form" onSubmit={send}>
            <div className="input_container">
                <input name="name" type="text" placeholder="Full Name" value={formData.name} onChange={handleInputChange} />
                <input name="email" type="email" placeholder="E-mail" value={formData.email} onChange={handleInputChange} />
            </div>
            <div className="input_container">
                <input name="phone" type="tel" placeholder="Phone Number" value={formData.phone} onChange={handleInputChange} />
                <AnimatedSelect
                    options={["bamboo", "palms"]}
                    placeholder="Select Bamboo or Palms"
                    value={productValue}
                    onChange={setProductValue}
                />
            </div>
            <textarea maxLength={1000} name="message" placeholder="Message" value={formData.message} onChange={handleInputChange} />

            <div className="btn_container">
                {!isMobile && responseElement}
                <a className='email only_visible_ipad' type="" target='_blank' rel="noopener noreferrer" href="mailto:example@testplaceholder.com">
                    <Text fontWeight='medium' fontSize='S'>
                        example@testplaceholder.com
                    </Text>
                </a>
                {blackButton ? (
                    <Bottom
                        extraClass="contact_submit_button"
                        bgColor="black"
                        arrowColor="white"
                        bgArrowColor="yellow"
                        textColor="white"
                        disabled={isLoading}
                    >
                        Submit
                    </Bottom>
                ) : (
                    <Bottom
                        extraClass="contact_submit_button"
                        bgColor="yellow"
                        arrowColor="yellow"
                        bgArrowColor="white"
                        textColor="white"
                        disabled={isLoading}
                    >
                        Submit
                    </Bottom>
                )}
            </div>

            {isMobile && <Portal>{responseElement}</Portal>}
        </form>
    );
}

export default ContactForm;
