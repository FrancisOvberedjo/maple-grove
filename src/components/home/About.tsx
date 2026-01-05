"use client";
import { motion } from "framer-motion";
import { cn } from "@/utils/cn";

const team = [
  { name: "Chidi Okafor", role: "Chief Architect", img: "/man5.jpg" },
  { name: "Amara Adeyemi", role: "Interior Design Lead", img: "/woman.jpg" },
  { name: "Tunde Bakare", role: "Head of Development", img: "/man2.jpg" },
  { name: "Blessing Okon", role: "Client Relations", img: "/man4.jpg" },
];

const About = () => {
  return (
    <section id="about" className="relative bg-white pt-32 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* PART 1: PHILOSOPHY (The Long Text) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-40">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6"
          >
            <span className="text-gold-600 tracking-[0.4em] uppercase text-xs">Our Genesis</span>
            <h2 className="text-5xl font-serif mt-6 mb-8 text-charcoal leading-tight">
              Redefining the <br /> <span className="italic font-light">Skyline of West Africa</span>
            </h2>
            <div className="space-y-6 text-slate-600 font-light leading-relaxed text-lg">
              <p>
                Established in 2012, Maple Grove began with a singular, audacious vision: to harmonize the rich, 
                textured heritage of Nigerian craftsmanship with the sleek, uncompromising standards of 
                global modernism. 
              </p>
              <p>
                We believe that a home is more than a structure; it is a legacy. Our approach is deeply 
                collaborative, working with master artisans and world-class engineers to ensure every 
                square inch of our developments reflects a commitment to excellence that is rare in 
                today’s fast-paced market.
              </p>
              <p>
                From the lush greenery of Eko Atlantic projects to the serene heights of Abuja’s premium 
                districts, we have spent over a decade curating environments where families thrive and 
                investments grow.
              </p>
            </div>
          </motion.div>
          <div className="lg:col-span-6 relative">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
              className="aspect-square bg-gold-50 overflow-hidden rounded-sm"
            >
              <img src="/about-main.jpg" alt="Luxury Architecture" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
            </motion.div>
          </div>
        </div>

        {/* PART 2: MEET THE FOUNDER */}
        <div className="bg-charcoal text-white -mx-6 px-6 py-32 mb-40">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
             <motion.div 
               initial={{ opacity: 0, x: -50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="relative"
             >
               <img src="/founder.jpg" alt="Founder" className="w-full h-[600px] object-cover rounded-sm shadow-2xl" />
               <div className="absolute -bottom-6 -right-6 bg-gold-600 p-8">
                 <p className="text-xs uppercase tracking-widest text-charcoal font-bold">The Visionary</p>
               </div>
             </motion.div>

             <motion.div 
               initial={{ opacity: 0, x: 50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="space-y-8"
             >
               <h3 className="text-4xl font-serif leading-tight">
                 "Our goal is not to build houses, but to create the backdrop for life's most precious moments."
               </h3>
               <div>
                 <p className="text-2xl font-serif text-gold-600">Oluwaseun Balogun</p>
                 <p className="text-sm uppercase tracking-widest text-white/40 mt-1">Founder & Managing Director</p>
               </div>
               <p className="text-white/60 font-light leading-relaxed">
                 Oluwaseun brings over twenty years of experience in international real estate development. 
                 Having worked in London and Dubai, he returned to Nigeria to bridge the gap in high-end 
                 residential services, focusing on sustainability and structural integrity.
               </p>
             </motion.div>
          </div>
        </div>

        {/* PART 3: THE TEAM GRID */}
        <div className="mb-20">
          <div className="text-center mb-20">
            <span className="text-gold-600 tracking-[0.4em] uppercase text-xs">The Minds Behind the Magic</span>
            <h2 className="text-5xl font-serif mt-4 text-charcoal">Our Experts</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden aspect-[3/4] mb-6">
                  <img 
                    src={member.img} 
                    alt={member.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-gold-600/10 group-hover:bg-transparent transition-colors duration-500" />
                </div>
                <h4 className="text-xl font-serif text-charcoal">{member.name}</h4>
                <p className="text-xs uppercase tracking-widest text-gold-600 mt-2">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;