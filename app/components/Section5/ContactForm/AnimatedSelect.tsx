"use client"
import { useState, useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import "./select_styles.css";

interface AnimatedSelectProps {
    options: string[];
    placeholder: string;
    value: string;
    onChange: (value: string) => void;
}

const AnimatedSelect = ({ options, placeholder, value, onChange }: AnimatedSelectProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    useGSAP(() => {
        if (!dropdownRef.current) return;
        const dropdownMenu = dropdownRef.current;
        
        if (isOpen) {
            gsap.to(dropdownMenu, {
                opacity: 1,
                height: "auto",
                duration: 0.3,
                ease: "power2.out",
                display: "block",
            });
        } else {
            gsap.to(dropdownMenu, {
                opacity: 0,
                height: 0,
                duration: 0.2,
                ease: "power2.in",
                onComplete: () => {
                    if (dropdownMenu) {
                        gsap.set(dropdownMenu, { display: "none" });
                    }
                }
            });
        }
    }, [isOpen]);

    const handleOptionClick = (option: string) => {
        onChange(option);
        setIsOpen(false);
    };

    return (
        <div className="custom-select">
            <button
                type="button"
                className={`select-header ${value ? 'selected' : ''}`}
                onClick={() => setIsOpen(!isOpen)}
            >
                <span>{value || placeholder}</span>
                <svg className={`arrow ${isOpen ? 'up' : ''}`} viewBox="0 0 11 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1.57351 1C1.66485 1 1.75618 1.02844 1.8258 1.08577L5.71707 4.2911L9.60835 1.08623C9.74758 0.971562 9.97314 0.971562 10.1124 1.08623C10.2516 1.20091 10.2516 1.38668 10.1124 1.50135L5.96881 4.914C5.82958 5.02867 5.60402 5.02867 5.46479 4.914L1.32122 1.50135C1.18199 1.38668 1.18199 1.20091 1.32122 1.08623C1.39084 1.02844 1.48218 1 1.57351 1Z" fill="currentColor" stroke="currentColor"/>
                </svg>
            </button>
            <div ref={dropdownRef} className="select-options-container">
                <ul className="select-options">
                    {options.map((option, index) => (
                        <li
                            key={index}
                            onClick={() => handleOptionClick(option)}
                            className={option === value ? 'active' : ''}
                        >
                            {option}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default AnimatedSelect;