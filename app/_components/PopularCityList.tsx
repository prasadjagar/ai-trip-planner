"use client";

import React from "react";
import { Carousel, Card } from "@/components/ui/apple-cards-carousel";

export function PopularCityList() {
  const cards = data.map((card, index) => (
    <Card key={card.src} card={card} index={index} />
  ));

  return (
    <div className="w-full py-16">

      <h2 className="max-w-7xl mx-auto px-6 text-3xl md:text-4xl font-bold text-gray-900 mb-8">
        Explore Popular Destination
      </h2>

      <Carousel items={cards} />

    </div>
  );
}

const DummyContent = () => {
  return (
    <div className="bg-[#F5F5F7] rounded-3xl p-8">
      <p className="text-gray-600 leading-7">
        Explore beautiful destinations and create unforgettable travel
        experiences with AI-powered trip planning.
      </p>
    </div>
  );
};

const data = [
    {
  category: "Dubai, UAE",
  title: "Luxury & Adventure - Burj Khalifa, Desert Safari, Marina",
  src: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1200&auto=format&fit=crop",
  content: <DummyContent />,
},

{
  category: "Bali, Indonesia",
  title: "Relax in Paradise - Beaches, Temples & Rice Terraces",
  src: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200&auto=format&fit=crop",
  content: <DummyContent />,
},

{
  category: "Sydney, Australia",
  title: "Harbour Views - Opera House, Bondi Beach & Wildlife",
  src: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=1200&auto=format&fit=crop",
  content: <DummyContent />,
},
  {
    category: "Paris, France",
    title: "Explore the City of Lights - Eiffel Tower, Louvre & more",
    src: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=1200&auto=format&fit=crop",
    content: <DummyContent />,
  },

  {
    category: "New York, USA",
    title: "Experience NYC - Times Square, Central Park, Broadway",
    src: "https://images.unsplash.com/photo-1522083165195-3424ed129620?q=80&w=1200&auto=format&fit=crop",
    content: <DummyContent />,
  },

  {
    category: "Tokyo, Japan",
    title: "Discover Tokyo - Shibuya, Cherry Blossoms, Temples",
    src: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1200&auto=format&fit=crop",
    content: <DummyContent />,
  },

  {
    category: "Rome, Italy",
    title: "Walk through History - Colosseum, Roman Forum",
    src: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=1200&auto=format&fit=crop",
    content: <DummyContent />,
  },
];