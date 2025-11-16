import { calendarDays, disruptionFilters } from '../../data/dashboardData.js'

const Sidebar = () => {
  return (
    <aside className="hidden lg:flex flex-col w-64 bg-white/90 dark:bg-[#1a2632] border-r border-[#e5e7eb] dark:border-[#324d67]">
      <div className="flex items-center gap-3 p-4 border-b border-[#e5e7eb] dark:border-[#324d67] h-16">
        <div
          className="bg-center bg-no-repeat bg-cover rounded-full size-10"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBLX58ha21Ie-sddGZwgxE8qUPz9wLRCxK0PURqkT56kDRixj2hsBvdu3KoXtkkfIBF8bysW6yTsA9jxgcsUSle4RlDRmNlVM8WhJrfkTaoa0qekSksImn3Q3ye0XFlCbvUICKa9nLLsisZtOU8v04fmfnU5oZrAHjk5B0mtZ81XMni-D-iXYWIAOp8EOzbrgIIKDRHC-16STeDhYNgI4icbJpzN21JYSgLKStsoMmIRigu74u0ZUJ1fB76ElEOr5IHaC9LeMKmZG0')",
          }}
        />
        <div className="flex flex-col">
          <p className="text-gray-900 dark:text-white text-base font-semibold leading-tight">
            Cargo Ops
          </p>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Cathay Hackathon</p>
        </div>
      </div>

      <div className="flex flex-col p-4 gap-4 overflow-y-auto grow">
        <div>
          <label className="flex flex-col min-w-40 h-11 w-full">
            <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
              <div className="text-gray-400 dark:text-gray-500 flex bg-gray-100 dark:bg-[#101922] items-center justify-center pl-3 rounded-l-lg border border-[#e5e7eb] dark:border-[#324d67] border-r-0">
                <span className="material-symbols-outlined text-xl">search</span>
              </div>
              <input
                className="flex w-full min-w-0 flex-1 rounded-r-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#137fec]/50 border border-[#e5e7eb] dark:border-[#324d67] bg-gray-100 dark:bg-[#101922] h-full placeholder:text-gray-500 dark:placeholder:text-gray-400 px-3 border-l-0 text-sm"
                placeholder="Search Flight No..."
              />
            </div>
          </label>
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider px-1">
            Date Range
          </p>
          <div className="flex items-center p-1 justify-between">
            <button className="text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full">
              <span className="material-symbols-outlined flex size-8 items-center justify-center">
                chevron_left
              </span>
            </button>
            <p className="text-gray-900 dark:text-white text-sm font-semibold flex-1 text-center">
              October 2025
            </p>
            <button className="text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full">
              <span className="material-symbols-outlined flex size-8 items-center justify-center">
                chevron_right
              </span>
            </button>
          </div>
          <div className="grid grid-cols-7 text-xs mb-1">
            {calendarDays.weekdays.map((day) => (
              <p
                key={day}
                className="text-gray-500 dark:text-gray-400 font-bold flex h-8 items-center justify-center"
              >
                {day}
              </p>
            ))}
          </div>
          <div className="grid grid-cols-7 text-sm">
            {calendarDays.cells.map((cell, index) => {
              if (cell.type === 'empty') {
                return <span key={`empty-${index}`} />
              }

              const baseClasses =
                'h-8 w-full flex items-center justify-center rounded-full text-sm'
              const rangeClasses =
                cell.type === 'range'
                  ? 'text-white bg-[#137fec]/20'
                  : ''
              const startClasses =
                cell.type === 'range-start'
                  ? 'text-white bg-[#137fec]/20 rounded-l-full'
                  : ''
              const endClasses =
                cell.type === 'range-end'
                  ? 'text-white bg-[#137fec]/20 rounded-r-full'
                  : ''

              return (
                <button
                  key={cell.label}
                  className={`${baseClasses} ${rangeClasses} ${startClasses} ${endClasses} text-gray-800 dark:text-gray-200`}
                >
                  <span
                    className={`flex size-full items-center justify-center ${
                      cell.type === 'range-start'
                        ? 'rounded-l-full bg-[#137fec]'
                        : cell.type === 'range-end'
                          ? 'rounded-r-full bg-[#137fec]'
                          : ''
                    }`}
                  >
                    {cell.label}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider px-1">
            Disruption Type
          </p>
          {disruptionFilters.map((filter) => (
            <label key={filter} className="flex items-center gap-3 p-1 cursor-pointer">
              <input
                defaultChecked
                type="checkbox"
                className="h-5 w-5 rounded border-2 border-[#e5e7eb] dark:border-[#324d67] text-[#137fec] focus:ring-[#137fec]/40"
              />
              <span className="text-gray-800 dark:text-gray-200 text-sm">{filter}</span>
            </label>
          ))}
        </div>

        <div className="pt-2 flex flex-col gap-2">
          <button className="w-full text-white bg-[#137fec] hover:bg-[#0f6dc9] font-semibold py-2.5 px-4 rounded-lg text-sm">
            Apply Filters
          </button>
          <button className="w-full text-gray-700 dark:text-gray-300 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 font-semibold py-2.5 px-4 rounded-lg text-sm">
            Reset
          </button>
        </div>
      </div>

      <div className="p-4 border-t border-[#e5e7eb] dark:border-[#324d67]">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-gray-500 dark:text-gray-400">logout</span>
          <p className="text-gray-800 dark:text-white text-sm font-medium">Logout</p>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
