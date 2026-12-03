
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Sparkles,
  Star,
  ArrowDown,
  Cake,
  BookOpen,
  Mail,
  MailOpen,
  MapPin,
  X,
  LockKeyhole,
  RotateCcw,
} from "lucide-react";

const chapters = [
  {
    number: "01",
    date: "DECEMBER 11",
    title: "The Day Our Little Vijay Arrived",
    description:
      "On December 11, a beautiful little boy named Vijay came into this world. The third child of the family, surrounded by endless love and care. And just like that, a wonderful story began.",
    note: "The little one who brought so much happiness.",
    image: "/images/child-arrived.png",
  },
  {
    number: "02",
    date: "HIS FIRST 6 YEARS",
    title: "A Little Fighter",
    description:
      "His childhood wasn't always easy. Vijay faced health struggles and seizures during his early years. But with his family's love, care and support, he gradually recovered and grew into the cheerful little boy everyone adored.",
    note: "A strong little heart, loved beyond words.",
    image: "/images/fighter.png",
  },
  {
    number: "03",
    date: "SCHOOL DAYS",
    title: "The Good Boy Everyone Loved",
    description:
      "After those difficult early years, his happy and playful childhood blossomed. He was always ready to help others, a genuinely good boy with a caring heart. And his mother? She was always his favourite person.",
    note: "A heart that always thinks of others.",
    image: "/images/school.png",
  },
  {
    number: "04",
    date: "COLLEGE DAYS",
    title: "A New World of Memories",
    description:
      "After school came college counselling and a brand-new beginning. New faces, new friends and a big gang! Vijay became everyone's caring and helpful friend. He studied well, gave his best in every exam and made countless beautiful memories.",
    note: "College became a collection of unforgettable moments.",
    image: "/images/college.png",
  },
  {
    number: "05",
    date: "AN UNEXPECTED TURN",
    title: "The Road That Changed Everything",
    description:
      "Just when life was filled with college memories and happy moments, an unexpected road accident became a difficult chapter in Vijay's journey. It was a challenging time for him and the people who cared about him. But with courage, support and time, he moved forward. Some moments change our lives, but they never define our entire story.",
    note: "A difficult chapter, but never the end of his story.",
    image: "/images/falls.png",
  },
  {
    number: "06",
    date: "A FRIENDSHIP TO TREASURE",
    title: "Vijay & Manoj – A Bond That Never Changed",
    description:
      "Among all the people college brought into his life, Manoj became someone truly special. Their friendship grew through endless conversations, silly jokes, shared experiences and countless memories. Even through difficult times, including the unexpected accident during their waterfall trip, their bond remained strong. Some people enter our lives as friends and slowly become family. Manoj is one of those people.",
    note: "Not just friends, but brothers by heart. ❤️",
    image: "/images/prands.png",
  },
  {
    number: "07",
    date: "HIS LITTLE WORLD",
    title: "Amma, Akka & Sreelaya",
    description:
      "No matter how big the world gets, his heart always finds its way home. His mother and his sister's little girl, Sreelaya, mean the world to him. Playing with that little princess, making her laugh and spending time together are among his happiest moments.",
    note: "His biggest happiness lives at home.",
    image: "/images/world.png",
  },
  {
    number: "08",
    date: "A NEW BEGINNING",
    title: "Chennai & The Dreams Ahead",
    description:
      "With dreams in his heart, Vijay came to Chennai searching for a job. Things weren't easy at first, and he took up part-time work while looking for the right opportunity. But he is talented, capable and full of potential. His journey is still unfolding, and beautiful opportunities are waiting for him.",
    note: "This is only the beginning of something wonderful.",
    image: "/images/dream.png",
  },
];

const memories = [
  {
    title: "Little Vijay",
    caption: "The beginning of a beautiful story.",
    image: "/images/child.png",
  },
  {
    title: "Childhood Days",
    caption: "Those little moments that made him who he is.",
    image: "/images/fighter.png",
  },
  {
    title: "School Memories",
    caption: "A kind heart, even from the beginning.",
    image: "/images/school.png",
  },
  {
    title: "College Gang",
    caption: "New people, new places and endless memories.",
    image: "/images/college.png",
  },
  {
    title: "A Special Friendship",
    caption: "Some friendships become family.",
    image: "/images/prands.png",
  },
  {
    title: "His Little World",
    caption: "The people who make every day brighter.",
    image: "/images/world.png",
  },
];

