import Image from "next/image";

const Banner = () => {
  return (
    <section className="relative w-screen h-[70vh] md:h-[85vh]">
      <Image
        src="/satoshi-nakamoto-banner.jpg"
        alt="Banner Image"
        fill
        priority
        className="object-contain"
      />
    </section>
  );
};

export default Banner;
