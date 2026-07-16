import { useIntersectionObserver } from "@/app/hooks/useInterceptorObserver";
import Text from "@/app/components/shared_components/Text/Text";
import { useEffect, useRef } from "react";

const AnimatedCard = ({ number, title, description, imageUrl, altText, index }) => {
    const [targetRef, isIntersecting] = useIntersectionObserver({
        options: {
            threshold: 0.95,
         
            // Esto hace que el "techo" del viewport sea 150px más bajo.
            // El trigger de salida se activará antes.
            rootMargin: '-350px 0px 0px 0px' 
        },
    });

    // --- El resto del código no necesita ningún cambio ---
    const lastScrollY = useRef(0);
    const isScrollingUp = useRef(false);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            isScrollingUp.current = currentScrollY < lastScrollY.current;
            lastScrollY.current = currentScrollY;
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const cardElement = targetRef.current;
        if (cardElement) {
            if (isIntersecting) {
                cardElement.classList.add("intercepted");
            } else {
                if (isScrollingUp.current) {
                    cardElement.classList.remove("intercepted");
                }
            }
        }
    }, [isIntersecting, targetRef]);

    return (
        <div 
            ref={targetRef} 
            className="moving_card" 
            style={{ '--delay-index': index }} 
        >
            <div className="title_container">
                <Text fontWeight="bold" extraClass="bg_yellow_opaque" color="yellow" fontSize="S">{number}</Text>
                <Text color="white" extraClass="benefit_title" fontSize="M">{title}</Text>
            </div>
            <div className="image_container_moving">
                <img src={imageUrl} loading="lazy" decoding="async" alt={altText} />
            </div>
            <Text color="white" extraClass="description_benefit" fontSize="XXS">
                {description}
            </Text>
        </div>
    );
};

export default AnimatedCard;