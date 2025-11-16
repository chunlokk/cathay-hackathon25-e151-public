import { useMemo, useState } from 'react'
import DisruptedCargoPanel from '../components/reorg/DisruptedCargoPanel.jsx'
import FlightsBoard from '../components/reorg/FlightsBoard.jsx'
import ReorgHeader from '../components/reorg/ReorgHeader.jsx'
import { disruptedCargo, flights as flightCatalog } from '../data/reorgData.js'

const buildInitialCargoMap = () => {
  const base = disruptedCargo.reduce((acc, cargo) => {
    acc[cargo.awb] = { ...cargo, location: 'unassigned' }
    return acc
  }, {})

  flightCatalog.forEach((flight) => {
    flight.assignments?.forEach((assignment) => {
      if (base[assignment.awb]) {
        base[assignment.awb] = { ...base[assignment.awb], location: flight.id }
      }
    })
  })

  return base
}

const Reorganize = () => {
  const [cargoMap, setCargoMap] = useState(buildInitialCargoMap)
  const [autoScores, setAutoScores] = useState({})
  const [draggingAwb, setDraggingAwb] = useState(null)

  const flights = flightCatalog

  const unassignedCargo = useMemo(
    () => Object.values(cargoMap).filter((cargo) => cargo.location === 'unassigned'),
    [cargoMap],
  )

  const cargoAssignments = useMemo(() => {
    return flights.reduce((acc, flight) => {
      acc[flight.id] = Object.values(cargoMap).filter((cargo) => cargo.location === flight.id)
      return acc
    }, {})
  }, [cargoMap, flights])

  const handleDragStart = (event, awb) => {
    event.dataTransfer.setData('text/plain', awb)
    event.dataTransfer.effectAllowed = 'move'
    setDraggingAwb(awb)
  }

  const handleDragEnd = () => {
    setDraggingAwb(null)
  }

  const handleDrop = (awb, destination) => {
    setCargoMap((prev) => {
      const cargo = prev[awb]
      if (!cargo || cargo.location === destination) {
        return prev
      }
      return {
        ...prev,
        [awb]: { ...cargo, location: destination },
      }
    })
    setDraggingAwb(null)
  }

  const handleAutoSort = () => {
    setCargoMap((prev) => {
      const flightIds = flights.map((flight) => flight.id)
      const updated = {}
      const scoreMap = {}

      Object.values(prev).forEach((cargo) => {
        const randomScore = Math.floor(Math.random() * 100)
        const randomFlightId = flightIds[Math.floor(Math.random() * flightIds.length)]
        updated[cargo.awb] = { ...cargo, location: randomFlightId }
        scoreMap[cargo.awb] = randomScore
      })

      setAutoScores(scoreMap)
      return updated
    })
  }

  return (
    <div className="flex flex-col gap-6 h-[calc(100vh-112px)] bg-[#f0f2f5] dark:bg-[#101922] px-6 py-4">
      <ReorgHeader onAutoSort={handleAutoSort} />
      <div className="grid flex-1 grid-cols-1 gap-6 overflow-hidden lg:grid-cols-3">
        <DisruptedCargoPanel
          cargoList={unassignedCargo}
          onDragStart={handleDragStart}
          onDrop={handleDrop}
          onDragEnd={handleDragEnd}
          scores={autoScores}
        />
        <FlightsBoard
          flights={flights}
          cargoAssignments={cargoAssignments}
          cargoCatalog={cargoMap}
          activeCargo={draggingAwb ? cargoMap[draggingAwb] : null}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          onDrop={handleDrop}
          scores={autoScores}
        />
      </div>
      <footer className="flex shrink-0 items-center justify-end gap-3 border-t border-[#e5e7eb] dark:border-[#233648] bg-white/80 dark:bg-[#192633]/80 px-6 py-3 rounded-xl">
        <button className="flex min-w-[84px] cursor-pointer items-center justify-center rounded-lg h-10 px-4 bg-[#f0f2f5] dark:bg-[#233648] text-gray-800 dark:text-gray-200 text-sm font-bold transition-colors">
          Cancel
        </button>
        <button className="flex min-w-[84px] cursor-pointer items-center justify-center rounded-lg h-10 px-4 bg-[#137fec] text-white text-sm font-bold transition-colors hover:bg-[#0f6dc9]">
          Confirm Changes
        </button>
      </footer>
    </div>
  )
}

export default Reorganize
