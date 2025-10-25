'use client';

import React, { useState, useEffect } from 'react';
import { Coffee, Heart, Instagram, MapPin, Clock, Phone, Mail, ChefHat, Sparkles } from 'lucide-react';

const BrunchWebsite = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    {
      name: "Sunrise Stack",
      description: "Fluffy pancakes layered with fresh berries, maple syrup, and whipped cream",
      price: "$14"
    },
    {
      name: "Avocado Dream Toast",
      description: "Sourdough topped with smashed avocado, poached eggs, cherry tomatoes, and microgreens",
      price: "$16"
    },
    {
      name: "Golden French Toast",
      description: "Brioche bread soaked in vanilla custard, caramelized bananas, and cinnamon sugar",
      price: "$15"
    },
    {
      name: "Pinkica's Signature Bowl",
      description: "Acai bowl topped with granola, fresh fruits, coconut flakes, and honey drizzle",
      price: "$13"
    },
    {
      name: "Mediterranean Delight",
      description: "Shakshuka with farm eggs, roasted peppers, feta cheese, and warm pita bread",
      price: "$17"
    },
    {
      name: "Sweet Croissant Platter",
      description: "Freshly baked croissants with artisan jams, butter, and seasonal fruit",
      price: "$12"
    },
    {
      name: "Protein Power Plate",
      description: "Scrambled eggs, grilled chicken, quinoa, roasted vegetables, and tahini sauce",
      price: "$18"
    },
    {
      name: "Cloud Nine Waffles",
      description: "Belgian waffles with Nutella, strawberries, and vanilla ice cream",
      price: "$15"
    }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg py-4' : 'bg-transparent py-6'
      }`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Coffee className="text-amber-600" size={28} />
            <span className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-500 bg-clip-text text-transparent">
              Brunch by Pinkica
            </span>
          </div>
          <div className="hidden md:flex space-x-8">
            {['home', 'story', 'menu', 'contact'].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className={`capitalize transition-colors ${
                  activeSection === section
                    ? 'text-amber-600 font-semibold'
                    : 'text-gray-700 hover:text-amber-600'
                }`}
              >
                {section}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-100 via-orange-100 to-pink-100 opacity-50"></div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <Sparkles className="text-amber-400 absolute -top-4 -right-4 animate-pulse" size={32} />
              <Heart className="text-pink-400 fill-pink-400" size={64} />
            </div>
          </div>
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-amber-400 via-orange-400 to-pink-400 bg-clip-text text-transparent">
            Where Every Morning
            <br />
            Becomes Magic
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Handcrafted brunch experiences made with love, creativity, and the finest ingredients
          </p>
          <button
            onClick={() => scrollToSection('menu')}
            className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            Explore Our Menu
          </button>
        </div>
      </section>

      {/* Story Section */}
      <section id="story" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-8">
              <ChefHat className="text-amber-600 mr-3" size={40} />
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800">Our Story</h2>
            </div>
            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
              <p className="text-xl mb-6">
                Welcome to Brunch by Pinkica, where passion meets the plate and every dish tells a story.
              </p>
              <p className="mb-6">
                Founded by Pinkica, a culinary artist with a dream to transform breakfast into an unforgettable experience,
                our brunch spot has become a haven for food lovers seeking that perfect morning moment. What started as
                a small passion project in a cozy kitchen has blossomed into a beloved gathering place where community,
                creativity, and cuisine come together.
              </p>
              <p className="mb-6">
                Every recipe is crafted with intention, using locally-sourced ingredients and a sprinkle of magic.
                We believe that brunch isn't just a meal—it's a celebration of life's simple pleasures, a moment to
                slow down, connect with loved ones, and savor the beauty of fresh, delicious food.
              </p>
              <p className="text-lg font-semibold text-amber-700">
                From our kitchen to your table, with love and a whole lot of heart. ❤️
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 bg-gradient-to-b from-amber-50 to-orange-50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-800">
            Our Signature Dishes
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {menuItems.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border-2 border-transparent hover:border-amber-200"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-gray-800 flex-1">{item.name}</h3>
                  <span className="text-2xl font-bold text-amber-600 ml-4">{item.price}</span>
                </div>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-800">
            Visit Us
          </h2>
          <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-amber-100 p-4 rounded-full">
                  <Clock className="text-amber-600" size={32} />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Hours</h3>
              <p className="text-gray-600">Saturday - Sunday: 9:00 AM - 3:00 PM</p>
              <p className="text-gray-600">Wednesday - Friday: 10:00 AM - 2:00 PM</p>
            </div>

            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-amber-100 p-4 rounded-full">
                  <MapPin className="text-amber-600" size={32} />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Location</h3>
              <p className="text-gray-600">123 Sunshine Avenue</p>
              <p className="text-gray-600">Your City, ST 12345</p>
            </div>

            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-amber-100 p-4 rounded-full">
                  <Phone className="text-amber-600" size={32} />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Contact</h3>
              <p className="text-gray-600">hello@brunchbypinkica.com</p>
              <p className="text-gray-600">(555) 123-4567</p>
            </div>
          </div>

          <div className="mt-16 text-center">
            <div className="flex justify-center items-center space-x-3 mb-4">
              <Instagram className="text-pink-500" size={32} />
              <span className="text-xl text-gray-700">Follow our journey on Instagram</span>
            </div>
            <a
              href="https://instagram.com/brunchbypinkica"
              target="_blank"
              rel="noopener noreferrer"
              className="text-2xl font-semibold text-amber-600 hover:text-orange-500 transition-colors"
            >
              @brunchbypinkica
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-6 text-center">
          <div className="flex justify-center items-center space-x-2 mb-4">
            <Coffee className="text-amber-400" size={24} />
            <span className="text-xl font-semibold">Brunch by Pinkica</span>
          </div>
          <p className="text-gray-400">Made with ❤️ and a whole lot of pancakes</p>
          <p className="text-gray-500 mt-2">© 2024 Brunch by Pinkica. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default BrunchWebsite;
