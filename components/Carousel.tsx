import React, { useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from './Icons';

interface CarouselProps {
    images: string[];
}

export const Carousel: React.FC<CarouselProps> = ({ images }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const prevSlide = () => {
        const isFirstSlide = currentIndex === 0;
        const newIndex = isFirstSlide ? images.length - 1 : currentIndex - 1;
        setCurrentIndex(newIndex);
    };

    const nextSlide = () => {
        const isLastSlide = currentIndex === images.length - 1;
        const newIndex = isLastSlide ? 0 : currentIndex + 1;
        setCurrentIndex(newIndex);
    };

    const goToSlide = (slideIndex: number) => {
        setCurrentIndex(slideIndex);
    };

    if (!images || images.length === 0) {
        return <div className="h-64 md:h-80 w-full bg-slate-200 flex items-center justify-center">No Image</div>;
    }

    return (
        <div className="h-64 md:h-80 w-full m-auto relative group">
            <div 
                style={{ transform: `translateX(-${currentIndex * 100}%)` }} 
                className="w-full h-full flex transition-transform ease-out duration-500"
            >
                {images.map((url, index) => (
                     <div key={index} className="w-full h-full flex-shrink-0">
                         <img src={url} alt={`Slide ${index}`} className="w-full h-full object-cover" />
                     </div>
                ))}
            </div>
            
            {images.length > 1 && (
                <>
                    {/* Left Arrow */}
                    {/* Fix: Moved onClick from the icon to the parent div which is the intended clickable area. */}
                    <div onClick={prevSlide} className="hidden group-hover:block absolute top-[50%] -translate-y-1/2 left-5 text-2xl rounded-full p-2 bg-black/40 text-white cursor-pointer hover:bg-black/60 transition-colors">
                        <ChevronLeftIcon className="w-6 h-6" />
                    </div>
                    {/* Right Arrow */}
                    {/* Fix: Moved onClick from the icon to the parent div which is the intended clickable area. */}
                    <div onClick={nextSlide} className="hidden group-hover:block absolute top-[50%] -translate-y-1/2 right-5 text-2xl rounded-full p-2 bg-black/40 text-white cursor-pointer hover:bg-black/60 transition-colors">
                        <ChevronRightIcon className="w-6 h-6" />
                    </div>
                </>
            )}
            
            {images.length > 1 && (
                <div className="absolute bottom-4 right-0 left-0">
                    <div className="flex items-center justify-center gap-2">
                        {images.map((_, slideIndex) => (
                            <div
                                key={slideIndex}
                                onClick={() => goToSlide(slideIndex)}
                                className={`transition-all w-2 h-2 bg-white rounded-full cursor-pointer ${
                                    currentIndex === slideIndex ? 'p-1.5' : 'bg-opacity-50'
                                }`}
                            ></div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};
