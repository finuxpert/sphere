const terminalPreviewEnabled = import.meta.env?.BASE_URL === '/dev/'

export const PERFORMANCE_VIEWS = [
  { id: 'performance', label: 'Performance', icon: 'activity', group: 'Monitoring' },
  { id: 'jobs', label: 'Jobs & Programs', icon: 'workload', group: 'Operational Checks' },
  { id: 'events', label: 'Related Events', icon: 'history' },
  { id: 'sap-checks', label: 'SAP Checks', icon: 'activity' },
  { id: 'infrastructure', label: 'Infrastructure', icon: 'server' },
  { id: 'system-data', label: 'Data Collection', icon: 'database' },
  { id: 'monthly-review', label: 'Monthly Review', icon: 'history' },
  ...(terminalPreviewEnabled ? [{ id: 'terminal', label: 'Terminal Console', icon: 'server' }] : []),
]

export function performanceViewFromHash() {
  if (typeof window === 'undefined') return 'performance'
  const parts = window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean)
  return parts[0] === 'tool' && parts[1] === 'logs' && PERFORMANCE_VIEWS.some(item => item.id === parts[2])
    ? parts[2] : 'performance'
}


// The primary sidebar is deliberately small. Legacy routes remain recognized
// by performanceViewFromHash() for saved bookmarks and investigation drawers.
export const PRIMARY_PERFORMANCE_VIEWS = [
  { id:'performance', label:'Monitoring', icon:'activity' },
  { id:'monthly-review', label:'Reports', icon:'history' },
  ...(terminalPreviewEnabled ? [{ id:'terminal', label:'Terminal Console', icon:'server' }] : []),
]
