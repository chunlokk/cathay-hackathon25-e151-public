import { useMemo, useState } from 'react'
import Sidebar from '../components/dashboard/Sidebar.jsx'
import LiveDisruptionFeed from '../components/dashboard/LiveDisruptionFeed.jsx'
import AircraftDetails from '../components/dashboard/AircraftDetails.jsx'
import { aircraftDetailsById, disruptionFeed } from '../data/dashboardData.js'

const Dashboard = () => {
  const [activeAircraftId, setActiveAircraftId] = useState(
    disruptionFeed[0]?.aircraftId,
  )

  const selectedAircraft = useMemo(
    () => (activeAircraftId ? aircraftDetailsById[activeAircraftId] : null),
    [activeAircraftId],
  )

  const handleSelect = (item) => {
    if (item?.aircraftId) {
      setActiveAircraftId(item.aircraftId)
    }
  }

  return (
    <div className="flex h-[calc(100vh-112px)] bg-[#f6f7f8] dark:bg-[#101922] text-gray-900 dark:text-gray-100">
      <Sidebar />
      <main className="flex-1 grid grid-cols-12 gap-6 p-6 overflow-hidden">
        <section className="col-span-12 lg:col-span-5 flex flex-col gap-4 h-full">
          <LiveDisruptionFeed activeFlightId={activeAircraftId} onSelect={handleSelect} />
        </section>
        <section className="col-span-12 lg:col-span-7 h-full">
          <AircraftDetails aircraft={selectedAircraft} />
        </section>
      </main>
    </div>
  )
}

export default Dashboard
