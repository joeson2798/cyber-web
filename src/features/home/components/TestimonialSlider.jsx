import React from 'react';
import { Quote } from 'lucide-react';
import admiral from '../../../assets/images/admiral.png';
import sivan from '../../../assets/images/sivan.png';

const testimonials = [
    {
        id: 1,
        text: "Our increasing reliance on cyberspace and its rampant use for criminal activity can only be countered by adopting a holistic approach and concerted effort from all agencies that use the cyberspace. My compliments to the National Cyber Safety and Security Standards for it’s endeavours in Cyber Space.",
        author: "ADMIRAL SUNIL LANBA",
        role: "Former Chief of the Naval Staff",
        image: admiral
    },
    {
        id: 2,
        text: "The advancement of technology has made society dependent on the internet for many critical services as well as social engagement. However, misuse of this technology for various disruptive as well as criminal activities has given rise to cyber - crimes.",
        author: "DR. K. SIVAN",
        role: "Former Chairman, ISRO",
        image: sivan
    },
    {
        id: 3,
        text: "Cyber security is a shared responsibility, and it boils down to this: in cyber security, the more systems we secure, the more secure we all are. The initiatives taken by NCDRC are a step in the right direction to secure our digital future.",
        author: "CYBER SECURITY EXPERT",
        role: "Industry Leader",
        image: "https://ui-avatars.com/api/?name=Expert+Leader&background=random" // Keep placeholder for dummy card
    }
];

const TestimonialSlider = () => {
    const scrollRef = React.useRef(null);
    const scrollTrackRef = React.useRef(null);
    const [scrollProgress, setScrollProgress] = React.useState(0);
    const [isDragging, setIsDragging] = React.useState(false);
    const [startX, setStartX] = React.useState(0);
    const [startScrollLeft, setStartScrollLeft] = React.useState(0);

    React.useEffect(() => {
        const handleMouseMove = (e) => {
            if (!isDragging || !scrollRef.current || !scrollTrackRef.current) return;

            e.preventDefault();
            const trackWidth = scrollTrackRef.current.offsetWidth;
            const effectiveTrackWidth = trackWidth * 0.7; // Thumb travels 70% of track

            if (effectiveTrackWidth <= 0) return;

            const deltaX = e.pageX - startX;
            const scrollRatio = deltaX / effectiveTrackWidth;

            const { scrollWidth, clientWidth } = scrollRef.current;
            const maxScroll = scrollWidth - clientWidth;

            scrollRef.current.scrollLeft = startScrollLeft + (scrollRatio * maxScroll);
        };

        const handleMouseUp = () => {
            setIsDragging(false);
            document.body.style.userSelect = '';
        };

        if (isDragging) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
            document.body.style.userSelect = 'none';
        }

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
            document.body.style.userSelect = '';
        };
    }, [isDragging, startX, startScrollLeft]);

    const handleMouseDown = (e) => {
        if (!scrollRef.current) return;
        setIsDragging(true);
        setStartX(e.pageX);
        setStartScrollLeft(scrollRef.current.scrollLeft);
    };

    const handleScroll = () => {
        if (scrollRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
            const maxScroll = scrollWidth - clientWidth;
            const progress = maxScroll > 0 ? (scrollLeft / maxScroll) * 100 : 0;
            setScrollProgress(progress);
        }
    };

    return (
        <section className="py-16 bg-white overflow-visible">
            <div
                ref={scrollRef}
                onScroll={handleScroll}
                className="flex overflow-x-auto py-16 pb-12 pl-4 md:pl-8 gap-8 hide-scrollbar snap-x snap-mandatory"
            >
                {testimonials.map((item) => (
                    <div
                        key={item.id}
                        className="bg-white border-2 border-gray-100 rounded-3xl p-8 min-w-[350px] md:min-w-[500px] hover:border-primary-blue hover:scale-[1.02] transition-all duration-300 ease-in-out cursor-pointer flex flex-col justify-between snap-center"
                    >
                        <div className="mb-6">
                            <Quote size={48} className="text-gray-200 mb-6" fill="currentColor" />
                            <p className="text-gray-700 leading-relaxed text-lg">
                                {item.text}
                            </p>
                        </div>

                        <div className="flex items-center gap-4 mt-4">
                            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-gray-100 flex-shrink-0">
                                <img src={item.image} alt={item.author} className="w-full h-full object-cover" />
                            </div>
                            <div>
                                <h4 className="font-bold text-brand-red uppercase text-lg leading-tight">
                                    {item.author}
                                    {item.id === 1 && <span className="block text-xs text-brand-red">PVSM, AVSM, ADC</span>}
                                </h4>
                                <p className="text-gray-500 text-sm mt-1">{item.role}</p>
                            </div>
                        </div>
                    </div>
                ))}

                {/* Fake extra card to show scrolling hint if needed, or ensuring padding right */}
                <div className="min-w-[20px] md:min-w-[0px]"></div>
            </div>

            {/* Scroll Indicator Visualization */}
            <div className="container mx-auto px-4">
                <div
                    ref={scrollTrackRef}
                    className="max-w-xs mx-auto h-1 bg-gray-200 rounded-full mt-4 overflow-hidden relative"
                >
                    <div
                        onMouseDown={handleMouseDown}
                        className={`h-full bg-gray-400 rounded-full absolute top-0 left-0 transition-all duration-100 ease-out cursor-pointer hover:bg-gray-500 ${isDragging ? '!bg-brand-red !transition-none' : ''}`}
                        style={{
                            width: '30%',
                            left: `${scrollProgress * 0.7}%`
                        }}
                    ></div>
                </div>
            </div>

            <style jsx>{`
                .hide-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .hide-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>
        </section>
    );
};

export default TestimonialSlider;
