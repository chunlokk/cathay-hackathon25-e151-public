const ReorgHeader = ({ onAutoSort }) => {
  return (
    <header className="flex flex-col gap-4">
      <div className="flex flex-wrap justify-between gap-3">
        <div className="flex flex-col gap-1">
          <p className="text-gray-900 dark:text-white text-3xl font-black leading-tight tracking-tight">
            Flight CX450 - HKG &gt; TPE Disrupted
          </p>
          <p className="text-gray-500 dark:text-gray-400 text-base">
            Re-route cargo by dragging cards from 'Disrupted Cargo' to an 'Available Flight'.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onAutoSort}
            className="flex min-w-[84px] cursor-pointer items-center justify-center rounded-lg h-10 px-4 bg-[#137fec] text-white text-sm font-bold transition-colors hover:bg-[#0f6dc9]"
          >
            Auto Organize Cargo
          </button>
          <button className="flex items-center justify-center rounded-lg h-10 w-10 bg-white dark:bg-[#192633] text-gray-500 dark:text-gray-300">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button className="flex items-center justify-center rounded-lg h-10 w-10 bg-white dark:bg-[#192633] text-gray-500 dark:text-gray-300">
            <span className="material-symbols-outlined">toggle_on</span>
          </button>
          <div
            className="bg-center bg-no-repeat bg-cover rounded-full size-10"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCPjUK5_lpzwqQg5VVKPzRXVPBBDkH-UJivyaQJHNqdTKaZHkw3PBT1dj66aqQgMxKgwhz3_wxhZAlutcMmF1mKQC4jJERqjqCMXXf7zq9fURUfwNE7-4ouHI57UNFQP2duIdWQQL2kpjjdSd42Sjz2aMRxDRp2sJirMwV1lDn79FrG8KfzuLNS3ufp5WaWc0ZFmoP--KXLnkejyl9wRcfvNhT2TGnXb1pAQFbBOOjdPuAfPNQxAZvLyenoXAu4CSRGuyCjrkYZ7to')",
            }}
          />
        </div>
      </div>
    </header>
  )
}

export default ReorgHeader