const journeyStops = [
  {
    number: "01",
    title: "Where it all began",
    place: "Home",
    description: "A little boy, a loving family and the beginning of everything.",
    icon: "♡",
  },
  {
    number: "02",
    title: "Growing up",
    place: "School Days",
    description: "The years that shaped his caring and helpful heart.",
    icon: "✦",
  },
  {
    number: "03",
    title: "A world of friends",
    place: "College",
    description: "New friendships, unforgettable moments and a big gang.",
    icon: "♡",
  },
  {
    number: "04",
    title: "A trip to remember",
    place: "Waterfall Trip",
    description: "An unexpected chapter, and a friendship that stood strong.",
    icon: "✦",
  },
  {
    number: "05",
    title: "A new beginning",
    place: "Chennai",
    description: "New dreams, new opportunities and the journey ahead.",
    icon: "♡",
  },
];

const unsaidMessages = [
  {
    front: "A little thank you...",
    back: "Thank you for being someone who cares, helps and stands by the people around you. Your kindness means more than you know.",
  },
  {
    front: "Something I admire...",
    back: "The way you keep moving forward, even when things are not easy. Never underestimate how much strength you carry.",
  },
  {
    front: "One little reminder...",
    back: "You deserve happiness, peace, good people and all the beautiful opportunities you have been waiting for.",
  },
  {
    front: "A friendship wish...",
    back: "May life always bring you people who understand you, support you and make even ordinary days special.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

function StoryImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div className={`story-image ${className}`}>
      <img src={src} alt={alt} />
    </div>
  );
}

