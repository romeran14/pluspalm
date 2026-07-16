import Lottie, { LottieRefCurrentProps } from 'lottie-react'
import lottieData from "./voice-wave.json"
import { memo, useLayoutEffect, useRef, MouseEvent, useCallback } from 'react'
import "./styles.css"



const AudioPlayer = () => {
    const refLottie = useRef<LottieRefCurrentProps | null>(null)
    const audioPlayer = useRef<HTMLDivElement>(null)
    const audioElement = useRef<HTMLAudioElement>(null)
    const firstInteractionOccurred = useRef(false);


    const toggleMusic = useCallback((e?: MouseEvent<HTMLDivElement>) => {
        e?.preventDefault();
        const audio = audioElement.current;
        if (!audio) return;

        if (!firstInteractionOccurred.current) {
            firstInteractionOccurred.current = true;
        }

        if (audio.muted) {
            audio.muted = false;
            audio.volume = 0.05;
        }

        if (audio.paused) {
            audio.play();
            refLottie.current?.play();
        } else {
            audio.pause();
            refLottie.current?.pause();
        }
    }, []);


    useLayoutEffect(() => {
        if (window.innerWidth < 1024 || !audioPlayer.current) return;

        const handleInteraction = () => {
            if (!firstInteractionOccurred.current) {
                toggleMusic();
            }
        };

        window.addEventListener('click', handleInteraction, { once: true });

        return () => {
            window.removeEventListener('click', handleInteraction);
        };
    }, [toggleMusic]);

    return (
            <div ref={audioPlayer} className='audio-player'>
             <Lottie
                onClick={(e) =>toggleMusic(e)}
                lottieRef={refLottie}
                className={'zaudio_btn'}
                animationData={lottieData}
                loop={true}
                autoplay={false}
            />
            <audio  muted ref={audioElement} id="audio-element" src="/audio/audio.mp3" loop />
        </div>
    )
}

export default memo(AudioPlayer);