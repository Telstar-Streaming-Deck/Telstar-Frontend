import Image from "next/image";
import type { ReactNode } from "react";

type AuthBackgroundProps = {
  children: ReactNode;
};

const headphones = [
  { position: "left-[8%] top-[18%] rotate-[-20deg]"},
  { position: "right-[10%] top-[22%] rotate-[18deg]"},
  { position: "left-[16%] top-[48%] rotate-[15deg]"},
  { position: "right-[8%] top-[52%] rotate-[-15deg]"},
  { position: "left-[7%] top-[76%] rotate-[20deg]"},
  { position: "right-[18%] top-[78%] rotate-[-20deg]"},
];

const sparks = [
  { position: "left-[28%] top-[12%]"},
  { position: "right-[28%] top-[15%]"},
  { position: "left-[5%] top-[36%]"},
  { position: "right-[5%] top-[39%]"},
  { position: "left-[28%] top-[68%]"},
  { position: "right-[30%] top-[65%]"},
  { position: "left-[45%] top-[25%]"},
];

export default function AuthBackground({
  children,
}: AuthBackgroundProps) {
  return (
    <main className="relative flex min-h-dvh w-full flex-col items-center overflow-hidden bg-page-bg px-4">
      <div className="absolute left-[2%] top-[2%] z-20 sm:left-[4%] sm:top-[4%] md:left-[5%] md:top-[6%]">
        <Image
          src="/assets/auth/logo.svg"
          alt="Telstar"
          width={48}
          height={48}
        />
      </div>

      <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden="true">
        {headphones.map((item, index) => (
          <div
            key={index}
            className={`absolute ${item.position}`}
          >
            <Image
              src="/assets/auth/headphone.svg"
              alt="headphone"
              width={50}
              height={50}
              className="h-auto w-4 sm:w-5 md:w-6"
            />
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden="true">
        {sparks.map((item, index) => (
          <div
            key={index}
            className={`absolute ${item.position} opacity-70`}
          >
            <Image
              src="/assets/auth/spark.svg"
              alt="spark"
              width={50}
              height={50}
              className="h-auto w-3 sm:w-4 md:w-5"
            />
          </div>
        ))}
      </div>

      <div className="relative z-10 flex w-full flex-1 flex-col items-center justify-center py-24 sm:py-28 md:py-32">
        {children}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[100px] w-full sm:h-[150px] md:h-[190px] lg:h-[230px] xl:h-[260px]">
        <Image
          src="/assets/auth/Streaming%20Desk%20Setup.svg"
          alt="bottom_illustration"
          fill
          sizes="100vw"
          className="object-contain object-bottom"
        />
      </div>

    </main>
  );
}
