const priorityStyles = {
  red: {
    border: 'border border-red-500/50',
    badge: 'bg-red-500/10 text-red-600 dark:text-red-400',
  },
  orange: {
    border: 'border border-orange-500/50',
    badge: 'bg-orange-500/10 text-orange-600 dark:text-orange-400',
  },
  gray: {
    border: 'border border-gray-500/40',
    badge: 'bg-gray-500/10 text-gray-600 dark:text-gray-400',
  },
}

const DisruptedCargoPanel = ({ cargoList, onDragStart, onDrop, onDragEnd = () => {}, scores = {} }) => {
  const handleDragOver = (event) => {
    event.preventDefault()
  }

  const handleDrop = (event) => {
    event.preventDefault()
    const awb = event.dataTransfer.getData('text/plain')
    if (awb) {
      onDrop(awb, 'unassigned')
    }
  }

  return (
    <div
      className="flex flex-col gap-4 overflow-hidden rounded-xl bg-white dark:bg-[#192633] p-4 shadow-sm border border-[#e5e7eb] dark:border-[#233648]"
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <div className="flex flex-col">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
          Disrupted Cargo ({cargoList.length})
        </h3>
        <div className="mt-3">
          <label className="flex flex-col min-w-40 h-11 w-full">
            <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
              <div className="text-gray-500 dark:text-gray-400 flex border-none bg-[#f0f2f5] dark:bg-[#101922] items-center justify-center pl-3.5 rounded-l-lg">
                <span className="material-symbols-outlined text-xl">search</span>
              </div>
              <input
                className="flex w-full min-w-0 flex-1 rounded-r-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#137fec]/50 border-none bg-[#f0f2f5] dark:bg-[#101922] h-full placeholder:text-gray-500 dark:placeholder:text-gray-400 pl-2 text-sm"
                placeholder="Search by AWB or filter by priority"
              />
            </div>
          </label>
        </div>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto pr-2">
        {cargoList.map((cargo) => {
          const style = priorityStyles[cargo.priorityColor] ?? priorityStyles.gray
          const score = scores[cargo.awb]
          return (
            <div
              key={cargo.awb}
              className={`cursor-grab active:cursor-grabbing rounded-xl bg-white dark:bg-[#233648] p-3 shadow-sm ${style.border}`}
              draggable
              onDragStart={(event) => onDragStart(event, cargo.awb)}
              onDragEnd={onDragEnd}
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                    {cargo.awb}
                  </p>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${style.badge}`}>
                    {cargo.priority}
                  </span>
                </div>
                <p className="text-base font-bold text-gray-900 dark:text-white">{cargo.code}</p>
                <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                  <span>
                    {cargo.destination} • {cargo.pallets} pallets
                  </span>
                  <div className="flex items-center gap-2">
                    {cargo.attributes.map((attribute) => (
                      <span key={`${cargo.awb}-${attribute}`} className="material-symbols-outlined text-lg">
                        {attribute}
                      </span>
                    ))}
                  </div>
                </div>
                {typeof score === 'number' && (
                  <p className="text-xs text-[#137fec] font-semibold">Auto-score: {score}</p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default DisruptedCargoPanel
