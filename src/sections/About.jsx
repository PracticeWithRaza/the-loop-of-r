import { motion } from "framer-motion";
import { Code2, Gamepad2, Video, Rocket } from "lucide-react";
import "./About.css";

// Ye cards hamari different interests ko represent karte hain.
const interests = [
  {
    icon: <Code2 size={25} />,
    title: "Software Development",
    description: "Building useful software and creative digital solutions.",
  },
  {
    icon: <Video size={25} />,
    title: "Content Creation",
    description: "Sharing videos, experiences and creative ideas.",
  },
  {
    icon: <Gamepad2 size={25} />,
    title: "Gaming & Lifestyle",
    description: "Exploring gaming, entertainment and everyday life.",
  },
  {
    icon: <Rocket size={25} />,
    title: "Digital Projects",
    description: "Turning ideas into meaningful digital experiences.",
  },
];

function About() {
  return (
    <section className="about-section" id="about">

      {/* Section ka introductory heading. */}
      <motion.div
        className="about-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="about-label">GET TO KNOW THE LOOP</span>

        <h2>
          More Than Just <span>One Interest.</span>
        </h2>

        <p>
          One creative mind, multiple passions and endless possibilities.
          Welcome to my world.
        </p>
      </motion.div>

      {/* About content aur interest cards ka main layout. */}
      <div className="about-content">

        <motion.div
          className="about-description"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h3>
            The Person Behind <span>The Loop of R</span>
          </h3>

          <p>
            I'm a creator and technology enthusiast who loves exploring
            different fields, learning new skills and turning ideas into
            reality.
          </p>

          <p>
            From developing software and exploring technology to creating
            content, gaming and sharing experiences — this is where all
            my interests come together.
          </p>

          <div className="about-signature">
            <span>CREATED BY</span>
            <h4>RAZA AHMED</h4>
          </div>
        </motion.div>

        {/* Different interests ko individual cards mein show kar rahe hain. */}
        <div className="interest-grid">
          {interests.map((item, index) => (
            <motion.div
              className="interest-card"
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
            >
              <div className="interest-icon">{item.icon}</div>

              <h4>{item.title}</h4>

              <p>{item.description}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default About;