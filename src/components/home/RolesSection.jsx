import { Briefcase, BookOpen, Heart, Mic, Radio, PenTool } from 'lucide-react';
import { PROFESSIONAL_ROLES } from '../../lib/constants';
import Card from '../common/Card';
import Container from '../layout/Container';

/**
 * RolesSection Component
 *
 * Displays professional roles in a responsive grid layout.
 * Each role is shown as a card with an icon, title, and description.
 *
 * @component
 * @example
 * <RolesSection />
 */

// Icon mapping for dynamic icon rendering
const iconMap = {
  Briefcase: Briefcase,
  BookOpen: BookOpen,
  Heart: Heart,
  Mic: Mic,
  Radio: Radio,
  PenTool: PenTool,
};

const RolesSection = () => {
  return (
    <section className="section-padding bg-background">
      <Container size="xl">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            What I Do
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Wearing multiple hats to serve, inspire, and make a difference
          </p>
        </div>

        {/* Roles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {PROFESSIONAL_ROLES.map((role, index) => {
            const IconComponent = iconMap[role.icon];

            return (
              <Card
                key={index}
                hover
                padding="lg"
                shadow="md"
                className="text-center group transition-all duration-300"
              >
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  {IconComponent && <IconComponent className="w-8 h-8" />}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-text-primary mb-2 group-hover:text-primary transition-colors duration-300">
                  {role.title}
                </h3>

                {/* Description */}
                <p className="text-text-secondary leading-relaxed">
                  {role.description}
                </p>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default RolesSection;
