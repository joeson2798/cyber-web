import React, { useState } from 'react';
import { ArrowRight, Play, ChevronLeft, ChevronRight } from 'lucide-react';

const VideoGallerySection = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);

    const videos = [
        {
            id: 'xnlPeaS8XGw',
            title: 'Padma Shri Dr. A. S. Kiran Kumar',
            subtitle: 'Chairman - Indian Space Research Organisation (ISRO), Dept. of Space, Government of India.',
        },
        {
            id: '-1aFQnJKFsM',
            title: 'Emerging Cyber Threats',
            subtitle: 'Panel Discussion on the latest trends in cybersecurity.'
        },
        {
            id: 'WL94XhNbwQ4',
            title: 'National Security Protocols',
            subtitle: 'Keynote address on national defense strategies.'
        }
    ];

    const activeVideo = videos[activeIndex];

    const handleNext = () => {
        setActiveIndex((prev) => (prev + 1) % videos.length);
        setIsPlaying(false);
    };

    const handlePrev = () => {
        setActiveIndex((prev) => (prev - 1 + videos.length) % videos.length);
        setIsPlaying(false);
    };

    const handleVideoSelect = (index) => {
        setActiveIndex(index);
        setIsPlaying(false);
    };

    return (
        <section className="py-16 bg-white overflow-hidden">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-900">Video Gallery</h2>
                    <button className="bg-brand-red text-white py-2.5 px-6 rounded-full font-bold text-sm hover:bg-red-700 transition-colors flex items-center gap-2 group">
                        View all <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>

                {/* Main Video Player */}
                <div className="relative w-full aspect-video md:aspect-[21/9] lg:aspect-[2/1] bg-gray-900 rounded-3xl overflow-hidden mb-8 shadow-2xl group">
                    {isPlaying ? (
                        <iframe
                            className="w-full h-full"
                            src={`https://www.youtube.com/embed/${activeVideo.id}?autoplay=1`}
                            title={activeVideo.title}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    ) : (
                        <>
                            {/* Thumbnail Background */}
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                                style={{ backgroundImage: `url(https://img.youtube.com/vi/${activeVideo.id}/maxresdefault.jpg)` }}
                            >
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                            </div>

                            {/* Content Overlay */}
                            <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12 pb-16">
                                <div className="max-w-3xl animate-fade-in-up">
                                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 tracking-wide">
                                        {activeVideo.title}
                                    </h3>
                                    <p className="text-gray-200 text-sm md:text-base leading-relaxed mb-8 opacity-90 font-medium">
                                        {activeVideo.subtitle}
                                    </p>
                                    
                                    {/* Play Button */}
                                    <button 
                                        onClick={() => setIsPlaying(true)}
                                        className="bg-white text-brand-red py-2 pl-2 pr-6 rounded-full font-bold text-sm hover:scale-105 transition-transform duration-300 flex items-center gap-3 w-fit shadow-lg pointer-events-auto"
                                    >
                                        <div className="w-8 h-8 bg-brand-red rounded-full flex items-center justify-center">
                                            <Play size={14} fill="white" className="text-white ml-0.5" />
                                        </div>
                                        <span>Play Video</span>
                                    </button>
                                </div>
                            </div>
                        </>
                    )}
                </div>

                {/* Thumbnail Navigation */}
                <div className="flex items-center gap-6">
                    {/* Thumbnails */}
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6">
                        {videos.map((video, index) => (
                            <div
                                key={video.id}
                                onClick={() => handleVideoSelect(index)}
                                className={`relative aspect-video rounded-xl overflow-hidden cursor-pointer group transition-all duration-300 ${activeIndex === index ? 'ring-4 ring-brand-red ring-offset-2' : 'hover:opacity-80'}`}
                            >
                                <img
                                    src={`https://img.youtube.com/vi/${video.id}/mqdefault.jpg`}
                                    alt={video.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity ${activeIndex === index ? 'opacity-0' : 'group-hover:opacity-0'}`}>
                                    <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                                        <Play size={16} fill="white" className="text-white ml-0.5" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex gap-3">
                        <button
                            onClick={handlePrev}
                            className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 hover:text-brand-red transition-all shadow-sm"
                        >
                            <ChevronLeft size={24} />
                        </button>
                        <button
                            onClick={handleNext}
                            className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 hover:text-brand-red transition-all shadow-sm"
                        >
                            <ChevronRight size={24} />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VideoGallerySection;
