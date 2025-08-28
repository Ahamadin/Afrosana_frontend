import React from 'react';
import { Star } from 'lucide-react';
import Card from '../ui/Card';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Dr. Amina Kone",
      specialty: "Dermatologue",
      image: "AK",
      text: "AfroSana a révolutionné ma pratique. Je peux maintenant offrir des soins de qualité à plus de patients grâce aux téléconsultations."
    },
    {
      name: "Dr. Moussa Diallo",
      specialty: "Médecin généraliste",
      image: "MD",
      text: "La plateforme est intuitive et me fait gagner un temps précieux dans la gestion de mon cabinet."
    },
    {
      name: "Dr. Fatou Barry",
      specialty: "Gynécologue",
      image: "FB",
      text: "Mes patientes apprécient la possibilité de prendre rendez-vous en ligne. C'est un vrai plus pour ma pratique."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-r from-primary-50 to-accent-50 dark:from-dark-bg dark:to-dark-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-neutral-900 dark:text-dark-text mb-4">
            Ils nous font confiance
          </h2>
          <p className="text-xl text-neutral-600 dark:text-dark-textSecondary">
            Découvrez ce que disent nos praticiens
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-primary-400 to-accent-400 rounded-full flex items-center justify-center text-white font-semibold">
                  {testimonial.image}
                </div>
                <div>
                  <h4 className="font-semibold text-neutral-900 dark:text-dark-text">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-neutral-500 dark:text-dark-textSecondary">
                    {testimonial.specialty}
                  </p>
                </div>
              </div>
              <div className="flex mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-warning-400 fill-current" />
                ))}
              </div>
              <p className="text-neutral-600 dark:text-dark-textSecondary italic">
                "{testimonial.text}"
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;