export default function Home() {
  const [letterOpen, setLetterOpen] = useState(false);
  const [selectedMemory, setSelectedMemory] = useState<number | null>(null);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [futureLetterOpen, setFutureLetterOpen] = useState(false);

  const toggleCard = (index: number) => {
    setFlippedCards((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index]
    );
  };

  return (
    <main className="birthday-page">

      {/* OPENING */}
      <section className="hero">
        <div className="corner-decoration left">🌿</div>
        <div className="corner-decoration right">🌿</div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="hero-content"
        >
          <div className="small-label">
            <Heart size={15} fill="#ed668d" />
            A SPECIAL STORY
            <Heart size={15} fill="#ed668d" />
          </div>

          <h1>
            The Story of
            <span> Vijay</span>
          </h1>

          <p className="hero-subtitle">
            A little boy, a beautiful heart,
            <br />
            and a life filled with unforgettable memories.
          </p>

          <div className="hero-art">
            <StoryImage
              src="/images/child.png"
              alt="Vijay as a little boy"
            />
          </div>

          <a href="#secret-letter" className="start-button">
            Let's Begin His Story
            <ArrowDown size={17} />
          </a>
        </motion.div>
      </section>

      {/* SECRET LETTER */}
      <section className="secret-letter-section" id="secret-letter">
        <motion.div
          className="secret-letter-inner"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <span className="section-kicker">
            <LockKeyhole size={16} /> A LITTLE SOMETHING FOR YOU
          </span>

          <h2>Before the Story Begins...</h2>
          <p className="section-intro">
            There is a little message waiting for you.
            Open it whenever you're ready.
          </p>

          <button
            className={`envelope ${letterOpen ? "opened" : ""}`}
            onClick={() => setLetterOpen(!letterOpen)}
            aria-label="Open the secret letter"
          >
            <div className="envelope-paper">
              <MailOpen size={40} />
              <span>{letterOpen ? "A message for you" : "Open me"}</span>
            </div>
            <div className="envelope-flap" />
            <div className="envelope-heart">
              <Heart fill="currentColor" size={25} />
            </div>
          </button>

          <AnimatePresence>
            {letterOpen && (
              <motion.div
                className="secret-letter-content"
                initial={{ opacity: 0, y: 20, height: 0 }}
                animate={{ opacity: 1, y: 0, height: "auto" }}
                exit={{ opacity: 0, y: 15, height: 0 }}
              >
                <span className="letter-date">A NOTE JUST FOR YOU</span>
                <h3>Dear Vijay,</h3>
                <p>
                  Nee intha stry ah pakkurathukuuu munnadi unkittaa onu sollanum bruhhh, ithulaa unodaaa beautiful aana moments, unodaa lovable aana people lam irukkangaa, unoda life oda ups and downs ellamee irukkuuu.
                  This little website is a collection of moments,
                  memories and wishes made especially for you.
                </p>
                <p>
                  So take your time, enjoy the memories and remember that
                  your story is still becoming something beautiful.
                </p>
                <strong>With lots of care ❤️</strong>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* STORY TITLE */}
      <section className="story-heading" id="story">
        <div className="wood-board">
          <span>EVERY LIFE HAS A STORY...</span>
          <h2>And this one is Vijay's!</h2>
          <Heart fill="#ec6089" color="#ec6089" />
        </div>
        <p>Eight chapters of love, friendship, courage and dreams.</p>
      </section>

      {/* TIMELINE */}
      <section className="timeline">
        {chapters.map((chapter, index) => (
          <motion.article
            key={chapter.number}
            className={`chapter ${
              index % 2 === 0 ? "left-chapter" : "right-chapter"
            }`}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7 }}
          >
            <div className="chapter-card">
              <div className="wood-date">
                <span>{chapter.date}</span>
                <Heart size={14} fill="#e95b80" color="#e95b80" />
              </div>

              <h2>{chapter.title}</h2>

              <StoryImage src={chapter.image} alt={chapter.title} />

              <p>{chapter.description}</p>

              <div className="little-note">
                <Heart size={16} fill="#ed648d" color="#ed648d" />
                {chapter.note}
              </div>
            </div>

            <div className="timeline-number">{chapter.number}</div>
          </motion.article>
        ))}
      </section>

      {/* OUR JOURNEY MAP */}
      <section className="journey-section">
        <motion.div
          className="journey-inner"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <span className="section-kicker">
            <MapPin size={16} /> THE PLACES THAT HOLD HIS MEMORIES
          </span>

          <h2>Our Journey Map</h2>
          <p className="section-intro">
            Different places, different chapters, one beautiful journey.
          </p>

          <div className="journey-map">
            <div className="journey-route" />
            {journeyStops.map((stop, index) => (
              <motion.div
                className={`journey-stop stop-${index + 1}`}
                key={stop.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
              >
                <div className="stop-marker">{stop.icon}</div>
                <div className="stop-card">
                  <span>{stop.number} / {stop.place}</span>
                  <h3>{stop.title}</h3>
                  <p>{stop.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <p className="map-footer">
            And the journey is still going... <Heart size={15} fill="#e66c93" />
          </p>
        </motion.div>
      </section>

      {/* HIDDEN MEMORIES */}
      <section className="hidden-memories-section">
        <motion.div
          className="hidden-memories-inner"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <span className="section-kicker">
            <Sparkles size={16} /> LITTLE MOMENTS, BIG MEMORIES
          </span>

          <h2>Hidden Memories</h2>
          <p className="section-intro">
            Some memories deserve a second look. Tap a photograph to reveal
            its little message.
          </p>

          <div className="memory-grid">
            {memories.map((memory, index) => (
              <motion.button
                type="button"
                className="memory-card"
                key={memory.title}
                onClick={() => setSelectedMemory(index)}
                whileHover={{ y: -7 }}
                whileTap={{ scale: 0.97 }}
              >
                <StoryImage src={memory.image} alt={memory.title} />
                <div className="memory-card-copy">
                  <span>MEMORY 0{index + 1}</span>
                  <h3>{memory.title}</h3>
                  <p>Tap to uncover <Heart size={13} fill="#e66c93" /></p>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        <AnimatePresence>
          {selectedMemory !== null && (
            <motion.div
              className="memory-modal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMemory(null)}
            >
              <motion.div
                className="memory-modal-card"
                initial={{ scale: 0.85, y: 25 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  className="modal-close"
                  onClick={() => setSelectedMemory(null)}
                  aria-label="Close memory"
                >
                  <X size={22} />
                </button>
                <StoryImage
                  src={memories[selectedMemory].image}
                  alt={memories[selectedMemory].title}
                />
                <span>A LITTLE MEMORY</span>
                <h3>{memories[selectedMemory].title}</h3>
                <p>{memories[selectedMemory].caption}</p>
                <Heart fill="#e66c93" color="#e66c93" />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* SPECIAL PEOPLE */}
      <section className="special-section">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="special-inner"
        >
          <span className="section-kicker">
            <Sparkles size={17} /> THE PEOPLE WHO MAKE LIFE BEAUTIFUL
          </span>

          <h2>His Forever People</h2>

          <div className="people-grid">
            <div className="person-card">
              <StoryImage src="/images/amma.jpeg" alt="Vijay with his mother" />
              <h3>His Amma</h3>
              <p>His first home, his biggest comfort and his favourite person.</p>
            </div>

            <div className="person-card">
              <StoryImage src="/images/monkey.jpeg" alt="Vijay and Manoj" />
              <h3>His Manoj</h3>
              <p>A friendship filled with memories, trust and endless laughter.</p>
            </div>

            <div className="person-card">
              <StoryImage src="/images/sree.jpeg" alt="Vijay playing with Sreelaya" />
              <h3>His Sreelaya</h3>
              <p>A tiny bundle of happiness who makes his world brighter.</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* THINGS WE NEVER SAID */}
      <section className="unsaid-section">
        <motion.div
          className="unsaid-inner"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <span className="section-kicker">
            <Heart size={16} /> WORDS FROM THE HEART
          </span>

          <h2>Things We Never Said</h2>
          <p className="section-intro">
            A few little things that deserve to be said.
            Tap each card to turn it over.
          </p>

          <div className="unsaid-grid">
            {unsaidMessages.map((message, index) => {
              const flipped = flippedCards.includes(index);

              return (
                <button
                  type="button"
                  key={message.front}
                  className={`unsaid-card ${flipped ? "flipped" : ""}`}
                  onClick={() => toggleCard(index)}
                >
                  <span className="unsaid-number">0{index + 1}</span>
                  <Heart
                    size={22}
                    fill={flipped ? "#e66c93" : "none"}
                    color="#e66c93"
                  />
                  <h3>{flipped ? message.back : message.front}</h3>
                  <span className="flip-hint">
                    <RotateCcw size={13} />
                    {flipped ? "Tap to turn back" : "Tap to reveal"}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* DREAMS */}
      <section className="dream-section">
        <StoryImage
          src="/images/hunt.png"
          alt="Vijay looking towards his dreams"
        />

        <div className="dream-copy">
          <span>THE NEXT CHAPTER</span>
          <h2>His Best Days Are Yet To Come</h2>
          <p>
            To the boy who has faced challenges, loved deeply,
            helped everyone around him and never stopped moving forward...
          </p>
          <p>
            May the right opportunities find you.
            May your hard work bring you success.
            And may you always have a reason to smile.
          </p>
          <Heart fill="#e95b80" color="#e95b80" />
        </div>
      </section>

      {/* LETTER FOR THE FUTURE */}
      <section className="future-letter-section">
        <motion.div
          className="future-letter-inner"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <span className="section-kicker">
            <Mail size={16} /> KEEP THIS FOR A SPECIAL DAY
          </span>

          <h2>A Letter for the Future</h2>
          <p className="section-intro">
            A little message for the Vijay who will read this someday.
          </p>

          <div className="future-envelope">
            <div className="future-envelope-top">
              <Mail size={35} />
              <span>TO THE FUTURE YOU</span>
            </div>
            <button
              className="future-open-button"
              onClick={() => setFutureLetterOpen(!futureLetterOpen)}
            >
              {futureLetterOpen ? "Close your letter" : "Open your future letter"}
              <ArrowDown size={16} />
            </button>
          </div>

          <AnimatePresence>
            {futureLetterOpen && (
              <motion.div
                className="future-letter-paper"
                initial={{ opacity: 0, y: 20, height: 0 }}
                animate={{ opacity: 1, y: 0, height: "auto" }}
                exit={{ opacity: 0, y: 15, height: 0 }}
              >
                <span>DEAR FUTURE VIJAY,</span>
                <p>
                  I hope when you read this, you are happy, healthy and
                  surrounded by people who genuinely care about you.
                </p>
                <p>
                  I hope you have achieved some of the dreams you once
                  quietly wished for. And if some dreams are still waiting,
                  please don't lose hope. Your journey has never been about
                  reaching everything at once.
                </p>
                <p>
                  Keep your kind heart. Keep believing in yourself.
                  Never forget the people and memories that made you who
                  you are today.
                </p>
                <strong>Keep smiling. Your story is still beautiful. ❤️</strong>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* BIRTHDAY ENDING */}
      <section className="birthday-ending">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="birthday-art">
            <StoryImage
              src="/images/bday.png"
              alt="Vijay celebrating his 22nd birthday"
            />
          </div>

          <div className="birthday-board">
            <Cake size={30} color="#a53e4f" />
            <span>DECEMBER 11</span>
            <h2>Happiest 22nd Birthday!</h2>
            <h3>Dear Vijay ❤️</h3>

            <p>
              Rombaa happy ah healthy ah iru life full ah eh unakunu
              superana oru surroundings superana kind aana pepople
              kadavul kuduthrukaru avanga kooda epayumee happyy ahh iru vj❤️.
              <br />
              Always greatful for your kind care and support ley,
              thank you so much for being with me whenever i need.
              <br />
              Neraiyaa nalla vishyangal happy aana vishyangal and nee
              nenaikuraa ellame kedaikum sikirame ethukkum feel pannama
              calm ah iru oru naal unakunu irukum anaikku nee nennachaa
              ellame one by one kedaikum.
            </p>

            <div className="ending-divider">
              <Heart fill="#e85d83" color="#e85d83" />
              <Star fill="#e8b64e" color="#e8b64e" />
              <Heart fill="#e85d83" color="#e85d83" />
            </div>

            <p className="final-message">
              Never stop being the caring, kind and
              wonderful person you are.
              <br />
              Enala mudinchathaa panirukken ivlothaa mudinjithuuu,
              have a happiest birthdayyy eliii kuttyyy.
              Inum neraiyaa neraiyaaa alaganaa happy aana chapters
              ellame intha stry la add aagum happyy iru nee epayumeee!
            </p>

            <h2 className="forever">
              Thanksss for everything youuu did❤️
            </h2>
          </div>
        </motion.div>

        <footer>
          <BookOpen size={16} />
          For youuu❤️.
        </footer>
      </section>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Kalam:wght@400;700&family=Nunito:wght@400;600;700;800&display=swap');

        * { box-sizing: border-box; }

        html { scroll-behavior: smooth; }

        body {
          margin: 0;
          background: #fff9f5;
          color: #482d32;
          font-family: 'Nunito', sans-serif;
        }

        button { font: inherit; }

        .birthday-page {
          overflow: hidden;
          background: radial-gradient(#f5c9d8 0.7px, transparent 0.7px);
          background-size: 17px 17px;
          background-color: #fffaf7;
        }

        .hero {
          min-height: 95vh;
          padding: 75px 20px 55px;
          text-align: center;
          position: relative;
          background: linear-gradient(135deg, #fff0f5, #f5f0ff, #fff5e6);
          border-bottom: 8px solid #f4b0c9;
        }

        .hero-content { max-width: 850px; margin: auto; }

        .corner-decoration {
          position: absolute;
          top: 15px;
          font-size: 65px;
          opacity: .7;
        }

        .corner-decoration.left { left: 15px; }
        .corner-decoration.right { right: 15px; transform: scaleX(-1); }

        .small-label {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 12px;
          font-weight: 800;
          letter-spacing: 3px;
          color: #a94b66;
          font-size: 12px;
        }

        .hero h1 {
          font-family: 'DM Serif Display', serif;
          font-size: clamp(55px, 10vw, 105px);
          line-height: 1;
          color: #652c35;
          margin: 24px 0;
        }

        .hero h1 span { color: #e45d88; font-style: italic; }

        .hero-subtitle {
          font-family: 'Kalam', cursive;
          font-size: 23px;
          line-height: 1.5;
        }

        .hero-art {
          max-width: 560px;
          margin: 35px auto;
          border: 8px solid white;
          outline: 2px solid #ed9eb9;
          border-radius: 48% 48% 20px 20px;
          overflow: hidden;
          background: #ffe7ef;
          box-shadow: 0 10px 30px #b97b8830;
        }

        .story-image {
          width: 100%;
          overflow: hidden;
          background: #ffedf3;
          border: 5px solid white;
          outline: 1px solid #edb0c4;
          border-radius: 18px;
          box-shadow: 0 5px 15px #6f33441a;
          aspect-ratio: 4 / 3;
        }

        .story-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .start-button {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          padding: 15px 28px;
          border-radius: 50px;
          color: white;
          background: #dc6488;
          text-decoration: none;
          font-weight: 800;
          box-shadow: 0 5px 15px #dc648850;
          transition: .25s;
        }

        .start-button:hover { transform: translateY(-4px); background: #bd496d; }

        .section-kicker {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #c35c7d;
          font-size: 12px;
          letter-spacing: 2px;
          font-weight: 800;
        }

        .section-intro {
          max-width: 620px;
          margin: 12px auto 35px;
          color: #795a62;
          line-height: 1.8;
          font-family: 'Kalam', cursive;
          font-size: 19px;
        }

        .secret-letter-section {
          padding: 85px 20px;
          text-align: center;
          background: #fffaf8;
        }

        .secret-letter-inner,
        .hidden-memories-inner,
        .journey-inner,
        .unsaid-inner,
        .future-letter-inner {
          max-width: 1050px;
          margin: auto;
        }

        .secret-letter-section h2,
        .journey-section h2,
        .hidden-memories-section h2,
        .unsaid-section h2,
        .future-letter-section h2 {
          font-family: 'DM Serif Display', serif;
          font-size: clamp(36px, 6vw, 52px);
          color: #853a52;
          margin: 14px 0;
        }

        .envelope {
          position: relative;
          display: block;
          width: 230px;
          height: 155px;
          margin: 50px auto 15px;
          border: 0;
          border-radius: 8px;
          background: #eeb5c8;
          cursor: pointer;
          box-shadow: 0 12px 25px #a65b7625;
          transition: transform .3s;
        }

        .envelope:hover { transform: translateY(-6px); }

        .envelope-paper {
          position: absolute;
          left: 15px;
          right: 15px;
          bottom: 12px;
          height: 125px;
          border-radius: 5px;
          background: #fffaf0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
          color: #a94b66;
          font-family: 'Kalam', cursive;
          font-size: 19px;
        }

        .envelope-flap {
          position: absolute;
          inset: 0;
          background: #dc8ba7;
          clip-path: polygon(0 0, 100% 0, 50% 65%);
          transition: transform .4s;
          transform-origin: top;
        }

        .envelope.opened .envelope-flap { transform: rotateX(180deg); }

        .envelope-heart {
          position: absolute;
          left: 50%;
          top: 57%;
          transform: translate(-50%, -50%);
          color: white;
          z-index: 2;
        }

        .secret-letter-content,
        .future-letter-paper {
          max-width: 650px;
          margin: 35px auto 0;
          padding: 32px;
          background: #fff4e5;
          border: 2px solid #e9c69e;
          border-radius: 15px;
          box-shadow: 0 10px 25px #a65b7615;
          text-align: left;
          overflow: hidden;
        }

        .secret-letter-content .letter-date,
        .future-letter-paper > span {
          color: #bd6681;
          font-size: 11px;
          letter-spacing: 2px;
          font-weight: 800;
        }

        .secret-letter-content h3 {
          font-family: 'Kalam', cursive;
          font-size: 28px;
          color: #9d435f;
        }

        .secret-letter-content p,
        .future-letter-paper p {
          font-family: 'Kalam', cursive;
          font-size: 18px;
          line-height: 1.8;
          color: #684b50;
        }

        .secret-letter-content strong,
        .future-letter-paper strong { color: #a94b66; }

        .story-heading { text-align: center; padding: 80px 20px 35px; }

        .wood-board,
        .wood-date {
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          background: repeating-linear-gradient(0deg, #f4c68f, #f4c68f 3px, #ffdcac 4px, #ffdcac 8px);
          border: 5px double #a76b3c;
          border-radius: 17px;
          padding: 22px 35px;
          transform: rotate(-1deg);
          box-shadow: 0 5px 0 #b57b4d;
          color: #55351f;
          font-family: 'Kalam', cursive;
        }

        .wood-board h2 { font-size: clamp(27px, 5vw, 43px); margin: 4px 0; }
        .wood-board span { font-size: 14px; font-weight: 700; letter-spacing: 2px; }
        .story-heading > p { font-family: 'Kalam', cursive; font-size: 20px; }

        .timeline {
          max-width: 1100px;
          padding: 35px 25px;
          margin: auto;
          position: relative;
        }

        .timeline::before {
          content: "";
          position: absolute;
          left: 50%;
          top: 0;
          bottom: 0;
          width: 13px;
          transform: translateX(-50%);
          border-radius: 30px;
          background: #f3a9c5;
          box-shadow: 0 0 0 5px #ffe1eb;
        }

        .chapter { width: 50%; position: relative; padding: 20px 42px 55px; }
        .left-chapter { margin-right: auto; }
        .right-chapter { margin-left: auto; }

        .chapter-card {
          position: relative;
          padding: 28px;
          border-radius: 28px;
          background: white;
          border: 3px solid #f1a9c3;
          box-shadow: 0 10px 25px #a65b7620;
        }

        .chapter:nth-child(even) .chapter-card { background: #fff3f7; }

        .wood-date {
          padding: 8px 17px;
          margin-bottom: 20px;
          font-size: 13px;
          font-weight: 700;
          gap: 3px;
          border-width: 3px;
        }

        .chapter-card h2 {
          font-family: 'DM Serif Display', serif;
          font-size: clamp(24px, 3vw, 32px);
          color: #9d435f;
          margin: 0 0 20px;
        }

        .chapter-card > p { font-size: 15px; line-height: 1.9; color: #684b50; }

        .little-note {
          display: flex;
          gap: 9px;
          align-items: center;
          margin-top: 18px;
          padding: 12px;
          background: #ffe5ed;
          border-radius: 14px;
          font-family: 'Kalam', cursive;
          font-size: 16px;
          color: #9c4560;
        }

        .timeline-number {
          position: absolute;
          top: 50px;
          left: calc(100% - 17px);
          width: 36px;
          height: 36px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: #e66c93;
          border: 4px solid white;
          color: white;
          font-weight: 800;
          z-index: 2;
        }

        .right-chapter .timeline-number { left: -19px; }

        /* JOURNEY MAP */
        .journey-section {
          padding: 90px 20px;
          background: linear-gradient(135deg, #f1f2ff, #fff0f5);
          text-align: center;
          border-top: 5px solid #e9b4ca;
          border-bottom: 5px solid #e9b4ca;
        }

        .journey-map {
          position: relative;
          max-width: 850px;
          margin: 55px auto 20px;
          display: flex;
          flex-direction: column;
          gap: 22px;
          text-align: left;
        }

        .journey-route {
          position: absolute;
          left: 26px;
          top: 25px;
          bottom: 25px;
          border-left: 3px dashed #d88ba8;
        }

        .journey-stop {
          position: relative;
          display: flex;
          align-items: center;
          gap: 22px;
          z-index: 1;
        }

        .stop-marker {
          width: 55px;
          height: 55px;
          min-width: 55px;
          display: grid;
          place-items: center;
          border: 5px solid white;
          border-radius: 50%;
          background: #e58aaa;
          color: white;
          font-size: 25px;
          box-shadow: 0 4px 12px #a65b7630;
        }

        .stop-card {
          flex: 1;
          padding: 18px 22px;
          background: #ffffffdf;
          border: 1px solid #edc1d1;
          border-radius: 17px;
          box-shadow: 0 5px 15px #a65b7610;
        }

        .stop-card > span {
          font-size: 11px;
          letter-spacing: 2px;
          color: #bd6681;
          font-weight: 800;
        }

        .stop-card h3 {
          font-family: 'DM Serif Display', serif;
          font-size: 24px;
          color: #853a52;
          margin: 7px 0;
        }

        .stop-card p { color: #75575f; line-height: 1.6; margin: 0; }

        .map-footer {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          color: #a94b66;
          font-family: 'Kalam', cursive;
          font-size: 20px;
          margin-top: 35px;
        }

        /* HIDDEN MEMORIES */
        .hidden-memories-section {
          padding: 90px 20px;
          text-align: center;
          background: #fffaf8;
        }

        .memory-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 25px;
          margin-top: 40px;
        }

        .memory-card {
          text-align: left;
          border: 2px solid #f0c1d0;
          border-radius: 22px;
          padding: 12px;
          background: white;
          cursor: pointer;
          box-shadow: 0 8px 20px #a65b7615;
          transition: .25s;
          color: inherit;
        }

        .memory-card:hover { box-shadow: 0 12px 28px #a65b7625; }
        .memory-card .story-image { border: 0; outline: 0; box-shadow: none; }

        .memory-card-copy { padding: 13px 8px 7px; }

        .memory-card-copy > span {
          font-size: 10px;
          letter-spacing: 2px;
          color: #c16b86;
          font-weight: 800;
        }

        .memory-card-copy h3 {
          font-family: 'DM Serif Display', serif;
          color: #853a52;
          font-size: 23px;
          margin: 7px 0;
        }

        .memory-card-copy p {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #a65b76;
          font-family: 'Kalam', cursive;
          margin: 0;
        }

        .memory-modal {
          position: fixed;
          inset: 0;
          z-index: 100;
          display: grid;
          place-items: center;
          padding: 20px;
          background: #30202bcc;
          backdrop-filter: blur(7px);
        }

        .memory-modal-card {
          position: relative;
          width: min(100%, 480px);
          padding: 25px;
          border-radius: 25px;
          background: #fff9f5;
          text-align: center;
          box-shadow: 0 20px 70px #0004;
        }

        .memory-modal-card .story-image { margin-bottom: 20px; }

        .memory-modal-card > span {
          font-size: 11px;
          letter-spacing: 2px;
          color: #bd6681;
          font-weight: 800;
        }

        .memory-modal-card h3 {
          font-family: 'DM Serif Display', serif;
          font-size: 32px;
          color: #853a52;
          margin: 10px 0;
        }

        .memory-modal-card p {
          font-family: 'Kalam', cursive;
          font-size: 19px;
          color: #795a62;
        }

        .modal-close {
          position: absolute;
          right: 12px;
          top: 12px;
          z-index: 2;
          width: 38px;
          height: 38px;
          border: 0;
          border-radius: 50%;
          background: white;
          color: #a94b66;
          cursor: pointer;
          display: grid;
          place-items: center;
        }

        /* SPECIAL PEOPLE */
        .special-section {
          padding: 85px 20px;
          background: #fff0f5;
          border-top: 6px solid #f2b0c8;
          border-bottom: 6px solid #f2b0c8;
          text-align: center;
        }

        .special-inner { max-width: 1050px; margin: auto; }

        .special-section h2 {
          font-family: 'DM Serif Display', serif;
          font-size: clamp(38px, 6vw, 55px);
          color: #83394e;
          margin: 15px 0 40px;
        }

        .people-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 25px;
        }

        .person-card {
          padding: 20px;
          background: white;
          border: 3px solid #f4bfd0;
          border-radius: 25px;
          box-shadow: 0 7px 18px #a65b7615;
        }

        .person-card h3 {
          font-family: 'Kalam', cursive;
          color: #b24c70;
          font-size: 24px;
          margin: 16px 0 5px;
        }

        .person-card p { line-height: 1.7; font-size: 14px; }

        /* THINGS WE NEVER SAID */
        .unsaid-section {
          padding: 90px 20px;
          text-align: center;
          background: linear-gradient(135deg, #fff4f7, #f4f3ff);
        }

        .unsaid-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 22px;
          max-width: 850px;
          margin: 40px auto 0;
        }

        .unsaid-card {
          min-height: 220px;
          padding: 25px;
          border: 2px solid #edb6c9;
          border-radius: 22px;
          background: #fffdfb;
          box-shadow: 0 8px 20px #a65b7615;
          color: #a94b66;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 15px;
          transition: .3s;
        }

        .unsaid-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 25px #a65b7625;
        }

        .unsaid-card.flipped { background: #fff0f5; }

        .unsaid-number {
          font-size: 11px;
          letter-spacing: 2px;
          font-weight: 800;
          color: #c17b91;
        }

        .unsaid-card h3 {
          max-width: 340px;
          margin: 0;
          font-family: 'Kalam', cursive;
          font-size: 22px;
          line-height: 1.6;
          color: #853a52;
        }

        .unsaid-card.flipped h3 { font-size: 17px; }

        .flip-hint {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 11px;
          color: #bd6681;
        }

        /* DREAMS */
        .dream-section {
          max-width: 1050px;
          margin: 90px auto;
          padding: 20px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 45px;
          align-items: center;
        }

        .dream-section > .story-image { transform: rotate(-2deg); }
        .dream-copy { padding: 25px; }

        .dream-copy > span {
          color: #c45b7b;
          font-weight: 800;
          letter-spacing: 2px;
          font-size: 12px;
        }

        .dream-copy h2 {
          font-family: 'DM Serif Display', serif;
          font-size: 43px;
          color: #853a52;
        }

        .dream-copy p { line-height: 1.9; color: #73545b; }

        /* FUTURE LETTER */
        .future-letter-section {
          padding: 85px 20px;
          text-align: center;
          background: #fff0f5;
          border-top: 5px solid #f2b0c8;
        }

        .future-envelope {
          max-width: 550px;
          margin: 35px auto 0;
          padding: 35px 20px;
          background: linear-gradient(135deg, #f5d8e3, #fff0dc);
          border: 2px solid #e9b5c8;
          border-radius: 20px;
          box-shadow: 0 10px 25px #a65b7615;
        }

        .future-envelope-top {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          color: #a94b66;
          font-family: 'Kalam', cursive;
          font-size: 17px;
          letter-spacing: 2px;
        }

        .future-open-button {
          margin-top: 22px;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 13px 23px;
          border: 0;
          border-radius: 30px;
          background: #dc6488;
          color: white;
          font-weight: 800;
          cursor: pointer;
          transition: .25s;
        }

        .future-open-button:hover { background: #bd496d; transform: translateY(-3px); }

        .future-letter-paper {
          text-align: left;
          background: #fffaf0;
        }

        /* BIRTHDAY ENDING */
        .birthday-ending {
          text-align: center;
          padding: 75px 20px 30px;
          background: linear-gradient(135deg, #ffe5ec, #fff2d6, #e9edff);
          border-top: 9px solid #efabc3;
        }

        .birthday-ending > div { max-width: 850px; margin: auto; }
        .birthday-art { max-width: 500px; margin: 0 auto 40px; }

        .birthday-board {
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          max-width: 700px;
          width: 100%;
          padding: 35px 20px;
          border: 6px double #b47b4d;
          border-radius: 25px;
          background: repeating-linear-gradient(0deg, #ffdda8, #ffdda8 5px, #ffedc9 6px, #ffedc9 12px);
          box-shadow: 0 10px 0 #bd895e;
        }

        .birthday-board > span {
          margin-top: 15px;
          letter-spacing: 4px;
          font-weight: 800;
          font-size: 13px;
          color: #8a4a37;
        }

        .birthday-board h2 {
          font-family: 'DM Serif Display', serif;
          color: #a33c59;
          font-size: clamp(35px, 7vw, 65px);
          margin: 15px 0;
        }

        .birthday-board h3 { font-family: 'Kalam', cursive; font-size: 28px; margin: 0; }

        .birthday-board p {
          font-family: 'Kalam', cursive;
          font-size: 18px;
          line-height: 1.8;
        }

        .ending-divider {
          display: flex;
          gap: 20px;
          align-items: center;
          margin: 12px;
        }

        .final-message { color: #854353; }
        .birthday-board .forever { font-size: 32px; margin-top: 10px; }

        footer {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 50px 10px 20px;
          color: #9e526a;
          font-family: 'Kalam', cursive;
          font-size: 17px;
        }

        @media(max-width: 700px) {
          .hero { min-height: auto; padding-top: 85px; }
          .corner-decoration { font-size: 35px; }

          .timeline::before { left: 17px; }
          .chapter { width: 100%; padding: 20px 0 35px 40px; }

          .timeline-number,
          .right-chapter .timeline-number {
            left: -1px;
            top: 48px;
          }

          .chapter-card { padding: 18px; }

          .people-grid,
          .memory-grid {
            grid-template-columns: 1fr;
            max-width: 450px;
            margin: auto;
          }

          .memory-grid { gap: 20px; }

          .unsaid-grid { grid-template-columns: 1fr; }

          .dream-section {
            grid-template-columns: 1fr;
            margin: 45px auto;
            gap: 20px;
          }

          .dream-copy { padding: 10px; text-align: center; }
          .dream-copy h2 { font-size: 36px; }

          .journey-stop { gap: 12px; }
          .stop-marker { width: 45px; min-width: 45px; height: 45px; }
          .journey-route { left: 21px; }
          .stop-card { padding: 15px; }
          .stop-card h3 { font-size: 21px; }

          .secret-letter-content,
          .future-letter-paper { padding: 22px; }
        }
      `}</style>
    </main>
  );
}
