import React from "react";
import { Truck, Store, ShieldCheck, CheckCircle, } from "lucide-react"; // Fire replaced with Spark

const About = () => {
  const features = [
    {
      icon: <Truck size={28} />,
      title: "Fast & Reliable Delivery",
      description: "Orders arrive safely and on time with real-time tracking support.",
    },
    {
      icon: <Store size={28} />,
      title: "Wide Variety of Choices",
      description: "Explore an extensive collection of mobile accessories for every need.",
    },
    {
      icon: <ShieldCheck size={28} />,
      title: "Customer-Centric Service",
      description: "Your satisfaction is our priority—quality products with dependable support.",
    },
    {
      icon: <CheckCircle size={28} />,
      title: "Assured Quality Standards",
      description: "Every product passes strict quality checks for lasting performance.",
    },
  ];



  return (
    <section className="bg-black">
      <div className="container py-[120px]">
        {/* Features */}
       

        {/* About Section */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 relative inline-block">
          About <span className="text-indigo-600">Startechno Plast</span>
          <span className="absolute left-1/2 md:left-0 -bottom-2 w-16 h-1 bg-indigo-600 rounded-full transform -translate-x-1/2 md:translate-x-0"></span>
        </h2>

        <div className="space-y-5 text-gray-700 text-lg leading-relaxed">
          <p>
            <strong>Startechno Plast</strong> is a trusted name in the mobile accessories industry, recognized for delivering <span className="font-medium text-indigo-600">high-quality</span> and <span className="font-medium text-indigo-600">innovative products</span> that enhance everyday digital lifestyles. As a leading manufacturer and trader, we are committed to offering premium solutions that combine <span className="font-medium text-indigo-600">cutting-edge technology</span>, <span className="font-medium text-indigo-600">durability</span>, and <span className="font-medium text-indigo-600">modern design</span>.
          </p>

          <p>
            Our expertise lies in crafting mobile accessories that not only meet global quality standards but also reflect the evolving needs of today’s tech-savvy customers. Whether it’s <span className="font-medium text-indigo-600">seamless connectivity</span>, <span className="font-medium text-indigo-600">fast charging</span>, or <span className="font-medium text-indigo-600">immersive sound</span>, our products are designed to deliver unmatched performance.
          </p>

          <p>
            Every product undergoes <span className="font-medium text-indigo-600">strict quality checks</span> to ensure performance, reliability, and long-term value. With an extensive catalog and a <span className="font-medium text-indigo-600">customer-first approach</span>, we help brands and retailers scale faster by offering OEM/ODM services tailored to their business goals.
          </p>

          <p>
            By blending innovation with trust, <strong>Startechno Plast</strong> continues to empower brands and enrich customer experiences across India and beyond. Our vision is to remain at the forefront of the mobile accessories industry, creating products that people <span className="font-medium text-indigo-600">love and rely on every day</span>.
          </p>
        </div>

           <ul className="space-y-4 text-gray-700 text-lg">
          <li className="flex items-start gap-3">
            
            <span>
              <strong>Power Banks</strong> – Reliable, long-lasting, and compact solutions to keep your devices charged on the go.
            </span>
          </li>

          <li className="flex items-start gap-3">
            
            <span>
              <strong>Chargers</strong> – Safe, efficient, and fast-charging adapters designed for universal compatibility.
            </span>
          </li>

          <li className="flex items-start gap-3">
            
            <span>
              <strong>Bluetooth Speakers</strong> – Engineered for deep bass, clear vocals, and wireless convenience, perfect for both personal and professional use.
            </span>
          </li>

          <li className="flex items-start gap-3">
            
            <span>
              <strong>Neckbands</strong> – Lightweight, comfortable, and equipped with powerful sound for music and calls on the move.
            </span>
          </li>

          <li className="flex items-start gap-3">
            
            <span>
              <strong>Earbuds</strong> – Sleek and stylish with noise reduction features, ensuring crystal-clear sound anytime, anywhere.
            </span>
          </li>

          <li className="flex items-start gap-3">
            
            <span>
              <strong>Electronic Lighters</strong> – Modern, rechargeable, and eco-friendly alternatives to traditional lighters.
            </span>
          </li>
        </ul>
         <div className="flex flex-row flex-wrap mx-[-12px]">
          {features.map((feature, index) => (
            <div className="lg:w-3/12 sm:w-6/12 w-full px-3 pt-6" key={index}>
              <div
                
                className="bg-[#6022EA] text-white p-6 rounded-lg shadow-md hover:shadow-lg transition duration-300"
              >
                <div className="bg-white/10 p-3 rounded-md w-fit mb-4">{feature.icon}</div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-300">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

      
      </div>
    </section>
  );
};

export default About;
