import React from "react";
import { StandardHero } from "@/components/StandardHero";

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-white">
      <StandardHero
        title={<>Privacy <span className="accent italic">Policy</span></>}
        description="Learn how Net Change protects your personal data and privacy."
        image="/images/hero/contact-hero.webp"
        label="Legal"
        category="Information"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto prose prose-slate">
            <h2 className="text-2xl font-bold text-primary mb-4 mt-8">1. Information We Collect</h2>
            <p className="text-text mb-6">We collect information you provide directly to us when you use our services, including your name, email address, and any other information you choose to provide.</p>
            
            <h2 className="text-2xl font-bold text-primary mb-4 mt-8">2. How We Use Your Information</h2>
            <p className="text-text mb-6">We use the information we collect to provide, maintain, and improve our services, as well as to communicate with you about updates, security alerts, and support messages.</p>
            
            <h2 className="text-2xl font-bold text-primary mb-4 mt-8">3. Information Sharing</h2>
            <p className="text-text mb-6">We do not share your personal information with third parties except as described in this privacy policy or with your consent.</p>
            
            <h2 className="text-2xl font-bold text-primary mb-4 mt-8">4. Security</h2>
            <p className="text-text mb-6">We take reasonable measures to help protect your personal information from loss, theft, misuse, unauthorized access, disclosure, alteration, and destruction.</p>
            
            <h2 className="text-2xl font-bold text-primary mb-4 mt-8">5. Contact Us</h2>
            <p className="text-text mb-6">If you have any questions about this Privacy Policy, please contact us at info@net-change.com.</p>
          </div>
        </div>
      </section>
    </main>
  );
}