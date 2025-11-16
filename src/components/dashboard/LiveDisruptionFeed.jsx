import { disruptionFeed } from '../../data/dashboardData.js'

const LiveDisruptionFeed = ({ activeFlightId, onSelect }) => {
  return (
    <section className="flex flex-col gap-4 h-full">
      <div className="flex justify-between items-center">
        <h1 className="text-gray-900 dark:text-white text-2xl font-bold">
          Live Disruption Feed
        </h1>
        <div className="flex items-center gap-2 text-green-500">
          <div className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
          </div>
          <span className="text-sm font-medium">Live</span>
        </div>
      </div>

      <div className="flex flex-col gap-3 overflow-y-auto pr-2 -mr-2">
        {disruptionFeed.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect?.(item)}
            className={`text-left bg-white/90 dark:bg-[#1a2632] p-4 rounded-xl border shadow-sm transition-colors ${
              activeFlightId === item.aircraftId
                ? 'border-2 border-[#137fec] ring-2 ring-[#137fec]/20'
                : index === 0
                  ? 'border border-[#137fec]/40'
                  : 'border border-[#e5e7eb] dark:border-[#324d67] hover:border-[#137fec]/60'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className={`rounded-full p-2.5 ${item.iconClasses}`}>
                <span className="material-symbols-outlined">{item.icon}</span>
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <p className="font-bold text-base text-gray-900 dark:text-white">
                    {item.flight} | {item.route}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{item.time}</p>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{item.description}</p>
                <div className="mt-3">
                  <div className="flex w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
                    {item.progressSegments.map((segment) => (
                      <div
                        key={segment.label}
                        className={`${segment.color} h-2.5`}
                        style={{ width: segment.width }}
                      />
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-3 text-xs mt-1.5">
                    {item.progressSegments.map((segment) => (
                      <div key={`${item.id}-${segment.label}`} className="flex items-center gap-1.5 text-gray-600 dark:text-gray-400">
                        <span className={`size-2 rounded-full ${segment.color}`} />
                        <span>{segment.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}

export default LiveDisruptionFeed
