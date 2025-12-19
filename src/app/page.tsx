import Image from "next/image";

export default function Home() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center min-h-screen p-8 pb-20 gap-16 font-[family-name:var(--font-geist-sans)]">
      <header className="font-bold text-left">TickCat</header>
      <main className="flex flex-col gap-8 row-start-2 items-center  justify-items-center ">
        <h1 className="text-4xl font-bold">Connecting You and Me, Sharing Life</h1>
        <div className="flex flex-col  sm:flex-row gap-16 ">
          <div className="flex-col ">
            <ol className="list-inside list-square text-sm text-left font-[family-name:var(--font-geist-mono)] ">
              <li className="mb-2 ">
                An international community.
              </li>
              <li>Make international friends here.</li>
            </ol>

            <div className="flex mt-10 gap-4 items-center flex-col sm:flex-row ">
              <a
                className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5"
                target="_blank"
                href="https://play.google.com/store/apps/details?id=com.zero.pop"
                rel="noopener noreferrer"
              >
                Download Android APK
              </a>
              <a
                className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:min-w-44"
                target="_blank"
                rel="noopener noreferrer"
              >
                IOS app in development
              </a>
            </div>
          </div>

          <div className="flex justify-center items-center">
            <Image
              aria-hidden
              src="/images/frame.png"
              alt="Download"
              width={140}
              height={140}
            />
          </div>
        </div>
      </main>
      <footer className="row-start-3 flex gap-6 flex-wrap items-center justify-center">
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="mailto:chat.ling.x@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Zm0 0c0 1.657 1.007 3 2.25 3S21 13.657 21 12a9 9 0 1 0-2.636 6.364M16.5 12V8.25" />
          </svg>
          Contact me →
        </a>
      </footer>
    </div>
  );
}
