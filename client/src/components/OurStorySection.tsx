/*
 * Youth2Youth — Our Story Section
 * Design: Founder narrative in the site's forest green and gold system
 */
import { useInView } from "@/hooks/useInView";

const storyParagraphs = [
  "Growing up, I was raised by a single mother for most of my life while my father was incarcerated. My mom worked incredibly hard to support our family and give me and my siblings the best life she could. Even with everything she carried on her shoulders, she always pushed me to work hard, stay focused, and believe in myself. But like many families, we could not always afford things like private tutoring or extra academic support.",
  "A lot of the time, if I struggled with something in school, I had to figure it out on my own.",
  "When my father came home, one of the biggest things he talked about was education. While he was incarcerated, he spent time learning, growing, and realizing how powerful education can be in changing the direction of someone's life. Seeing that perspective and hearing his experiences inspired me in a lot of ways. It showed me that no matter where someone comes from or what challenges they face, education can create new opportunities and a different future.",
  "As I got older, I started realizing how many students face the same situation I did. Some students have access to tutors, mentors, and endless resources, while others fall behind simply because their families cannot afford the help they need. That never felt fair to me.",
  "When I entered high school, I started tutoring students myself. At first, I thought I was just helping with homework or studying for tests, but I quickly realized it was much deeper than that. Many students were not just struggling academically. They were struggling with confidence, motivation, and believing in themselves. Sometimes all it took was someone being patient with them, listening to them, and reminding them that they were capable.",
  "Through these experiences, I realized that even though I missed out on opportunities like tutoring growing up, other students do not have to. Accessibility is possible. Support is possible. Every student deserves the chance to succeed regardless of their financial situation or background.",
  "That realization inspired me to create Youth2Youth Tutoring Initiative.",
  "Youth2Youth was founded with one mission: to provide free tutoring and mentorship to underserved youth. We believe every student deserves access to academic support, regardless of their financial situation. But beyond academics, we want students to feel encouraged, supported, and seen.",
  "This organization is personal to me because it was built from experiences I lived through myself. I understand what it feels like to grow up facing challenges outside of school while still trying to succeed inside the classroom. I know how important it is to have someone who believes in you.",
  "At Youth2Youth, we believe students have the power to uplift other students. Through tutoring, mentorship, and genuine connection, we hope to build confidence, create opportunity, and remind young people that their circumstances do not define their future.",
];

export default function OurStorySection() {
  const { ref, inView } = useInView(0.1);

  return (
    <section
      id="our-story"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 md:py-32 bg-[#1a3a2a] relative overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #f5c842 0px, #f5c842 1px, transparent 1px, transparent 28px)",
        }}
      />

      <div className="container relative z-10">
        <div
          className={`grid lg:grid-cols-[0.7fr_1.3fr] gap-10 lg:gap-16 transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#f5c842] flex items-center justify-center font-display font-700 text-[#1a3a2a] text-xs">
                02
              </div>
              <div className="h-px w-12 bg-[#f5c842]" />
              <span className="font-display text-[#f5c842] text-sm font-600 uppercase tracking-widest">
                Our Story
              </span>
            </div>
            <h2
              className="font-display font-800 text-white leading-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
            >
              Built From Lived Experience.
              <br />
              <span className="text-[#f5c842]">Created for Students.</span>
            </h2>
          </div>

          <article className="bg-[#faf6ee] p-6 md:p-10 border-l-4 border-[#f5c842]">
            <div className="space-y-5">
              {storyParagraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="font-body text-[#1a3a2a]/75 text-base leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-8 pt-6 border-t border-[#1a3a2a]/15">
              <div className="font-display font-800 text-[#1a3a2a] text-lg">
                Gage Mundy
              </div>
              <div className="font-body text-[#1a3a2a]/55 text-sm">
                Founder
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
