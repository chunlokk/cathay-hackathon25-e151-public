const AircraftDetails = ({ aircraft }) => {
  if (!aircraft) {
    return (
      <section className="flex items-center justify-center bg-white/90 dark:bg-[#1a2632] rounded-xl p-6 h-full border border-dashed border-[#e5e7eb] dark:border-[#324d67]">
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          Select any disruption to view linked aircraft details.
        </p>
      </section>
    )
  }

  const { header, stats, events } = aircraft

  return (
    <section className="flex flex-col gap-4 bg-white/90 dark:bg-[#1a2632] rounded-xl p-6 h-full overflow-y-auto border border-[#e5e7eb] dark:border-[#324d67]">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Aircraft Details: {header.registration}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">{header.type}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-green-500">{header.status}</span>
          <div className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-gray-50 dark:bg-[#101922] p-4 rounded-lg">
            <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
            <p className="font-semibold text-lg text-gray-800 dark:text-gray-200">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-[#e5e7eb] dark:border-[#324d67]">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">Maintenance Log</h3>
        <div className="mt-4">
          <ol className="relative border-l border-gray-200 dark:border-gray-700">
            {events.map((event, index) => (
              <li key={event.id} className="mb-6 ml-6">
                <span className={`absolute -left-3 flex size-6 items-center justify-center rounded-full ${event.color} text-white ring-4 ring-white dark:ring-[#1a2632]`}>
                  <span className="material-symbols-outlined text-base">{event.icon}</span>
                </span>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {event.title}{' '}
                      <span className="font-medium text-gray-900 dark:text-white">{event.subtitle}</span>
                    </p>
                  </div>
                  <p className="text-xs text-gray-400 dark:text-gray-500 whitespace-nowrap">{event.timeAgo}</p>
                </div>
                {index < events.length - 1 && <div className="h-6" />}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export default AircraftDetails
