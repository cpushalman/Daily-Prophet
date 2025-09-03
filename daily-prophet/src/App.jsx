import gifImage from "../public/harry-potter.gif";

export default function App() {
  return (
    <div
      className="min-h-screen flex justify-center p-6"
      style={{
        background: "radial-gradient(circle, #f9e7c3 0%, #e2c48d 100%)",
        fontFamily: '"EB Garamond", "Times New Roman", serif',
      }}
    >
      <div
        className="w-full max-w-4xl border-8 border-[#bfa76a] shadow-2xl p-6"
        style={{
          fontFamily: '"EB Garamond", "Times New Roman", serif',
          boxShadow: "0 8px 32px 0 rgba(191,167,106,0.25)",
          backgroundColor: "#f5ecd7", // warmer, more yellowed paper
          backgroundImage:
            "url(https://www.transparenttextures.com/patterns/old-wall.png)",
          backgroundBlendMode: "multiply",
        }}
      >
        {/* Newspaper Header */}
        <header className="border-b-4 border-[#bfa76a] pb-4 mb-6 text-center">
          <h1
            className="text-5xl font-extrabold tracking-widest uppercase text-[#6b4f1d] drop-shadow-lg"
            style={{
              fontFamily: '"Cinzel Decorative", "EB Garamond", serif',
              letterSpacing: "0.15em",
              textShadow: "2px 2px 0 #bfa76a, 0 0 8px #bfa76a",
            }}
          >
            The Daily Prophet
          </h1>
          <p className="mt-2 text-sm italic tracking-wider text-[#7c6842]">
            “The Wizarding World's Most Reliable Source of Magical News”
          </p>
        </header>

        {/* Headline */}
        <section className="text-center border-b-4 border-[#bfa76a] pb-6 mb-6">
          <h2
            className="text-4xl md:text-5xl font-extrabold uppercase tracking-widest text-[#6b4f1d]"
            style={{
              fontFamily: '"EB Garamond", "Times New Roman", serif',
              letterSpacing: "0.1em",
            }}
          >
            The Great Hall Opens Its Doors – <br className="hidden md:block" />A
            Night of Enchantment Begins
          </h2>
        </section>

        {/* Main Image & Caption */}
        <section className="flex flex-col items-center mb-8">
          <img
            src={gifImage}
            alt="Magical moving image"
            className="w-[200px] relative left-80 object-cover border-4 border-[#bfa76a] mb-4"
            style={{ filter: "sepia(0.3) contrast(1.1)" }}
          />
          <p className="italic text-sm text-[#7c6842]">
            Guests arriving for the magical evening inside the Great Hall.
          </p>
        </section>

        {/* Sub Articles */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 text-justify text-sm leading-relaxed">
          <article>
            <h3 className="text-lg font-bold mb-2 uppercase text-[#6b4f1d]">
              Spellbound Unbound
            </h3>
            <p className="text-[#4d3a1a]">
              Whispers spread as enchantments light up the ancient walls.
              Wizards and witches alike gather for what promises to be an
              unforgettable celebration.
            </p>
          </article>

          <article>
            <h3 className="text-lg font-bold mb-2 uppercase text-[#6b4f1d]">
              Enchanted Feast Awaits
            </h3>
            <p className="text-[#4d3a1a]">
              The kitchens of Hogwarts have prepared a feast said to rival even
              the most legendary banquets, with floating candles illuminating
              the grand spectacle.
            </p>
          </article>

          <article>
            <h3 className="text-lg font-bold mb-2 uppercase text-[#6b4f1d]">
              A Gathering of Magic
            </h3>
            <p className="text-[#4d3a1a]">
              Students, professors, and magical creatures are all expected to
              attend. It is rumored that even the portraits will join in the
              festivities.
            </p>
          </article>
        </section>

        {/* Footer */}
        <footer className="border-t-4 border-[#bfa76a] mt-8 pt-4 text-xs text-center tracking-wide text-[#7c6842]">
          © 2025 The Daily Prophet – Special Edition
        </footer>
      </div>
    </div>
  );
}
