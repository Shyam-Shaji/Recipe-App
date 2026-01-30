import React from "react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-white">
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center" data-aos="fade-up">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Get in Touch
          </h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto mb-6">
            Have questions or feedback? Reach out to us, and let's make cooking
            even better together!
          </p>
          <a
            href="mailto:contact@recipeapp.com"
            className="inline-block bg-primary text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors"
            aria-label="Contact us via email"
          >
            Contact Us
          </a>
        </div>
      </section>
    </div>
  );
};

export default Contact;
