import Image from "next/image";

export default function HeroIllustration() {
  return (
    <div className="flex justify-center items-center">
      <Image
        src="/hero-illustration.png"
        alt="ABM Tech Solutions"
        width={650}
        height={430}
        priority
        className="w-full max-w-[650px] h-auto object-contain"
      />
    </div>
  );
}