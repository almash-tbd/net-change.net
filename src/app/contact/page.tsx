import React from "react";
import { StandardHero } from "@/components/StandardHero";
import { Mail, Phone, MapPin } from "lucide-react";
import { ClientReveal } from "@/components/ClientReveal";

export default function ContactPage() {
  const contactInfo = [
    { icon: MapPin, title: "Our Location", content: "123 IT Tower, Silicon Valley, CA 94043" },
    { icon: Phone, title: "Phone Number", content: "+1 (555) 000-1234" },
    { icon: Mail, title: "Email Address", content: "contact@net-change.com" }
  ];

  return (
    <main className="min-h-screen bg-white">
      <StandardHero
        title={<>Consult with Our <span className="accent italic">Engineering Specialists</span></>}
        description="Partner with technical experts to solve complex architectural challenges and accelerate your digital roadmap."
        image="/images/hero/contact-hero.png"
        label="Engagement"
        category="Direct Response"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactInfo.map((item, idx) => (
              <div
                key={idx}
                className="bg-white p-12 rounded-2xl border border-gray-100 shadow-premium hover:shadow-premium-lg hover:border-accent transition-all duration-500 text-center group hover:-translate-y-2"
              >
                <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center text-accent mx-auto mb-8 group-hover:bg-accent group-hover:text-white transition-all duration-500 shadow-premium">
                  <item.icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-primary mb-4 uppercase tracking-tight italic">{item.title}</h3>
                <p className="text-secondary text-sm leading-relaxed font-medium">{item.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
