import React, { useEffect } from 'react';
import ScrollReveal from 'scrollreveal';
import Gallery from '../Components/Gallery';
const GALLERY_IMG_1 = 'https://images.pexels.com/photos/256395/pexels-photo-256395.jpeg?auto=compress&cs=tinysrgb&w=800';
const GALLERY_IMG_2 = 'https://images.pexels.com/photos/159844/classroom-education-learning-teaching-159844.jpeg?auto=compress&cs=tinysrgb&w=800';
const GALLERY_IMG_3 = 'https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=800';
const GALLERY_IMG_4 = 'https://images.pexels.com/photos/5212335/pexels-photo-5212335.jpeg?auto=compress&cs=tinysrgb&w=800';

export default function Gallerys() {
    useEffect(() => {
        ScrollReveal().reveal('.reveal', {
            distance: '50px',
            duration: 1000,
            easing: 'ease-in-out',
            origin: 'bottom',
            reset: true,
        });
    }, []);

    return (
        <div>
            <div className="reveal">
                <Gallery Nine={GALLERY_IMG_1} Ten={GALLERY_IMG_2} Eleven={GALLERY_IMG_3} />
            </div>
            <div className="reveal">
                <Gallery Nine={GALLERY_IMG_2} Ten={GALLERY_IMG_3} Eleven={GALLERY_IMG_4} />
            </div>
            <div className="reveal">
                <Gallery Nine={GALLERY_IMG_3} Ten={GALLERY_IMG_4} Eleven={GALLERY_IMG_1} />
            </div>
            <div className="reveal">
                <Gallery Nine={GALLERY_IMG_4} Ten={GALLERY_IMG_1} Eleven={GALLERY_IMG_2} />
            </div>
        </div>
    );
}
