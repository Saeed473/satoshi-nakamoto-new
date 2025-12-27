import Banner from "@/section/BannerSection"
import SatoshiCollection from "@/section/SatoshiLatest"

 export const Homepage = ()=> {
    return (
        <>
        <Banner/>
        <SatoshiCollection/>
        <div className="max-w-7xl mx-auto px-4 py-12">

  {/* BRAND INTRO */}
  <div className="mb-14">
    <h1 className="text-4xl font-semibold mb-4">
      Satoshi Nakamoto Clothing
    </h1>
    <p className="text-lg text-gray-800 mb-2">
      Where Blockchain Meets Streetwear
    </p>
    <p className="text-sm text-gray-700 leading-relaxed max-w-3xl">
      Born from mystery and built on rebellion, Satoshi Nakamoto Clothing is more than just a fashion label — it’s a cultural movement.
      Inspired by the anonymous creator of Bitcoin, our pieces blend the decentralized mindset of cryptocurrency with the raw attitude
      of underground streetwear.
    </p>
  </div>

  {/* FEATURED DROP */}
  <div className="mb-14">
    <h2 className="text-2xl font-medium mb-3">
      Featured Drop: Satoshi Nakamoto x Vans
    </h2>
    <p className="text-sm text-gray-700 max-w-3xl">
      Meet the <strong>Satoshi OTW Old Skool 36</strong> — a rare collaboration where classic Vans design meets crypto legacy.
      This isn’t just footwear. It’s an encrypted message. Whether you’re skating through city blocks or making waves at the next
      function, the Satoshi Nakamoto Vans drop makes every step a statement.
    </p>
  </div>

  {/* CORE COLLECTION OVERVIEW */}
  <div className="mb-16">
    <h2 className="text-2xl font-medium mb-6">  
      Explore Our Core Collections
    </h2>

    <div className="space-y-6 text-sm text-gray-700 max-w-3xl">
      <p>
        <strong>Satoshi Nakamoto Hoodie</strong> — From distressed V-cut silhouettes to rhinestone-heavy graphics,
        each hoodie carries rebellion in every thread. No fluff. Just real design for real energy.
      </p>

      <p>
        <strong>Satoshi Nakamoto T-Shirts & Tees</strong> — Minimalist graphics. Maximum impact.
        From the Nirvana Tee to the Ringer Glitter Drop, every piece channels raw, cryptic energy.
      </p>

      <p>
        <strong>Satoshi Nakamoto Pants & Shorts</strong> — Movement meets meaning.
        Built for those who don’t wait for approval.
      </p>

      <p>
        <strong>Accessories</strong> — Hats, crewnecks, and limited-run jerseys from our
        Fall/Winter ’24 release. Nothing basic. Every piece carries the code.
      </p>
    </div>
  </div>

  {/* WHY US */}
  <div className="mb-16">
    <h2 className="text-2xl font-medium mb-4">
      Why Satoshi Nakamoto Clothing?
    </h2>
    <p className="text-sm text-gray-700 max-w-3xl">
      We’re not chasing hype — we’re building a legacy. Every piece is a bold intersection of fashion and blockchain culture,
      made for thinkers, builders, and rebels. Whether you’re hunting for the exclusive Satoshi Old Skools or wearing your beliefs,
      you’re in the right block.
    </p>
  </div>

  {/* FAQ */}
  <div className="mb-20">
    <h2 className="text-2xl font-medium mb-6">FAQ</h2>

    <div className="space-y-4 text-sm text-gray-700 max-w-3xl">
      <p>
        <strong>What is Satoshi Nakamoto Clothing?</strong><br />
        A fashion-forward streetwear brand rooted in crypto culture and inspired by decentralization.
      </p>

      <p>
        <strong>Are these Vans official?</strong><br />
        Our Satoshi Nakamoto x Vans designs are exclusive reinterpretations of legacy Vans silhouettes,
        rebuilt with Nakamoto DNA.
      </p>

      <p>
        <strong>Do you ship worldwide?</strong><br />
        Yes — global shipping with secure tracking. We accept both crypto and fiat payments.
      </p>

      <p>
        <strong>Where can I find the latest drops?</strong><br />
        Explore the live Fall/Winter ’24 Collection and upcoming Big Tourist SS25 series at{" "}
        <a
          href="https://satoshiinakamoto.com/"
          target="_blank"
          className="underline font-medium"
        >
          satoshiinakamoto.com
        </a>
      </p>
    </div>
  </div>
</div>

        </>
    )
}