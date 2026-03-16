import React, { useEffect } from 'react';
import ScrollReveal from 'scrollreveal';
import SkillsCards from '../Components/SkillsCards';
const STAFF_IMG_1 = 'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=400';
const STAFF_IMG_2 = 'https://images.pexels.com/photos/5303539/pexels-photo-5303539.jpeg?auto=compress&cs=tinysrgb&w=400';
const STAFF_IMG_3 = 'https://images.pexels.com/photos/5212338/pexels-photo-5212338.jpeg?auto=compress&cs=tinysrgb&w=400';
const STAFF_IMG_4 = 'https://images.pexels.com/photos/5212336/pexels-photo-5212336.jpeg?auto=compress&cs=tinysrgb&w=400';
const STAFF_IMG_5 = 'https://images.pexels.com/photos/1181681/pexels-photo-1181681.jpeg?auto=compress&cs=tinysrgb&w=400';
const STAFF_IMG_6 = 'https://images.pexels.com/photos/3278870/pexels-photo-3278870.jpeg?auto=compress&cs=tinysrgb&w=400';
const STAFF_IMG_7 = 'https://images.pexels.com/photos/5212344/pexels-photo-5212344.jpeg?auto=compress&cs=tinysrgb&w=400';
const STAFF_IMG_8 = 'https://images.pexels.com/photos/5212320/pexels-photo-5212320.jpeg?auto=compress&cs=tinysrgb&w=400';

export default function Staff() {
    useEffect(() => {
        ScrollReveal().reveal('.reveal-left', {
            distance: '50px',
            duration: 1000,
            easing: 'ease-in-out',
            origin: 'left',
            reset: true,
        });
        ScrollReveal().reveal('.reveal-right', {
            distance: '50px',
            duration: 1000,
            easing: 'ease-in-out',
            origin: 'right',
            reset: true,
        });
        ScrollReveal().reveal('.reveal-top', {
            distance: '50px',
            duration: 1000,
            easing: 'ease-in-out',
            origin: 'top',
            reset: true,
        });
        ScrollReveal().reveal('.reveal-bottom', {
            distance: '50px',
            duration: 1000,
            easing: 'ease-in-out',
            origin: 'bottom',
            reset: true,
        });
    }, []);

    return (
        <div>
            <div
                className="relative w-full h-screen md:h-80 lg:h-96 bg-cover bg-center text-center flex items-center justify-center dark:bg-zinc-800 reveal-bottom"
                style={{
                    backgroundImage: "url(https://images.pexels.com/photos/5212322/pexels-photo-5212322.jpeg?auto=compress&cs=tinysrgb&w=1200)"
                }}
            >
                <h2 className="text-white text-xl md:text-2xl lg:text-3xl font-semibold drop-shadow">
                    Take staff experience to the next level
                </h2>
            </div>
            <div className="reveal-left">
                <SkillsCards One={STAFF_IMG_1} Two={STAFF_IMG_2} Three={STAFF_IMG_3} />
            </div>
            <div className="reveal-right">
                <SkillsCards One={STAFF_IMG_4} Two={STAFF_IMG_5} Three={STAFF_IMG_6} />
            </div>
            <div className="reveal-top">
                <SkillsCards One={STAFF_IMG_6} Two={STAFF_IMG_7} Three={STAFF_IMG_8} />
            </div>
            {/* Uncomment and add reveal class if you want to animate this paragraph */}
            {/* <p className="text-zinc-600 dark:text-zinc-300 mt-6 text-center reveal-bottom">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque rem in at? Sed et enim vitae eveniet, praesentium natus commodi. Unde architecto veritatis quidem quos debitis minima, labore maxime, cum quas numquam tempore sapiente repellat quae vitae. Commodi sit ad sapiente consectetur et similique delectus velit voluptate fugiat, voluptatem aut culpa temporibus deserunt tenetur! Vitae amet sint cum sapiente soluta!
            </p> */}
        </div>
    );
}
