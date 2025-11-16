const clamp = (value, min, max) => Math.min(Math.max(value, min), max)

const sumPallets = (items = []) => items.reduce((sum, item) => sum + (item?.pallets || 0), 0)

const getInitialTrackedPallets = (flight, cargoCatalog) => {
  if (!flight.assignments?.length) return 0
  return flight.assignments.reduce((sum, assignment) => {
    const pallets = cargoCatalog[assignment.awb]?.pallets || 0
    return sum + pallets
  }, 0)
}

const formatAvailabilityLabel = (template, palletsLeft) => {
  const safePallets = Math.max(Math.round(palletsLeft), 0)
  if (!template) return `${safePallets} pallets available`
  const replaced = template.replace(/^[0-9]+(?:\.[0-9]+)?\s*pallets/i, `${safePallets} pallets`)
  return replaced.includes('pallets') ? replaced : `${safePallets} pallets available`
}

const DropRestrictionOverlay = ({ icon = '✕', title, subtitle }) => (
  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1 rounded-lg bg-white/75 dark:bg-black/60 text-gray-700 dark:text-gray-200 text-sm font-semibold">
    <span className="text-2xl">{icon}</span>
    <span className="text-[11px] uppercase tracking-wide text-center">
      {title}
      <br />
      {subtitle}
    </span>
  </div>
)

const FlightsBoard = ({
  flights,
  cargoAssignments,
  cargoCatalog = {},
  activeCargo = null,
  onDragStart,
  onDragEnd = () => {},
  onDrop,
  scores = {},
}) => {
  return (
    <div className="grid grid-cols-1 gap-6 overflow-hidden lg:col-span-2 md:grid-cols-2 xl:grid-cols-3">
      {flights.map((flight) => {
        const confidencePct = typeof flight.confidenceIndex === 'number' ? flight.confidenceIndex : Math.round(Math.random() * 100)

        const totalPalletCapacity = flight.capacityPallets || 40
        const baseLoadPallets = totalPalletCapacity * (clamp(flight.utilization ?? 0, 0, 100) / 100)
        const baselineTrackedPallets = getInitialTrackedPallets(flight, cargoCatalog)
        const staticLoad = Math.max(baseLoadPallets - baselineTrackedPallets, 0)
        const dynamicCargo = cargoAssignments[flight.id] || []
        const dynamicPallets = sumPallets(dynamicCargo)
        const usedPallets = clamp(staticLoad + dynamicPallets, 0, totalPalletCapacity)
        const utilizationPercent = Math.round((usedPallets / totalPalletCapacity) * 100)
        const remainingPallets = totalPalletCapacity - usedPallets
        const availabilityLabel = formatAvailabilityLabel(flight.availability, remainingPallets)

        const activeCargoIsPet = Boolean(activeCargo?.attributes?.includes('pets'))
        const isPassengerOnly = Boolean(flight.noPets)
        const isPetNotAllowed = activeCargoIsPet && isPassengerOnly

        const activeCargoIsDg = Boolean(activeCargo?.attributes?.includes('package'));
        const isSafeOnly = Boolean(flight.noDg);
        const isDgNotAllowed = activeCargoIsDg && isSafeOnly;

        const isDropDisabled = isDgNotAllowed || isPetNotAllowed
        const dropRestrictions = []

        if (isDropDisabled && isPetNotAllowed) {
          dropRestrictions.push({
            reason: 'pets',
            title: 'Passenger flight',
            subtitle: 'Pets not allowed',
          })
        }

        if (isDropDisabled && isDgNotAllowed) {
          dropRestrictions.push({
            reason: 'dg',
            title: 'Non cargo flight',
            subtitle: 'Dangerous goods not allowed',
          })
        }

        return (
          <div
            key={flight.id}
            className="flex flex-col gap-4 rounded-xl bg-white dark:bg-[#192633] p-4 shadow-sm border border-[#e5e7eb] dark:border-[#233648]"
          >
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-bold text-gray-900 dark:text-white">Flight {flight.id}</h4>
                <span className={`text-sm font-medium ${flight.statusColor}`}>{flight.status}</span>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400">{flight.departure}</p>
              <div>
                <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
                  <span>Match Index</span>
                  <span>{confidencePct}%</span>
                </div>
                <div className="w-full bg-[#f0f2f5] dark:bg-[#101922] rounded-full h-2">
                  <div
                    className="h-2 rounded-full bg-[#137fec]"
                    style={{ width: `${Math.min(Math.max(confidencePct, 0), 100)}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-gray-500 dark:text-gray-400 mt-1">
                  <span>100%</span>
                  <span>0%</span>
                </div>
              </div>
              <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
                <span>{flight.capacityLabel}</span>
                <span>{utilizationPercent}% Full</span>
              </div>
              <div className="w-full bg-[#f0f2f5] dark:bg-[#101922] rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${utilizationPercent >= 75 ? 'bg-orange-500' : 'bg-green-500'}`}
                  style={{ width: `${clamp(utilizationPercent, 0, 100)}%` }}
                />
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{availabilityLabel}</div>
            </div>
            <div
              className={`relative flex-1 rounded-lg border-2 border-dashed border-[#e5e7eb] dark:border-[#233648] bg-[#f0f2f5] dark:bg-[#101922] p-4 space-y-2 transition-all ${isDropDisabled ? 'opacity-60 bg-gray-200 dark:bg-[#1b2736] border-gray-300 dark:border-[#2f4052]' : ''}`}
              aria-disabled={isDropDisabled}
              onDragOver={(event) => {
                if (isDropDisabled) return
                event.preventDefault()
              }}
              onDrop={(event) => {
                if (isDropDisabled) return
                event.preventDefault()
                const awb = event.dataTransfer.getData('text/plain')
                if (awb) {
                  onDrop(awb, flight.id)
                }
              }}
            >
              {dropRestrictions.map(({ reason, title, subtitle }) => (
                <DropRestrictionOverlay key={`${flight.id}-${reason}`} title={title} subtitle={subtitle} />
              ))}


              {cargoAssignments[flight.id]?.length ? (
                cargoAssignments[flight.id].map((cargo) => (
                  <div
                    key={`${flight.id}-${cargo.awb}`}
                    className="rounded-lg border border-[#e5e7eb] dark:border-[#324d67] bg-white dark:bg-[#233648] p-2 shadow-sm cursor-grab"
                    draggable
                    onDragStart={(event) => onDragStart(event, cargo.awb)}
                    onDragEnd={onDragEnd}
                  >
                    <p className="text-xs font-bold text-gray-900 dark:text-white">{cargo.awb}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{cargo.pallets} pallets</p>
                    {typeof scores[cargo.awb] === 'number' && (
                      <p className="text-[10px] text-[#137fec] font-semibold">Auto-score: {scores[cargo.awb]}</p>
                    )}
                  </div>
                ))
              ) : (
                <p className="text-center text-sm text-gray-500 dark:text-gray-400">Drop cargo here</p>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default FlightsBoard
