import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = path => readFileSync(new URL('../../src/tools/components/' + path, import.meta.url), 'utf8')

test('SAP Operations exposes all six deep-linked workspaces without changing ST03N routing', () => {
  const navigation = read('RundeckPerformanceNavigation.jsx')
  const state = read('RundeckPerformanceNavigationState.js')
  for (const key of ['performance','jobs','events','sap-checks','infrastructure','system-data','monthly-review']) {
    assert.match(state, new RegExp("id: '" + key + "'"))
  }
  assert.match(state, /location\.hash/)
  assert.match(navigation, /aria-current=\{activeView === item\.id/)
  assert.match(navigation, /href=\{item\.id === 'performance'/)
})

test('performance shell preserves live components and uses page navigation for operations', () => {
  const wrapper = read('RundeckMonitoringHistory.jsx')
  for (const component of ['RundeckMonitoringHistoryCore','RundeckJobsProgramsWorkspace',
    'RundeckEvidenceTimeline','RundeckObservationHistory','RundeckSapIssues',
    'RundeckAvailability','RundeckInfrastructure','RundeckMonthlyReview']) {
    assert.ok(wrapper.includes('<' + component), component + ' remains connected')
  }
  assert.match(wrapper, /window\.addEventListener\('hashchange', sync\)/)
  assert.match(wrapper, /activeView === 'performance'/)
  assert.match(wrapper, /<RundeckPerformanceNavigation/)
  assert.match(wrapper, /onOpenEvaluatedWorkload=\{openEvaluatedWorkload\}/)
  assert.match(wrapper, /sourceHosts=\{props\.sourceHosts \|\| \[\]\}/)
})

test('fleet mode disables moving orbit controls and retains source-backed selected APP metrics', () => {
  const core = read('RundeckMonitoringHistoryCore.jsx')
  const app = read('RundeckUnifiedAppInfrastructure.jsx')
  const css = read('RundeckPerformanceShell.css')
  assert.match(core, /fleetMode/)
  assert.match(app, /fleetMode \|\| hosts\.length !== 5/)
  assert.match(app, /matchedInfrastructureHost/)
  assert.match(app, /selectedHost\.cpu_pct/)
  assert.match(app, /selectedHost\.ram_pct/)
  assert.match(css, /grid-template-columns:\s*repeat\(5,\s*minmax\(0,\s*1fr\)\)\s*!important/)
  assert.match(css, /\.rundeckAppChecksPanel\s*\{\s*display:\s*none\s*!important/)
  assert.match(css, /@media\s*\(max-width:\s*640px\)/)
})

test('new UI scope does not remove evidence and infrastructure provenance', () => {
  const app = read('RundeckUnifiedAppInfrastructure.jsx')
  const review = read('RundeckMonthlyReview.jsx')
  const exporter = read('rundeckMonthlyExport.js')
  assert.match(app, /infraHostVerified/)
  assert.match(app, /fsFresh/)
  assert.match(review, /buildMonthlyReportArtifact/)
  assert.match(exporter, /buildMonthlyPdf/)
})

test('performance cockpit is a normal-flow stack; APP fleet, Trends, and Workload cannot share grid cells', () => {
  const css = read('RundeckPerformanceShell.css')
  const core = read('RundeckMonitoringHistoryCore.jsx')
  assert.doesNotMatch(css, /display:\s*contents\s*!important/)
  assert.match(css, /\.rundeckMonitoring\.rundeckCockpitV13491\s*\{[\s\S]*?display:\s*flex\s*!important/)
  assert.match(css, /flex-direction:\s*column\s*!important/)
  assert.match(css, /grid-template-areas:\s*none\s*!important/)
  assert.match(css, /\.rundeckAppHexMain\.rundeckAppThreePanels\s*\{[\s\S]*?grid-template-columns:\s*minmax/)
  assert.match(css, /\.rundeckTrendBandV13454/)
  assert.match(css, /\.rundeckJobsProgramsOverview/)
  const a = core.indexOf('<RundeckUnifiedAppInfrastructure')
  const b = core.indexOf('<RundeckServerTrend')
  const c = core.indexOf('<RundeckWorkloadHealth')
  assert.ok(a > 0 && c > a && b > c, 'APP, Evaluation and Storage precede full-width Performance Trends')
  assert.ok(core.indexOf('<RundeckStorageSummary') > a && core.indexOf('<RundeckStorageSummary') < c)
  assert.ok(core.indexOf('<RundeckSapWorkloadMiniCharts') > c && core.indexOf('<RundeckSapWorkloadMiniCharts') < b)
  assert.doesNotMatch(core, /<RundeckIoWaitMiniTrend|<RundeckDiskIoTrend/)
})

test('fleet and selected APP summary use compact two-row layout instead of a stretched empty card', () => {
  const css = read('RundeckPerformanceShell.css')
  const marker = 'v1.35.20 DEV finishing: compact APP fleet'
  assert.ok(css.includes(marker), 'compact finishing rules must be present')
  const compact = css.slice(css.indexOf(marker))
  assert.match(compact, /\.rundeckAppHexMain\.rundeckAppThreePanels\s*\{[\s\S]*?grid-template-columns:\s*minmax\(0,\s*1fr\)/)
  assert.match(compact, /grid-template-rows:\s*auto auto\s*!important/)
  assert.match(compact, /\.rundeckAppMotionPanel\s*\{[\s\S]*?min-height:\s*0\s*!important/)
  assert.match(compact, /\.rundeckAppDetailPanel\s*\{[\s\S]*?display:\s*grid\s*!important/)
  assert.match(compact, /\.rundeckSelectedAppMetrics\s*\{[\s\S]*?grid-template-columns:\s*repeat\(4,\s*minmax\(0,\s*1fr\)\)/)
  assert.match(compact, /@media\s*\(max-width:\s*560px\)/)
  const infra = read('RundeckUnifiedAppInfrastructure.jsx')
  for (const value of ['selectedHost.cpu_pct', 'selectedHost.ram_pct', 'selectedHost.wp_critical', 'selectedInfra.topFs.used_pct', 'openSelectedAnalysis']) {
    assert.ok(infra.includes(value), 'APP metrics and navigation remain source-backed: ' + value)
  }
})

test('Operational Checks own full-page CSS scope without overriding investigation drawers', () => {
  const main = read('RundeckMonitoringHistory.jsx')
  const css = read('RundeckOperationalPagesV135.css')
  assert.match(main, /import '\.\/RundeckOperationalPagesV135\.css'/)
  assert.match(main, /className=\{\x60spherePerformancePage is-\$\{activeView\}\x60\}/)
  for (const view of ['infrastructure', 'sap-checks', 'events', 'jobs']) {
    assert.ok(css.includes('.spherePerformancePage.is-' + view), view + ' is scoped to its own page')
  }
  assert.doesNotMatch(css, /\.rundeckWorkspaceDrawerBody\s*>\s*\.rundeckInfra/)
  assert.doesNotMatch(css, /\.rundeckWorkspaceDrawer\.is-/)
})

test('Infrastructure workspace is stacked with independent readable telemetry cards', () => {
  const css = read('RundeckOperationalPagesV135.css')
  const component = read('RundeckInfrastructure.jsx')
  assert.match(css, /\.is-infrastructure \.rundeckInfraWorkspace\s*\{[\s\S]*?grid-template-columns:\s*minmax\(0,\s*1fr\)/)
  assert.match(css, /\.is-infrastructure \.rundeckInfraGrid\s*\{[\s\S]*?grid-template-columns:\s*minmax\(235px/)
  assert.match(css, /\.is-infrastructure \.rundeckInfraGrid :is\(th, td\)/)
  for (const feature of ['rundeckInfraHostCards', 'rundeckInfraTrendWorkspace', 'rundeckInfraFreshness']) {
    assert.ok(component.includes(feature), feature + ' remains data-backed and selectable')
  }
  assert.match(component, /import SparkChart from/)
  assert.match(read('RundeckInfrastructureTrend.jsx'), /rundeckInfraChartWrap/)
})

test('SAP Checks and Related Events keep their evidence, with responsive full-page layout', () => {
  const css = read('RundeckOperationalPagesV135.css')
  const wrapper = read('RundeckMonitoringHistory.jsx')
  assert.match(css, /\.is-sap-checks \.rundeckSapChecksDetailGrid\s*\{[\s\S]*?grid-template-columns:\s*minmax\(330px/)
  assert.match(css, /\.is-events \.rundeckEvidenceEvent\s*\{[\s\S]*?grid-template-columns:\s*126px/)
  assert.match(css, /\.is-events \.rundeckObservationHistoryTableWrap/)
  for (const prop of ['paired refreshToken={refreshToken} job={selectedJob}', 'readinessRoot={readinessSummaryRoot}', 'historyRoot={incidentHistoryRoot}']) {
    assert.ok(wrapper.includes(prop), 'keeps existing monitoring evidence: ' + prop)
  }
})

test('Jobs & Programs reclaims full width but preserves tabs, saved evaluation and pagination', () => {
  const css = read('RundeckOperationalPagesV135.css')
  const workspace = read('RundeckJobsProgramsWorkspace.jsx')
  assert.match(css, /\.is-jobs \.rundeckJobsProgramsSplit/)
  assert.match(css, /\.is-jobs \.rundeckCurrentWorkload table/)
  for (const text of ['Current', 'Review', 'Search', 'showHealth &&', 'currentContent', 'reviewContent']) {
    assert.ok(workspace.includes(text), text + ' remains operational')
  }
})

test('V1.43 sidebar is collapsible, keyboard labeled and retains all SAP workspaces', () => {
  const nav=read('RundeckPerformanceNavigation.jsx')
  const wrapper=read('RundeckMonitoringHistory.jsx')
  const css=read('RundeckEnterpriseShellV143.css')
  assert.match(nav,/React\.useState\(false\)/)
  assert.match(nav,/data-sidebar-state=\{collapsed \? 'collapsed' : 'expanded'\}/)
  assert.match(nav,/aria-expanded=\{!collapsed\}/)
  assert.match(nav,/aria-label=\{item\.label\}/)
  assert.match(nav,/onClick=\{\(\) => setCollapsed\(value => !value\)\}/)
  assert.match(wrapper,/RundeckEnterpriseShellV143\.css/)
  assert.match(css,/spherePerformanceShell:has\(\.spherePerformanceSidebar\.is-collapsed\)/)
  assert.match(css,/grid-template-columns:64px minmax\(0,1fr\)/)
  assert.match(css,/spherePerformanceSidebar\.is-expanded/)
  assert.match(css,/@media\(max-width:899px\)/)
  // Limit the assertion to the lane declaration; a greedy cross-rule match
  // incorrectly fails when an unrelated collapsed-sidebar rule hides its labels.
  assert.doesNotMatch(css,/\.rundeckAppEvalLane\s*\{[^}]*\bdisplay:\s*none\b/)
})

test('two primary sections preserve old monitoring deep links and collection utilities', () => {
  const state=read('RundeckPerformanceNavigationState.js')
  const nav=read('RundeckPerformanceNavigation.jsx')
  const wrapper=read('RundeckMonitoringHistory.jsx')
  const jobs=read('RundeckJobsProgramsWorkspace.jsx')
  const review=read('RundeckPerformanceReview.jsx')
  assert.match(state,/PRIMARY_PERFORMANCE_VIEWS/)
  for(const label of ['Monitoring','Reports'])assert.ok(state.includes("label:'"+label+"'"))
  assert.doesNotMatch(state.split('export const PRIMARY_PERFORMANCE_VIEWS = [')[1], /label:'Jobs & Programs'/)
  for(const id of ['performance','jobs','events','sap-checks','infrastructure','system-data','monthly-review'])assert.ok(state.includes("id: '"+id+"'"))
  assert.match(nav,/React\.useState\(false\)/)
  assert.match(nav,/SPHERE/)
  assert.match(nav,/PRIMARY_PERFORMANCE_VIEWS\.map/)
  assert.match(nav,/onOpenCollection/)
  assert.match(nav,/onManualUpload/)
  assert.match(wrapper,/aria-label="System Health"/)
  assert.match(wrapper,/sphereHealthSummaryGrid/)
  assert.match(jobs,/const tabs = \['live', 'review'\]/)
  assert.match(review,/React\.useState\(embedded\)/)
  assert.match(wrapper,/sphereHealthSummaryGrid/)
  assert.match(read('RundeckSource.jsx'),/sphere:set-source/)
  assert.match(read('RundeckDataCollection.jsx'),/Open Manual Upload/)
})

test('compact Overview never reserves obsolete evaluation-table height', () => {
  const core = read('RundeckMonitoringHistoryCore.jsx')
  const styles = read('RundeckRevitalization.css')
  const workload = read('RundeckWorkloadHealth.jsx')
  assert.match(core, /querySelector\('\.sphereWorkloadSummary'\)/)
  assert.match(core, /delete overview\.dataset\.viewportFit/)
  assert.match(workload, /compactSummary/)
  assert.match(styles, /\.rundeckWorkloadHealth\.sphereWorkloadSummary\s*\{[\s\S]*?height:auto!important/)
  assert.match(styles, /\.rundeckJobsProgramsHealthSide\s*\{[\s\S]*?min-height:0!important/)
  assert.match(styles, /\.sphereHealthSummaryGrid \.rundeckEvidenceCard\s*\{[\s\S]*?min-height:52px!important/)
})

test('Overview keeps workload and health inline while event evidence opens on demand', () => {
  const core = read('RundeckMonitoringHistoryCore.jsx')
  const wrapper = read('RundeckMonitoringHistory.jsx')
  const workload = read('RundeckWorkloadHealth.jsx')
  const styles = read('RundeckRevitalization.css')
  assert.match(core,/sphereOverviewBottomRow/)
  assert.doesNotMatch(core,/\{props\.serviceSummary\}/)
  assert.match(core,/onOpenDetails=\{props\.onOpenHealthDetails\}/)
  assert.match(core,/<RundeckStorageSummary/)
  assert.match(workload,/sphereWorkloadPriorityList/)
  assert.match(workload,/workloadHealthLevel\(row\) === 'review'/)
  assert.match(workload,/onClick=\{\(\) => openWorkload\(row\)\}/)
  for (const name of ['RundeckAvailability','RundeckSapIssues','RundeckInfrastructure','RundeckEvidenceTimeline']) {
    assert.match(wrapper,new RegExp('<' + name + '[^>]*'))
  }
  assert.match(wrapper,/inlineSummary/)
  assert.match(styles,/\.sphereOverviewBottomRow/)
  assert.match(styles,/\.sphereHealthInlineBlock/)
  assert.match(styles,/\.sphereEventsInlineList/)
})

test('Overview keeps current workloads while collection history opens on demand', () => {
  const core = read('RundeckMonitoringHistoryCore.jsx')
  const work = read('RundeckCurrentWorkload.jsx')
  const wrapper = read('RundeckMonitoringHistory.jsx')
  const styles = read('RundeckRevitalization.css')
  const data = read('RundeckDataCollection.jsx')
  assert.match(core,/viewMode="status"/)
  assert.match(core,/onReview=/)
  assert.match(work,/if \(summaryOnly\)/)
  assert.match(work,/sphereCurrentWorkloadRow/)
  assert.match(work,/Number\.isFinite\(Number\(row\.cpu_pct\)\)/)
  assert.doesNotMatch(wrapper,/collectionHistory\.slice\(0,2\)/)
  assert.match(wrapper,/collectionHistoryUnverified/)
  assert.match(wrapper,/props\.onManualUpload/)
  assert.match(data,/system-data\/history/)
  assert.match(styles,/\.rundeckTripleTrendGrid \.rundeckTrendPlot/)
  assert.match(styles,/\.rundeckTripleTrendGrid \.rundeckTrendChart/)
})

test('DEV navigation and collector history stay available without duplicate top tabs', () => {
 const view=read('RundeckMonitoringHistory.jsx'),s=read('RundeckPerformanceNavigationState.js'),d=read('RundeckDataCollection.jsx')
 const primary=s.split('export const PRIMARY_PERFORMANCE_VIEWS = [')[1]
 const required=primary.split('...(terminalPreviewEnabled')[0]
 assert.equal((required.match(/id:'/g)||[]).length,2)
 assert.match(primary,/\.\.\.\(terminalPreviewEnabled \? \[\{ id:'terminal'/)
 assert.doesNotMatch(view,/className="sphereMonitoringTabs"/)
 assert.match(view,/activeOverlay\?\.type === 'collection-history'/)
 assert.match(view,/collectionHistory\.slice\(0,80\)/)
 assert.match(d,/\['history','History'\]/)
})

test('compact Jobs & Programs validates one API page and never launches the full-page fan-out', () => {
  const health = read('RundeckWorkloadHealth.jsx')
  assert.match(health, /if \(compactSummary\) \{[\s\S]*?validatedWorkloadDots\(first, \[\], 0/)
  assert.match(health, /readVerifiedPopulation\(controller\.signal, compactSummary\)/)
  assert.match(health, /setError\(timedOut \? 'Evaluation request timed out/)
  assert.match(health, /const preview = data\?\.preview \|\| null/)
})

test('terminal preview is DEV-only, lazy loaded and cannot submit credentials', () => {
  const state = read('RundeckPerformanceNavigationState.js')
  const wrapper = read('RundeckMonitoringHistory.jsx')
  const preview = read('RundeckTerminalPreview.jsx')
  assert.match(state, /terminalPreviewEnabled = import\.meta\.env\?\.BASE_URL === '\/dev\/'/)
  assert.match(state, /label:'Reports'[^\n]*\n\s*\.\.\.\(terminalPreviewEnabled/)
  assert.ok(wrapper.includes("React.lazy(() => import('./RundeckTerminalPreview.jsx'))"))
  assert.match(preview, /value="admin" readOnly/)
  assert.match(preview, /type="password"[^\n]*disabled/)
  assert.match(preview, /type="button" disabled>Unlock Terminal/)
  assert.doesNotMatch(preview, /fetch\(|WebSocket|onSubmit|onChange/)
})
