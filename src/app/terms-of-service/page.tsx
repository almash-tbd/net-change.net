import React from "react";
import { StandardHero } from "@/components/StandardHero";

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-white">
      <StandardHero
        title={<>Terms of <span className="accent italic">Service</span></>}
        description="The terms and conditions governing your use of Net Change services."
        image="/images/hero/contact-hero.webp"
        label="Legal"
        category="Agreement"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto prose prose-slate">
            <h2 className="text-2xl font-bold text-primary mb-4 mt-8">1. Acceptance of Terms</h2>
            <p className="text-text mb-6">By accessing and using our services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.</p>
            
            <h2 className="text-2xl font-bold text-primary mb-4 mt-8">2. User Responsibilities</h2>
            <p className="text-text mb-6">You are responsible for your use of the services and for any content you provide, including compliance with applicable laws, rules, and regulations.</p>
            
            <h2 className="text-2xl font-bold text-primary mb-4 mt-8">3. Intellectual Property</h2>
            <p className="text-text mb-6">All content, features, and functionality of our services are owned by Net Change and are protected by international copyright, trademark, and other intellectual property laws.</p>
            
            <h2 className="text-2xl font-bold text-primary mb-4 mt-8">4. Limitation of Liability</h2>
            <p className="text-text mb-6">Net Change shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your access to or use of, or inability to access or use, the services.</p>
            
            <h2 className="text-2xl font-bold text-primary mb-4 mt-8">5. Changes to Terms</h2>
            <p className="text-text mb-6">We reserve the right to modify these terms at any time. We will notify you of any changes by posting the new Terms of Service on this page.</p>
          </div>
        </div>
      </section>
    </main>
  );
}