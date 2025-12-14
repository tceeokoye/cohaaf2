import { motion } from "framer-motion";
import { Heart, Home, Users, Shield, Droplets, BookOpen } from "lucide-react";

const missions = [
  {
    icon: Home,
    title: "Orphanage Homes",
    description: "Building safe and loving homes for orphaned children across Nigeria.",
  },
  {
    icon: Users,
    title: "Elderly Care",
    description: "Providing dignified care and support for the elderly in rural communities.",
  },
  {
    icon: Heart,
    title: "Widow Support",
    description: "Taking care of poor widows and widowers in rural areas with compassion.",
  },
  {
    icon: Shield,
    title: "Child Protection",
    description: "Protecting and caring for abused children, giving them a second chance.",
  },
  {
    icon: Droplets,
    title: "Community Development",
    description: "Building social amenities and infrastructure in rural communities.",
  },
  {
    icon: BookOpen,
    title: "Legal Support",
    description: "Providing free legal advice and representation to those in need.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export const Mission = () => {
  return (
    <section className="section-padding bg-muted/50">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-secondary-foreground text-sm font-medium mb-4"
          >
            Our Mission
          </motion.span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Building Hope, <span className="text-gradient">Transforming Lives</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            COHAAF is committed to making a lasting impact in the lives of the most vulnerable members of our society through compassion, dedication, and community support.
          </p>
        </motion.div>

        {/* Mission Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {missions.map((mission, index) => (
            <motion.div
              key={mission.title}
              variants={itemVariants}
              className="group relative bg-card rounded-2xl p-8 shadow-soft hover:shadow-medium transition-all duration-500 hover:-translate-y-2 overflow-hidden"
            >
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-secondary/10 to-transparent rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-700" />
              
              {/* Icon */}
              <div className="relative mb-6">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <mission.icon size={28} className="text-primary-foreground" />
                </div>
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                {mission.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {mission.description}
              </p>

              {/* Hover indicator */}
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-primary to-secondary group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
