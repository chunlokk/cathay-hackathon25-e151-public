export const disruptionFeed = [
  {
    id: 'cx251',
    flight: 'CX251',
    route: 'HKG > LHR',
    time: '15:45 UTC',
    description: 'A350 Tech Fault - Hyd. System',
    icon: 'build',
    iconClasses: 'bg-red-500/20 text-red-500',
    aircraftId: 'b-lre',
    progressSegments: [
      { label: 'General', color: 'bg-blue-500', width: '50%' },
      { label: 'Pharma', color: 'bg-green-500', width: '25%' },
      { label: 'AVI', color: 'bg-yellow-500', width: '15%' },
      { label: 'DGR', color: 'bg-purple-500', width: '10%' },
    ],
  },
  {
    id: 'cx880',
    flight: 'CX880',
    route: 'HKG > TPE',
    time: '18:20 UTC',
    description: 'Aircraft Downgrade 777 > A330',
    icon: 'arrow_downward_alt',
    iconClasses: 'bg-orange-500/20 text-orange-500',
    aircraftId: 'b-kpx',
    progressSegments: [
      { label: 'General', color: 'bg-blue-500', width: '80%' },
      { label: 'AVI', color: 'bg-yellow-500', width: '20%' },
    ],
  },
  {
    id: 'cx521',
    flight: 'CX521',
    route: 'HKG > NRT',
    time: '22:00 UTC',
    description: 'Aircraft Swap (No impact)',
    icon: 'swap_horiz',
    iconClasses: 'bg-blue-500/20 text-blue-500',
    aircraftId: 'b-lnc',
    progressSegments: [
      { label: 'General', color: 'bg-blue-500', width: '100%' },
    ],
  },
]

export const disruptionFilters = [
  'Aircraft Swap',
  'Aircraft Downgrade',
  'Ops Disruption',
]

export const calendarDays = {
  weekdays: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
  cells: [
    { label: '', type: 'empty' },
    { label: '', type: 'empty' },
    { label: '', type: 'empty' },
    { label: '1' },
    { label: '2' },
    { label: '3' },
    { label: '4' },
    { label: '5', type: 'range-start' },
    { label: '6', type: 'range' },
    { label: '7', type: 'range' },
    { label: '8', type: 'range' },
    { label: '9', type: 'range' },
    { label: '10', type: 'range-end' },
    { label: '11' },
    { label: '12' },
  ],
}

export const aircraftDetailsById = {
  'b-lre': {
    header: {
      registration: 'B-LRE',
      type: 'Airbus A350-900',
      status: 'Grounded (Tech)',
    },
    stats: [
      { label: 'Status', value: 'Tech Hold - Hydraulics' },
      { label: 'Location', value: 'HKG, Stand S42' },
      { label: 'Max Payload', value: '55,000 kg' },
      { label: 'Total Hours', value: '12,450 hrs' },
      { label: 'Last A-Check', value: '2025-09-15' },
      { label: 'Next C-Check', value: '2026-03-10' },
    ],
    events: [
      {
        id: 1,
        title: 'Hydraulic System Leak',
        subtitle: 'Inspection Underway',
        timeAgo: '2h ago',
        icon: 'build',
        color: 'bg-red-500',
      },
      {
        id: 2,
        title: 'Replacement pump ordered',
        subtitle: 'ETA 40 min',
        timeAgo: '30m ago',
        icon: 'local_shipping',
        color: 'bg-yellow-500',
      },
      {
        id: 3,
        title: 'Arrived from LHR',
        subtitle: 'as CX252',
        timeAgo: '1d ago',
        icon: 'flight_land',
        color: 'bg-blue-500',
      },
    ],
  },
  'b-kpx': {
    header: {
      registration: 'B-KPX',
      type: 'Boeing 777-300ER',
      status: 'Downgraded Equipment',
    },
    stats: [
      { label: 'Status', value: 'Operating with reduced payload' },
      { label: 'Location', value: 'HKG, Gate 27' },
      { label: 'Max Payload', value: '42,000 kg (temp)' },
      { label: 'Crew Ready', value: 'Yes' },
      { label: 'Cargo Accepted', value: '68%' },
      { label: 'Next Maint', value: '2025-11-22' },
    ],
    events: [
      {
        id: 4,
        title: 'Equipment downgrade',
        subtitle: '777 > A330 confirmed',
        timeAgo: '20m ago',
        icon: 'swap_vert',
        color: 'bg-orange-500',
      },
      {
        id: 5,
        title: 'Payload recalculated',
        subtitle: 'Dispatch pushback approved',
        timeAgo: '12m ago',
        icon: 'task_alt',
        color: 'bg-green-500',
      },
      {
        id: 6,
        title: 'Outbound fueling',
        subtitle: 'Completed',
        timeAgo: '55m ago',
        icon: 'local_gas_station',
        color: 'bg-blue-500',
      },
    ],
  },
  'b-lnc': {
    header: {
      registration: 'B-LNC',
      type: 'Airbus A321P2F',
      status: 'Ready - Swap Standby',
    },
    stats: [
      { label: 'Status', value: 'Hot standby' },
      { label: 'Location', value: 'HKG, Remote Bay R18' },
      { label: 'Max Payload', value: '28,000 kg' },
      { label: 'Crew On-site', value: 'In Briefing' },
      { label: 'Turn Time', value: '45 min' },
      { label: 'Next Check', value: '2026-01-02' },
    ],
    events: [
      {
        id: 7,
        title: 'Swap candidate selected',
        subtitle: 'Awaiting Ops confirm',
        timeAgo: '10m ago',
        icon: 'swap_horiz',
        color: 'bg-blue-500',
      },
      {
        id: 8,
        title: 'Fuel upload requested',
        subtitle: 'Tankering from stand',
        timeAgo: 'just now',
        icon: 'local_gas_station',
        color: 'bg-purple-500',
      },
      {
        id: 9,
        title: 'Cabin inspection',
        subtitle: 'Cargo nets secured',
        timeAgo: '25m ago',
        icon: 'inventory_2',
        color: 'bg-green-500',
      },
    ],
  },
}
