import Image from "next/image";

/** iPhone-rand met een schermafbeelding uit /public/screens. */
export default function PhoneFrame({
  src,
  alt,
  priority = false,
  className = "w-[280px]",
}: {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`${className} aspect-[1320/2868] bg-[#1a1a1a] rounded-[44px] border-2 border-white/10 shadow-2xl relative overflow-hidden`}
    >
      <Image src={src} alt={alt} fill className="object-cover object-top" sizes="280px" priority={priority} />
    </div>
  );
}
