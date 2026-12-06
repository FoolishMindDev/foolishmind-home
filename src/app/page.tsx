import Image from "next/image";

export default function Home() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start">
        <Image
          src="/foolishmind_logo_image_circle.png"
          alt="FoolishMind logo"
          width={180}
          height={38}
          priority
        />
        <h1 className="text-2xl sm:text-4xl font-bold">풀리시 마인드</h1>

        <section className="flex flex-col gap-8">
          <h2 className="text-xl sm:text-3xl font-bold">앱/서비스 개발</h2>
          <section className="flex flex-col gap-2">
            <h3 className="text-xl sm:text-2xl font-bold">프로덕트</h3>
            <p className="text-sm sm:text-base">
              직접 기획하고 개발하여 운영 중인 프로덕트
            </p>
            <ul className="list-disc list-inside text-sm sm:text-base space-y-4">
              <li className="flex items-center gap-4">
                <Image src="/habitfund.webp" alt="Habit Fund" width={60} height={60} />
                <div>
                  HabitFund: <a href="https://apps.apple.com/app/habit-fund/id6740895553" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">Habit Fund</a> - 습관과 루틴을 형성하고 가치를 쌓아가는 자기계발 앱
                </div>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-[60px] h-[60px] flex items-center justify-center">
                  <Image src="/weneeddance.png" alt="WeNeed.Dance" width={60} height={25} className="dark:hidden object-contain" />
                  <Image src="/weneeddance_white.png" alt="WeNeed.Dance" width={60} height={25} className="hidden dark:block object-contain" />
                </div>
                <div>
                  WeNeed.Dance: <a href="https://weneed.dance" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">WeNeed.Dance</a> - 글로벌/로컬 댄스 이벤트 플랫폼 서비스
                </div>
              </li>
            </ul>
          </section>
          <section className="flex flex-col gap-2">
            <h3 className="text-xl sm:text-2xl font-bold">응원봉</h3>
            <p className="text-sm sm:text-base">
              블루투스를 기반으로 아이돌 응원봉을 제어하는 앱
            </p>
            <ul className="list-disc list-inside text-sm sm:text-base space-y-4">
              <li className="flex items-center gap-4">
                <Image src="/highlight.webp" alt="Highlight Light Stick" width={60} height={60} />
                <div>
                  하이라이트: <a href="https://apps.apple.com/app/highlight-light-stick/id1623935223" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">Highlight Light Stick</a>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <Image src="/limyoungwoong.webp" alt="임영웅 응원봉" width={60} height={60} />
                <div>
                  임영웅: <a href="https://apps.apple.com/app/임영웅-응원봉/id1620771450" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">임영웅 응원봉</a>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <Image src="/paulkim.webp" alt="Paul Kim Light" width={60} height={60} />
                <div>
                  폴킴: <a href="https://apps.apple.com/app/paul-kim-light/id6450698392" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">Paul Kim Light</a>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <Image src="/ateez.webp" alt="Ateez Lightiny" width={60} height={60} />
                <div>
                  Ateez: <a href="https://apps.apple.com/app/ateez-lightiny/id6443964628" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">Ateez Lightiny</a>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <Image src="/leesungyoon.webp" alt="이승윤 응원봉" width={60} height={60} />
                <div>
                  이승윤: <a href="https://apps.apple.com/app/이승윤-응원봉/id6450698505" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">이승윤 응원봉</a>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <Image src="/xikers.webp" alt="Xikers Official Light Stick" width={60} height={60} />
                <div>
                  Xikers: <a href="https://apps.apple.com/app/xikers-official-light-stick/id6479165774" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">Xikers Official Light Stick</a>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <Image src="/triples.webp" alt="TripleS Official Light Stick" width={60} height={60} />
                <div>
                  TripleS: <a href="https://apps.apple.com/app/triples-official-light-stick/id6503432587" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">TripleS Official Light Stick</a>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <Image src="/kt_beatbat.webp" alt="KT Beatbat" width={60} height={60} />
                <div>
                  KT Beatbat: <a href="https://apps.apple.com/app/kt-beatbat/id6813175800" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">KT Beatbat</a>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <Image src="/hrtzwav.jpg" alt="hrtz.wav LIGHT STICK" width={60} height={60} />
                <div>
                  hrtz.wav: <a href="https://apps.apple.com/us/app/hrtz-wav-light-stick/id6822222198" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">hrtz.wav LIGHT STICK</a>
                </div>
              </li>
            </ul>
          </section>
        </section>

        

      </main>
      <footer className="row-start-3 flex gap-6 flex-wrap items-center justify-center">
        <a
          className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5"
          href="mailto:stay@foolishmind.dev"
          target="_blank"
          rel="noopener noreferrer"
        >
          Contact Us: stay@foolishmind.dev
        </a>
      </footer>
    </div>
  );
}
