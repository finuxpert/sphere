import fs from 'node:fs'

const read = (path) => fs.readFileSync(path, 'utf8')
const files = {
  version: read('src/app/version.js'),
  wrapper: read('src/tools/components/RundeckMonitoringHistory.jsx'),
  monitoringCore: read('src/tools/components/RundeckMonitoringHistoryCore.jsx'),
  source: read('src/tools/components/RundeckSource.jsx'),
  availability: read('src/tools/components/RundeckAvailability.jsx'),
  availabilityBackend: read('backend/rundeck_availability.py'),
  core: read('src/tools/components/RundeckMonitoringHistoryCore.jsx'),
  workspace: read('src/tools/components/RundeckWorkspace.css'),
  appServerAnalysis: read('src/tools/components/RundeckAppServerAnalysis.jsx'),
  appServerAnalysisCss: read('src/tools/components/RundeckAppServerAnalysis.css'),
  sm37: read('src/tools/components/RundeckSm37Verification.jsx'),
  performanceReview: read('src/tools/components/RundeckPerformanceReview.jsx'),
  jobsPrograms: read('src/tools/components/RundeckJobsProgramsWorkspace.jsx'),
  quickAnalysis: read('src/tools/components/RundeckReviewQuickAnalysis.jsx'),
  quickAnalysisCss: read('src/tools/components/RundeckReviewQuickAnalysis.css'),
  monitoringCss: read('src/tools/components/RundeckMonitoringHistory.css'),
  liveOverview: read('src/tools/components/RundeckLiveOverview.jsx'),
  unifiedApp: read('src/tools/components/RundeckUnifiedAppInfrastructure.jsx'),
  unifiedAnalysis: read('src/tools/components/RundeckUnifiedAppAnalysis.jsx'),
  unifiedAnalysisCss: read('src/tools/components/RundeckUnifiedAppAnalysis.css'),
  unifiedState: read('src/tools/components/rundeckUnifiedHost.js'),
  infraFreshness: read('src/tools/components/infrastructureFreshness.js'),
  dataQuality: read('src/tools/components/rundeckDataQuality.js'),
  liveOverviewCss: read('src/tools/components/RundeckLiveOverview.css'),
  operatorMotion: read('src/tools/components/RundeckOperatorMotion.css'),
  cockpitPolish: read('src/tools/components/RundeckCockpitPolish.css'),
  appThreePanelCss: read('src/tools/components/RundeckAppThreePanel.css'),
  closingBackend: read('backend/rundeck_closing.py'),
  closingMigration: read('backend/db/migrations/versions/20260929_0007_rundeck_analysis_closures.py'),
  evaluationBackend: read('backend/rundeck_evaluation.py'),
  consumersBackend: read('backend/rundeck_consumers.py'),
  jobHistoryBackend: read('backend/rundeck_job_history.py'),
  infrastructure: read('src/tools/components/RundeckInfrastructure.jsx'),
  infrastructureChart: read('src/tools/components/RundeckInfrastructureTrend.jsx'),
  infrastructureCss: read('src/tools/components/RundeckInfrastructure.css'),
  infrastructureBackend: read('backend/rundeck_infra_api.py'),
  observationHistory: read('src/tools/components/RundeckObservationHistory.jsx'),
  uiPolish: read('src/tools/components/RundeckUiPolish.css'),
  sourceCss: read('src/tools/components/RundeckSource.css'),
  currentWorkload: read('src/tools/components/RundeckCurrentWorkload.jsx'),
  currentWorkloadCss: read('src/tools/components/RundeckCurrentWorkload.css'),
  availabilityCss: read('src/tools/components/RundeckAvailability.css'),
  evidenceCss: read('src/tools/components/RundeckEvidenceTimeline.css'),
  evidenceTimeline: read('src/tools/components/RundeckEvidenceTimeline.jsx'),
  evidenceBackend: read('backend/rundeck_evidence.py'),
  sapIssues: read('src/tools/components/RundeckSapIssues.jsx'),
  operationalEvidence: read('src/tools/components/RundeckOperationalEvidence.jsx'),
  performanceNavigation: read('src/tools/components/RundeckPerformanceNavigationState.js'),
  investigationContext: read('src/tools/components/RundeckInvestigationContext.jsx'),
  investigationFlow: read('src/tools/components/RundeckInvestigationFlow.css'),
  sm37Portal: read('src/tools/components/RundeckSm37LivePortal.jsx'),
  sm37Css: read('src/tools/components/RundeckSm37Verification.css'),
  explorer: read('src/tools/components/RundeckWorkloadExplorer.jsx'),
  // Source-level Basis evidence spans the parent, chart, theme and gap modules.
  serverTrend: [
    read('src/tools/components/RundeckServerTrend.jsx'),
    read('src/tools/components/RundeckServerTrendChart.jsx'),
    read('src/tools/components/rundeckServerTrendShared.js'),
    read('src/tools/components/rundeckServerTrendGaps.js'),
  ].join('\n'),
  trendFormatting: read('src/tools/components/rundeckTrendFormatting.js'),
  systemHealth: read('src/tools/components/RundeckSystemHealth.jsx'),
  systemHealthState: read('src/tools/components/rundeckSystemHealth.js'),
  jobHistory: read('src/tools/components/RundeckJobHistory.jsx'),
  jobHistoryData: read('src/tools/components/rundeckJobHistoryData.js'),
  jobHistoryCss: read('src/tools/components/RundeckJobHistory.css'),
  workloadExplorerCss: read('src/tools/components/RundeckWorkloadExplorer.css'),
  evidenceTimelineCss: read('src/tools/components/RundeckEvidenceTimeline.css'),
  workspaceDrawer: read('src/tools/components/RundeckWorkspaceDrawer.jsx'),
  workspaceDrawerCss: read('src/tools/components/RundeckWorkspaceDrawer.css'),
  systemData: read('src/tools/components/RundeckSystemData.jsx'),
  systemDataCss: read('src/tools/components/RundeckSystemData.css'),
  navbar: read('src/components/Navbar.jsx'),
  sphereLogo: read('src/components/SphereLogo.jsx'),
  accessibilityTheme: read('src/app/accessibility-theme-v13411.css'),
  accessibilityThemeFinal: read('src/app/accessibility-theme-v13412.css'),
  st03nTheme: read('src/tools/SphereWorkspaceV133.css'),
  workloadExplorerBackend: read('backend/rundeck_workload_explorer.py'),
  main: read('src/main.jsx'),
  api: read('backend/rundeck_api.py'),
  apiCore: read('backend/rundeck_api_core.py'),
  intelligence: read('backend/rundeck_job_intelligence.py'),
  migration: read('backend/db/migrations/versions/20260916_0004_sap_job_executions.py'),
  importer: read('ops/rundeck/import-sm37.py'),
  smoke: read('ops/rundeck/smoke-job-intelligence-dev.sh'),
  watchdogSmoke: read('ops/rundeck/smoke-watchdog-dev.sh'),
  watchdogReadiness: read('ops/rundeck/prod-readiness-check.sh'),
  watchdogDiagnosis: read('ops/rundeck/diagnose-watchdog-dev.sh'),
  rundeckAuthProbe: read('ops/rundeck/diagnose-rundeck-auth-dev.py'),
  rundeckAuthProbeTests: read('backend/tests/test_rundeck_auth_diagnostic.py'),
  envExample: read('ops/rundeck/rundeck-dev.env.example'),
  watchdog: read('backend/rundeck_watchdog.py'),
  metrics: read('backend/rundeck_metrics.py'),
  promRules: read('ops/observability/sphere-prometheus-rules.yml'),
  promConfig: read('ops/observability/prometheus-sphere-dev.yml'),
}

// Validate the seven-column Live layout with actual observation time and readable names.
const liveColumnAllocation = [...files.currentWorkloadCss.matchAll(/\.rundeckJobsProgramsWorkspace \.rundeckCurrentWorkload td:nth-child\((\d+)\)\{width:(\d+)%!important\}/g)]
  .map(([, column, width]) => ({ column: Number(column), width: Number(width) }))
const liveColumnLayoutValid = liveColumnAllocation.length === 7
  && liveColumnAllocation.every((item, index) => item.column === index + 1 && item.width > 0)
  && liveColumnAllocation.reduce((sum, item) => sum + item.width, 0) === 100
  && liveColumnAllocation[1].width >= 32 && liveColumnAllocation[1].width <= 43

// Extract the base native-select rule, not one of its light-theme overrides.
const themeSelectStyle = files.accessibilityThemeFinal.match(/(?:^|\n)\.sphereThemeControl select\{([^}]*)\}/)?.[1] || ''
const themeWidthPx = Number(themeSelectStyle.match(/\bwidth:(\d+)px/)?.[1] || 0)
const themeMinHeightPx = Number(themeSelectStyle.match(/min-height:(\d+)px/)?.[1] || 0)

const mockupStyle = read('src/tools/components/RundeckMockupParity.css')
const checks = [
  ['Approved cockpit redesign exposes observed data without invented metrics',
    files.source.includes('rundeckDashboardTitle')
    && files.currentWorkload.includes('Search {rows.length} observations')
    && files.currentWorkload.includes('>Last Seen (WIB)</th>')
    && files.currentWorkload.includes('row.collected_at')
    && files.serverTrend.includes('rundeckTrendEditorial')
    && files.operationalEvidence.includes('className="rundeckAnalysisActions"')
    && files.monitoringCore.includes('rundeckCockpitV13491')
    && mockupStyle.includes('rundeckCockpitV13491')
    && mockupStyle.includes('clamp(195px,24dvh,235px)')],

  ['Mockup-scale UI source transforms actual cockpit and investigation structure',
    files.wrapper.includes("import './RundeckMockupParity.css'")
    && !files.wrapper.includes('rundeckProductNavigation') && files.operationalEvidence.includes('rundeckAnalysisActions')
    && files.monitoringCore.includes('rundeckCockpitV13491')
    && files.source.includes('className="rundeckDashboardTitle">{headerTitle}</span>')
    && mockupStyle.includes('.rundeckCockpitV13491 .rundeckTripleTrendGrid .rundeckTrendChart')
    && mockupStyle.includes('height:clamp(195px,24dvh,235px)!important')
    && mockupStyle.includes('.rundeckInfraTrendWorkspace')
    && mockupStyle.includes('order:-1!important')
    && mockupStyle.includes('.rundeckJobAnalysisWorkspace')
    && mockupStyle.includes('flex-direction:column!important')
    && files.unifiedApp.includes('rundeckSelectedAppMetrics')],

  ['Rundeck HTTP 403 diagnostic is GET-only and credential-safe',
    files.rundeckAuthProbe.includes('method="GET"') &&
    files.rundeckAuthProbe.includes('NoRedirect') &&
    files.rundeckAuthProbe.includes('ProxyHandler({})') &&
    files.rundeckAuthProbe.includes('X-Rundeck-Auth-Token') &&
    files.rundeckAuthProbe.includes('Poller executions') &&
    files.rundeckAuthProbe.includes('Watchdog running executions') &&
    files.rundeckAuthProbe.includes('READER_CREDENTIAL=PRESENT (not displayed)') &&
    !files.rundeckAuthProbe.includes('method="POST"') &&
    !files.rundeckAuthProbe.includes('print(token)') &&
    files.rundeckAuthProbeTests.includes('test_only_get_and_same_reader_token_for_every_request') &&
    files.rundeckAuthProbeTests.includes('test_403_is_returned_as_code_without_printing_body')],
  ['Watchdog ERROR remains a blocker with actionable safe diagnostics',
    files.watchdogSmoke.includes('watchdog unhealthy: {status}') &&
    files.watchdogSmoke.includes('last_recorded_exception=') &&
    files.watchdogSmoke.includes('history, not confirmed cause') &&
    files.watchdogReadiness.includes('if ! bash ops/rundeck/smoke-watchdog-dev.sh') &&
    files.watchdogReadiness.includes('bash ops/rundeck/diagnose-watchdog-dev.sh || true') &&
    files.watchdogReadiness.includes('exit 1') &&
    files.watchdogDiagnosis.includes('READ ONLY') &&
    files.watchdogDiagnosis.includes('ALLOWLIST FIELDS') &&
    !files.watchdogDiagnosis.includes('systemctl restart') &&
    !files.watchdogDiagnosis.includes('systemctl start')],
  ['Operator motion is scoped, accessible, and passive',
    files.wrapper.includes("import './RundeckOperatorMotion.css'") &&
    files.wrapper.includes("import './RundeckCockpitPolish.css'") &&
    files.operatorMotion.includes('@keyframes sphereCockpitEnter') &&
    files.operatorMotion.includes('@keyframes sphereDrawerEnter') &&
    files.operatorMotion.includes('.rundeckInfraChartWrap .series.is-selected') &&
    files.operatorMotion.includes('prefers-reduced-motion: reduce') &&
    files.cockpitPolish.includes('prefers-reduced-motion: reduce') &&
    files.cockpitPolish.includes('.rundeckTripleTrendGrid .rundeckTrendChart') &&
    files.cockpitPolish.includes('.rundeckWorkspaceDrawer.is-system-data') &&
    !/animation(?:-iteration-count)?:[^;\n]*\binfinite\b/.test(files.operatorMotion + '\n' + files.cockpitPolish) &&
    files.serverTrend.includes('animationDuration: reduceMotion ? 0 : 300') &&
    files.serverTrend.includes('animationDurationUpdate: reduceMotion ? 0 : 200') &&
    files.serverTrend.includes('window.matchMedia?.') &&
    files.workspaceDrawer.includes('aria-modal={isModal}') &&
    files.workspaceDrawer.includes("event.key !== 'Tab'")],
  ['Data quality separates SAP health from collector trust and retained gaps',
    files.dataQuality.includes('assessRundeckDataQuality') &&
    files.dataQuality.includes('retainedReadyCollectionGaps') &&
    files.dataQuality.includes("state = 'STALE'") &&
    files.dataQuality.includes("state = 'DEGRADED'") &&
    files.dataQuality.includes("state = 'UNKNOWN'") &&
    files.dataQuality.includes("row?.status === 'READY'") &&
    files.dataQuality.includes('cadenceMs * 2.2') &&
    files.source.includes('rundeckDataQualityNotice') &&
    files.source.includes('Historical collection gap') &&
    files.source.includes('Missing historical samples remain unknown.') &&
    files.source.includes('NO COMPLETE READY OBSERVATION') &&
    files.source.includes("'LAST READY'") &&
    files.source.includes("title={'Performance collection '") &&
    files.source.includes('aria-label="Last saved performance collection"') &&
    read('src/tools/components/RundeckPerformanceNavigation.jsx').includes('sphereSidebarFreshness') &&
    read('src/tools/components/RundeckSystemHealth.jsx').includes('sphereSidebarHealthSlot') &&
    !files.source.includes('className="rundeckCycleIdentityV132"') &&
    files.source.includes('reportQuality') &&
    files.source.includes('metaRefreshFailed') &&
    files.sourceCss.includes('.rundeckDataQualityNotice')],
  ['System Health and PDF cannot derive current CRITICAL from old host data',
    files.wrapper.includes('sourceQuality={props.sourceQuality}') &&
    files.wrapper.includes('sourceCollector={props.sourceCollector}') &&
    files.source.includes('sourceQuality={quality}') &&
    files.source.includes('sourceCollector={platform?.collector || null}') &&
    files.systemHealthState.includes('observedHosts = performanceEvidenceStale || collectorUnreliable ? [] : hosts') &&
    files.systemHealth.includes("sourceQuality.state === 'UNKNOWN'") &&
    files.source.includes('systemHealthState(operationalHosts.filter(() => !reportPerformanceStale)') &&
    files.source.includes("availabilityState: reportAvailabilityUnverified ? 'UNKNOWN' : availabilityState") &&
    files.source.includes('serviceCritical: !reportAvailabilityUnverified && availabilityServiceImpact(availabilityResult)') && files.source.includes('availabilityStale: reportAvailabilityUnverified')],
  ['Infrastructure stale source semantics are shared by overview and analysis', files.infraFreshness.includes('INFRA_FRESHNESS_LIMIT_MS = 15 * 60 * 1000') && files.infraFreshness.includes('infrastructureTelemetryFreshness(hostTimestamp, collectionId, rows') && files.infraFreshness.includes("return nowMs - collectedMs > INFRA_FRESHNESS_LIMIT_MS ? 'STALE' : 'FRESH'") && files.liveOverview.includes('infrastructureObservationStatus(fsOverall, snapshotFreshness)') && files.infrastructure.includes('observedStatus(statusFs(row.used_pct))') && files.liveOverview.includes('rundeckLiveDataDelayed') && files.liveOverview.includes('hostRow?.collection_id, telemetryRows, clockNow') && files.infrastructure.includes('hostRow?.collection_id,telemetryRows,clockNow') && files.infrastructure.includes('rundeckInfraHistoricalNote')],
  ['Infrastructure auto refreshes on 60-second tick without claiming stale alerts', files.liveOverview.includes('setRefreshCycle((value) => value + 1)') && files.liveOverview.includes("snapshotFreshness === 'FRESH' && ['ATTENTION', 'CRITICAL'].includes(fsOverall)") && files.liveOverview.includes("snapshotFreshness === 'FRESH' && ['ATTENTION', 'CRITICAL'].includes(storageOverall)") && files.infrastructure.includes("const overall=stale?freshness:[fsState,netState,storageState].includes('UNKNOWN')?'UNKNOWN':worst")],
  ['Monitoring flow and UI tags reflect the declared current APP_VERSION', (() => {
    const version = files.version.match(/APP_VERSION = '([0-9]+\.[0-9]+\.[0-9]+)'/)?.[1]
    const previous = files.version.match(/APP_PREVIOUS_VERSION = '([0-9]+\.[0-9]+\.[0-9]+)'/)?.[1]
    return Boolean(version && previous && version !== previous
      && /LOG_ANALYTICS_ENGINE = 'monitoring-flow-v[0-9]+\.[0-9]+\.[0-9]+'/.test(files.version)
      && files.version.includes("LOG_UI_REVISION = 'monitoring-flow-ui-v" + version + "'"))
  })()],
  ['Obsolete Live Monitoring tab and wording are removed', !files.wrapper.includes('>Live Monitoring</button>') && !files.wrapper.includes('Back to Live Monitoring')],
  ['Standalone History tab is removed; dashboard History opens a collection modal', !files.wrapper.includes('aria-label="Monitoring sections"') && files.wrapper.includes("activeOverlay?.type === 'collection-history'") && !files.wrapper.includes('RundeckWorkloadExplorer')],
  ['Historical workload search is always accessible inside Review; server search still requires two characters', files.jobsPrograms.includes("const tabs = ['live', 'review']") && files.jobsPrograms.includes('hideSearchButton: true') && files.performanceReview.includes('React.useState(embedded)') && files.performanceReview.includes('normalizedSearch.length >= 2') && files.performanceReview.includes('appliedQuery')],
  ['Evidence System Health and System Data use content-aware drawer modes', files.wrapper.includes('size="evidence"') && files.wrapper.includes('title="System Health"') && files.wrapper.includes('size="wide"') && files.wrapper.includes('size="system-data"') && files.accessibilityThemeFinal.includes('.is-evidence,.is-issues,.is-system-data')],
  ['Correlated events expose state chips without causal wording', files.evidenceTimeline.includes('rundeckEvidenceStateChip') && files.evidenceTimeline.includes('event.state') && files.evidenceTimeline.includes('Operational events')],

  ['Compact evidence uses concise operator-readable timing and freshness copy', files.evidenceTimeline.includes('relativeTiming') && files.evidenceTimeline.includes('events · ${timingDetail}') && files.availability.includes('STALE ${availabilityAge}m') && files.sapIssues.includes('SM37 not connected')],
  ['Final live cockpit keeps review names bounded and selected controls separated', files.monitoringCss.includes('SPHERE v1.34.44') && files.monitoringCss.includes('text-overflow:ellipsis!important') && files.currentWorkloadCss.includes('gap:10px!important')],
  ['Performance Analysis keeps one summary contract across Current and historical ranges', files.jobHistory.includes('rundeckJobHistoricalSummary is-unified') && files.jobHistory.includes("range === 'current' ? 'Observations' : 'Checks'") && files.jobHistory.includes("disabled={range==='current'}")],
  ['Trend Details promotes a clicked spike into a Basis investigation snapshot', files.serverTrend.includes('APP Snapshot') && files.serverTrend.includes('Job / Program / Process') && files.serverTrend.includes('Analyze Top Workload') && files.serverTrend.includes('rundeckTrendWorkloadRow') && !files.serverTrend.includes('Point Comparison')],
  ['Trend Details v2 adds threshold context APP comparison and dominant workload without automated root-cause wording', files.serverTrend.includes('Warn ') && files.serverTrend.includes('Critical ') && files.serverTrend.includes('Job / Program / Process') && files.serverTrend.includes('slice(0, 5)') && !files.serverTrend.includes('Root Cause')],
  ['Trend Details desktop uses a flat no-scroll investigation surface with mobile fallback', files.accessibilityThemeFinal.includes('SPHERE v1.34.47 — flat Basis investigation surfaces') && files.accessibilityThemeFinal.includes('overflow:hidden!important') && files.accessibilityThemeFinal.includes('max-height:759px')],
  ['Main live infrastructure and selected evidence use dividers instead of nested cards', files.liveOverviewCss.includes('SPHERE v1.34.47 — main infrastructure scan strip') && files.monitoringCss.includes('SPHERE v1.34.47 — flatter operational cockpit')],
  ['Infrastructure and Performance Analysis use the v1.34.47 flat visual contract', files.infrastructureCss.includes('SPHERE v1.34.47 — flat infrastructure workspace') && files.jobHistoryCss.includes('SPHERE v1.34.47 — flatten Performance Analysis summary')],
  ['PDF follows the current Basis workflow with compact APP trends and recurring high-resource workloads', files.source.includes('SAP APP SERVER') && files.source.includes('AVAILABILITY') && files.source.includes('JOB/PROGRAM SAAT RAM / CPU TINGGI') && files.source.includes('thresholdEpisodes') && files.source.includes('buildThresholdSummary') && files.source.includes('history/timeline?at=')],

  ['Selected workload identity is carried by Current Jobs row highlight and shared Performance Analysis',
    files.currentWorkload.includes("active?'is-selected':'") &&
    files.wrapper.includes('React.cloneElement(props.currentWorkloadContent, { onSelectJob: inspectJob })') &&
    files.wrapper.includes('subtitle="Job / Program Performance Analysis"') &&
    files.wrapper.includes("activeOverlay?.type === 'job'")],
  ['Server Trend distinguishes retained-history start from real collection gaps', files.serverTrend.includes("fontSize: 11.2") && files.serverTrend.includes('gapDurationText(from, to)') && files.serverTrend.includes("'Collection Gap'") && files.serverTrend.includes('Data tersimpan mulai') && files.serverTrend.includes('historyStartedAt')],
  ['PDF one-page report ranks top five workloads across high RAM and CPU events', files.source.includes("pdf.text('CATATAN'") && files.source.includes('JOB/PROGRAM SAAT RAM / CPU TINGGI') && files.source.includes('slice(0, 5)') && files.source.includes("'MUNCUL'") && !files.source.includes("pdf.text('CHECK SUMMARY'")],  ['Trend Details exposes APP CPU Memory IO Wait Critical WP and workload WP evidence without causal verdicts', files.serverTrend.includes('<b>CPU</b>') && files.serverTrend.includes('<b>RAM</b>') && files.serverTrend.includes('<b>I/O Wait</b>') && files.serverTrend.includes('<b>APP Critical WP</b>') && files.serverTrend.includes('does not prove workload causation') && files.serverTrend.includes('workloadWp(consumer)')],
  ['Availability running refresh is informational rather than warning-styled', files.availability.includes("is-running-info") && files.availabilityCss.includes('SPHERE v1.34.49 — running availability refresh is informational')],
  ['Performance Analysis v1.34.49 keeps controls compact without changing range semantics', files.jobHistoryCss.includes('SPHERE v1.34.49 — final compact Performance Analysis control rail') && files.jobHistoryCss.includes('min-height:36px!important')],
  ['Final cockpit signal hierarchy subdues collection gaps while keeping SAP Job Source readable', files.monitoringCss.includes('SPHERE v1.34.49 — final cockpit signal hierarchy') && files.monitoringCss.includes('opacity:.82!important')],
  ['PDF final polish keeps dual-chart breathing room and readable report notes', files.source.includes('chartMaxH = 38') && files.source.includes('drawTrendChart(serverChart1') && files.source.includes('drawTrendChart(serverChart2') && !files.source.includes("pdf.text('CHECK SUMMARY'") && files.source.includes("pdf.text('CATATAN'")],
  ['Performance Analysis v1.34.50 improves typography without changing analysis geometry', files.jobHistoryCss.includes('SPHERE v1.34.50 — typography/readability freeze pass') && files.jobHistory.includes('Timing: {timingLabel}') && files.jobHistory.includes('nearest observations')],
  ['Current single-observation analysis uses a selected-observation summary instead of an empty trend', files.jobHistory.includes('Selected Observation') && files.jobHistory.includes('Single saved observation - no trend line') && files.jobHistoryCss.includes('SPHERE v1.34.51 — single-observation and trace clarity')],
  ['WP trace rows label retained historical errors directly', files.jobHistory.includes("recency === 'AT_SNAPSHOT' ? 'AT SNAPSHOT' : 'HISTORICAL'")],
  ['PDF preserves report source times and threshold-event workload evidence', files.source.includes('reportPerformanceAt') && files.source.includes('reportAvailabilityAt') && files.source.includes('reportDataAlignment') && files.source.includes('peak_collection_id') && files.source.includes('peak_at')],
  ['PDF quick report uses plain Basis wording for recurring workload evidence', files.source.includes('belum otomatis menjadi penyebab utama') && files.source.includes('JOB/PROGRAM SAAT RAM / CPU TINGGI')],
  ['PDF operational state follows the same service/resource semantics as System Health', files.source.includes("import { systemHealthState } from './rundeckSystemHealth.js'") && files.source.includes('availabilityServiceImpact') && files.source.includes('systemHealthState(operationalHosts') && !files.source.includes('overallOperationalState')],
  ['System Health and PDF both promote stale performance or availability data to WARNING', files.systemHealthState.includes('availabilityStale = false') && files.systemHealthState.includes("resourceStates.includes('WARNING') || stale || availabilityStale") && files.systemHealth.includes('availabilityStale') && files.source.includes('reportAvailabilityStale') && files.source.includes('reportPerformanceStale')],
  ['PDF unknown or waiting operational state is neutral instead of green', files.source.includes("status === 'UNKNOWN' || status === 'WAITING'")],
  ['Performance timing copy avoids duplicated timing wording', files.jobHistory.includes("? 'Limited'") && files.jobHistory.includes('nearest observations') && !files.jobHistory.includes('Limited timing')],
  ['DEV QA gate script prints failed checks and verifies a fresh build artifact only after QA pass', read('ops/rundeck/qa-build-dev.sh').includes("grep -n '^FAIL '") && read('ops/rundeck/qa-build-dev.sh').includes('QA FAILED - build skipped.') && read('ops/rundeck/qa-build-dev.sh').includes('ARTIFACT VERIFIED') && read('ops/rundeck/qa-build-dev.sh').includes('rm -rf dist') && read('ops/rundeck/qa-build-dev.sh').includes('grep -Rqs "$SHORT_SHA" dist/assets')],
  ['PDF report typography remains readable while preserving one-page geometry', files.source.includes('chartMaxH = 38') && files.source.includes('JOB/PROGRAM SAAT RAM / CPU TINGGI') && files.source.includes("pdf.setFontSize(9.4)") && files.source.includes("pdf.setFontSize(7)") && files.source.includes('Page 1 / 1')],
  ['Trend Details can hand off to Infrastructure and Correlated Events', files.monitoringCore.includes('onOpenTrendInfrastructure') && files.monitoringCore.includes('onOpenTrendEvidence') && files.wrapper.includes('onOpenTrendInfrastructure') && files.wrapper.includes('onOpenTrendEvidence')],
  ['Trend investigation modal has dedicated snapshot comparison evidence and action geometry', files.accessibilityThemeFinal.includes('SPHERE v1.34.46 — trend spike investigation enrichment') && files.accessibilityThemeFinal.includes('.rundeckTrendInvestigationSnapshot') && files.accessibilityThemeFinal.includes('.rundeckTrendComparison') && files.accessibilityThemeFinal.includes('.rundeckTrendEvidenceStrip') && files.accessibilityThemeFinal.includes('.rundeckTrendInvestigationActions')],
  ['Infrastructure chart readability uses larger axes and annotations without changing drawer geometry', files.infrastructureChart.includes('const pad={left:56,right:34,top:12,bottom:34}') && files.infrastructureCss.includes('font-size:10.5px!important') && files.infrastructureCss.includes('.rundeckInfraChartWrap .issueMarker text')],
  ['Infrastructure Analysis follows history-first flow with snapshot below', files.infrastructureCss.includes('SPHERE v1.34.55 — history-first infrastructure investigation flow') && files.infrastructureCss.includes('grid-template-areas:') && files.infrastructureCss.includes('"history"') && files.infrastructureCss.includes('"snapshot"') && files.infrastructureCss.includes('minmax(0,45fr) minmax(0,20fr) minmax(0,35fr)')],
  ['Correlated Events exposes timing boundary and relation labels without causal verdicts', files.evidenceTimeline.includes('timingSummary') && files.evidenceTimeline.includes('alignmentHint') && files.evidenceTimeline.includes('BEFORE ISSUE') && files.evidenceTimeline.includes('WITHIN WINDOW') && files.evidenceTimeline.includes('AFTER ISSUE') && files.evidenceTimeline.includes('Timestamp sources') && files.evidenceTimelineCss.includes('SPHERE v1.34.55 — investigation timeline hierarchy')],
  ['Top Infrastructure and selected workload headers remove redundant context', files.liveOverview.includes('rundeckEmbeddedInfrastructureTitle') && files.investigationContext.includes("detail: shortHost(job.host || '')")],
  ['PDF report adds recurring workload metrics and a short plain Basis note', files.source.includes("pdf.text('CATATAN'") && files.source.includes('belum otomatis menjadi penyebab utama') && files.source.includes("'JOB / PROGRAM'") && files.source.includes("'CPU PEAK'") && files.source.includes("'PSS PEAK'")],
  ['Job Performance drawer reserves full release-candidate chart space', files.jobHistoryCss.includes('min-height:455px') && files.jobHistoryCss.includes('height:430px')],
  ['Job Performance summary uses a full-width eight-cell episode matrix', files.jobHistory.includes('rundeckJobEpisodeMatrix') && files.jobHistory.includes('Performance Summary') && files.jobHistoryCss.includes('grid-template-columns:repeat(8,minmax(0,1fr))')],
  ['WP trace signals preserve per-PID collector evidence with snapshot recency guard', files.consumersBackend.includes('wp_signals') && files.consumersBackend.includes('error_at_snapshot') && files.consumersBackend.includes('error_recency == "AT_SNAPSHOT"') && files.consumersBackend.includes('latest_trace_error')],
  ['Performance Analysis exposes WP trace signals without claiming SM37 failure', files.jobHistory.includes('Observed SAP WP / Trace Signals') && files.jobHistory.includes('Error at Snapshot') && files.jobHistory.includes('Latest Trace Error') && files.jobHistory.includes('SM37 remains the authority for SAP job execution status') && files.jobHistoryCss.includes('.rundeckWpSignalPanel')],
  ['Live cockpit removes the redundant selected-workload middle card',
    !files.monitoringCore.includes('is-selected-workload') &&
    files.monitoringCore.includes('rundeckJobsProgramsOverview') &&
    files.monitoringCore.includes('<RundeckWorkloadHealth') &&
    files.wrapper.includes("activeOverlay?.type === 'jobs-programs'") &&
    files.wrapper.includes('<RundeckJobsProgramsWorkspace')],
  ['Operational evidence is available from the Performance Analysis drawer', files.wrapper.includes('rundeckJobRelatedAnalysis') && files.wrapper.includes('rundeckJobRelatedLinks')],
  ['Performance Analysis provides four functional related investigation destinations', files.wrapper.includes('rundeckJobRelatedAnalysis') && files.wrapper.includes('rundeckJobRelatedLinks') && files.wrapper.includes("type: 'evidence', job: selectedJob") && files.wrapper.includes("type: 'infrastructure', returnTo: { type: 'job'") && files.wrapper.includes("type: 'issues', returnTo: { type: 'job'") && files.wrapper.includes("type: 'system-data', returnTo: { type: 'job'")],
  ['Current workload parent is no longer clamped by LiveOverview CSS', !files.liveOverviewCss.includes('.rundeckWorkloadBandV1235 .is-current-workload{\\n  max-height:240px')],
  ['Performance drawer has one release-candidate geometry authority', files.workspaceDrawerCss.includes('single performance drawer geometry authority') && files.workspaceDrawerCss.includes('.rundeckWorkspaceDrawer.is-performance{') && files.workspaceDrawerCss.includes('width:min(1160px,76vw)') && files.workspaceDrawerCss.includes('max-height:calc(100vh - 94px)') && !files.workspaceDrawerCss.includes('.rundeckWorkspaceDrawer.is-performance{width:min(790px,52vw)') && !files.workspaceDrawerCss.includes('.rundeckWorkspaceDrawer.is-performance{width:min(860px,56vw)')],


  ['Job Performance timing is a horizontal full-width RCA strip', files.jobHistoryCss.includes('grid-template-columns:auto auto auto minmax(0,1fr)')],
  ['Run History shares evidence drawer without separate nested modal', files.wrapper.includes('size="evidence"') && files.wrapper.includes('rundeckOperatorPairedWorkspace is-events') && files.wrapper.includes('RundeckObservationHistory')],
  ['APP analysis uses explicit workload type badges', files.appServerAnalysis.includes('rundeckAppTypeBadge') && files.appServerAnalysisCss.includes('.rundeckAppTypeBadge.is-job')],
  ['APP analysis labels host-level Critical WP and observation duration without implying workload causation', files.appServerAnalysis.includes('Recorded incident · Critical WP') && files.appServerAnalysis.includes('Duration:')],
  ['APP workload list states observation scope and avoids active or captured claims', files.appServerAnalysis.includes('${displayRows.length} Workloads') && files.appServerAnalysis.includes('Coverage:') && !files.appServerAnalysis.includes(' captured</small>')],
  ['Current workload API prefers all observed JOB and PROGRAM rows with legacy Top Consumers fallback', read('backend/rundeck_job_history.py').includes('rundeck_workload_observations') && read('backend/rundeck_job_history.py').includes('ALL_OBSERVED_ACTIVE_WORKLOADS') && read('backend/rundeck_job_history.py').includes("tc.consumer_type IN ('JOB', 'PROGRAM')")],
  ['APP analysis scopes workload retrieval to the selected host before applying the result limit', files.appServerAnalysis.includes('&host=${encodeURIComponent(app.host)}&limit=100') && files.apiCore.includes('host: str | None = Query(None')],
  ['Observed workload classification keeps RCA-WP identity provenance separate from SM37 authority', read('backend/rundeck_consumers.py').includes('identity_source') && read('backend/rundeck_consumers.py').includes('identity_authority') && files.appServerAnalysis.includes('not SM37 execution status')],

  ['SAP Job Source renders as a visible neutral integrity strip', files.accessibilityThemeFinal.includes('.rundeckLiveJobSource') && files.liveOverview.includes('SM37 NOT CONNECTED')],
  ['SAP Job Monitor legacy detail remains removed until authoritative SM37 feed is ready', !files.wrapper.includes('RundeckJobMonitor') && !files.wrapper.includes('SAP Job Monitor details') && files.wrapper.includes('RundeckSm37LivePortal')],
  ['SAP fleet, APP detail and matching Infrastructure source remain connected',
    files.monitoringCore.includes('rundeckTopBandV13454 is-unified-app-infra') &&
    files.monitoringCore.includes('<RundeckUnifiedAppInfrastructure') &&
    files.monitoringCore.includes('fleetMode') &&
    files.unifiedApp.includes('rundeckAppThreePanels') &&
    files.unifiedApp.includes('rundeckAppMotionPanel') &&
    files.unifiedApp.includes('rundeckAppDetailPanel') &&
    files.unifiedApp.includes('const openSelectedAnalysis = () => openAppAnalysis(selectedHost)') &&
    files.unifiedApp.includes('infraHostVerified: Boolean(infraHost)') &&
    files.unifiedAnalysis.includes('RundeckAppServerAnalysis') &&
    files.unifiedAnalysis.includes('RundeckInfrastructure') &&
    files.unifiedAnalysis.includes('lockedHost') &&
    files.unifiedState.includes('infrastructureTelemetryFreshness')],
  ['Shared APP context drills into Infrastructure Analysis without another host selector',
    files.wrapper.includes('onOpenInfrastructureMetric=') &&
    files.liveOverview.includes("initialHost = ''") &&
    files.liveOverview.includes('rundeckLiveMetricLink') &&
    files.wrapper.includes('infraContext: context') &&
    files.infrastructure.includes('initialContext=null') &&
    files.infrastructure.includes('rundeckInfraHostCards') &&
    files.infrastructure.includes('rundeckInfraOtherHosts') &&
    files.infrastructure.includes('controller.abort()') &&
    files.infrastructure.includes('trendData.scope===trendScope?trendData.items:[]') &&
    files.unifiedState.includes('splitInfrastructureHosts') &&
    files.liveOverview.includes('sourceInfraHost = null') &&
    !files.infrastructure.includes('aria-label="Infrastructure host"')],
  ['Merged Jobs and Programs workspace pages Review without an inner scrollbar',
    files.wrapper.includes("activeOverlay?.type === 'jobs-programs'") &&
    files.wrapper.includes('<RundeckJobsProgramsWorkspace') &&
    files.jobsPrograms.includes("mode === 'live'") &&
    files.jobsPrograms.includes("mode === 'review'") &&
    files.jobsPrograms.includes("const tabs = ['live', 'review']") &&
    files.appThreePanelCss.includes('rundeckJobsProgramsWorkspaceBody.is-live .rundeckCurrentWorkloadTableWrap') &&
    files.appThreePanelCss.includes('overflow: visible !important') &&
    files.appThreePanelCss.includes('rundeckReviewTableWrapV1231') &&
    files.performanceReview.includes('rundeckReviewPager') &&
    files.performanceReview.includes('pageIndex * pageSize')],
  ['Compact Review table keeps Job Reason and Peak CPU visible', files.workspace.includes('.rundeckReviewTableV1231 th:nth-child(3)') && files.workspace.includes('.rundeckReviewTableV1231 th:nth-child(5)') && files.workspace.includes('.rundeckReviewTableV1231 th:nth-child(4){width:18%!important}')],
  ['Middle trend row has three independent metric selectors with shared controls', files.monitoringCore.includes('rundeckTrendBandV13454') && files.serverTrend.includes('rundeckTripleTrendV13457') && files.serverTrend.includes('index: 1, metric: serverMetric1') && files.serverTrend.includes('index: 2, metric: serverMetric2') && files.serverTrend.includes('index: 3, metric: technicalMetric') && files.serverTrend.includes('rundeckConfigurableMetricSelect') && files.serverTrend.includes('panel.setMetric(event.target.value)') && files.serverTrend.includes('Shared trend period') && files.monitoringCss.includes('grid-template-columns:minmax(0,35fr) minmax(0,35fr) minmax(0,30fr)')],
  ['Bottom cockpit uses one merged Jobs and Programs workspace instead of split Current Review panes',
    files.monitoringCore.includes('rundeckJobsProgramsOverview') &&
    files.monitoringCore.includes('<RundeckWorkloadHealth') &&
    !files.monitoringCore.includes('rundeckBottomBandV13456') &&
    files.wrapper.includes('<RundeckJobsProgramsWorkspace') &&
    files.jobsPrograms.includes("selectMode('live')") &&
    files.jobsPrograms.includes('>Current</button>') &&
    files.jobsPrograms.includes('>Review</button>') &&
    files.jobsPrograms.includes("const tabs = ['live', 'review']")],
  ['Six Operational Checks pages replace retired APP shortcuts',
    ['jobs','events','sap-checks','infrastructure','system-data','monthly-review']
      .every(id => files.performanceNavigation.includes("id: '" + id + "'")) &&
    files.wrapper.includes('<RundeckPerformanceNavigation') &&
    files.wrapper.includes("activeView === 'events'") &&
    files.wrapper.includes("activeView === 'sap-checks'") &&
    files.wrapper.includes("activeView === 'infrastructure'") &&
    files.wrapper.includes("activeView === 'monthly-review'") &&
    !files.wrapper.includes('operationalEvidenceContent')],
  ['Analysis drawers share the restrained v1.34.58 visual contract', files.workspaceDrawerCss.includes('one restrained visual contract for all analysis drawers') && files.evidenceTimelineCss.includes('calmer correlated-events timeline') && files.availabilityCss.includes('flatter SAP Availability report') && files.infrastructureCss.includes('reduce infrastructure separators') && files.systemDataCss.includes('lighter System Data drawer')],
  ['Drawer navigation no longer references removed Selected Job or Live Monitoring chrome', !files.wrapper.includes('Back to Selected Job') && !files.wrapper.includes('Back to Live Monitoring') && files.wrapper.includes('Back to SAP Performance') && files.wrapper.includes('Back to Performance Analysis')],
  ['Paired Run History retains the saved observation count, collection and period', files.observationHistory.includes('rundeckObservationHistoryContext') && files.observationHistory.includes('<b>Performance observations</b>') && files.observationHistory.includes('<b>Rundeck collections</b>') && files.observationHistory.includes('<b>Period</b>')],
  ['Selected workload key and APP remain visible in the paired evidence drawer', !files.wrapper.includes('className="rundeckAnalysisContextStrip"') && files.wrapper.includes('selectedContextTime') && files.wrapper.includes("shortHost((activeOverlay.job || selectedJob).host)") && files.wrapper.includes("subtitle={(activeOverlay.job || selectedJob)?.key")],
  ['Typography system keeps cockpit and analysis drawers readable without extra card chrome',
    files.sourceCss.includes('SPHERE v1.34.91 — keep the original header stylesheet consistent')
    && files.sourceCss.includes('font-size:clamp(21px,1.75vw,27px)!important')
    && !files.sourceCss.includes('font-size:17px!important')
    && files.monitoringCss.includes('SPHERE v1.34.59 — cockpit readability')
    && files.workspaceDrawerCss.includes('SPHERE v1.34.59 — consistent analysis drawer typography')],
  ['PDF current cockpit structure uses plain Basis wording for trend and workload evidence', files.source.includes("'RAM'") && files.source.includes("'CPU PEAK'") && files.source.includes("'PSS PEAK'") && files.source.includes("'MUNCUL'") && files.source.includes('serverChart1') && files.source.includes('serverChart2') && files.source.includes('JOB/PROGRAM SAAT RAM / CPU TINGGI')],
  ['Operator status copy uses sourced values and omits narrative interpretation', files.systemHealth.includes('leadingResource') && files.systemHealth.includes('observedPct') && files.evidenceTimeline.includes('alignmentHint') && !files.evidenceTimeline.includes('data?.interpretation') && !files.evidenceTimeline.includes('rundeckEvidenceInterpretation') && files.sapIssues.includes('Reported status:') && files.sapIssues.includes('<b>Active findings</b><strong>{activeFindings}</strong>') && files.sapIssues.includes('<b>No Data</b><strong>{unknownCount}</strong>')],
  ['Evidence timeline avoids claiming an exact Critical WP start', files.evidenceTimeline.includes('Critical Work Process first observed') && !files.evidenceTimeline.includes('Critical Work Process started')],
  ['Server trends share one collection coverage strip instead of duplicate bands', files.serverTrend.includes('rundeckSharedCollectionCoverage') && files.serverTrend.includes('showGap: false') && files.monitoringCss.includes('.rundeckSharedCollectionCoverage')],
  ['Observation History distinguishes workload PSS from host RAM', files.observationHistory.includes('<th>PSS Memory</th>') && files.observationHistory.includes('<b>PSS Memory Range</b>')],
  ['SAP Issues uses drawer-level scrolling instead of nested indicator scrolling', files.liveOverviewCss.includes('single-scroll issue drawer') && files.liveOverviewCss.includes('max-height:none!important') && files.liveOverviewCss.includes('overflow:visible!important')],
  ['Current Jobs labels SAP work process context explicitly', files.currentWorkload.includes('WP Context') && files.currentWorkload.includes('SAP work process type / number context')],
  ['Cockpit section titles use consistent Sphere icons including Infrastructure', files.liveOverview.includes('rundeckEmbeddedInfrastructureTitle') && files.liveOverview.includes('<SphereIcon name="server" /> Infrastructure') && files.monitoringCss.includes('unified cockpit section titles')],
  ['Correlated Events drawer uses roomier timeline rows and three-column timing details', files.evidenceTimelineCss.includes('min-height:46px!important') && files.evidenceTimelineCss.includes('grid-template-columns:repeat(3,minmax(0,1fr))!important') && files.evidenceTimeline.includes('Critical Work Process first observed')],
  ['SAP Availability drawer distinguishes stale data from service failure', files.availability.includes('last reported:') && files.availability.includes('using last reliable data') && files.availability.includes("const displayState = unverified ? 'UNKNOWN' : stale ? 'STALE' : serviceState") && files.availability.includes("displayState === 'CRITICAL' ? 'has-down'")],
  ['Trend helper microcopy is removed from the cockpit', !files.serverTrend.includes('Click a chart point to inspect saved job and program data without expanding the page.')],
  ['Monitoring title is visible with one cockpit identity and live operator actions', files.source.includes('className="rundeckDashboardTitle">{headerTitle}</span>') && !files.source.includes('<h2 aria-label="SAP Performance">') && !files.wrapper.includes('rundeckProductNavigation') && files.operationalEvidence.includes('rundeckAnalysisActions') && files.monitoringCore.includes('rundeckCockpitV13491')],
  ['Review mode has no redundant Search button because Search is a workspace mode', files.jobsPrograms.includes('hideSearchButton: true') && files.performanceReview.includes('!forceSearch && !hideSearchButton')],
  ['Live Jobs table fills the merged workspace and keeps selected-row emphasis restrained',
    files.currentWorkloadCss.includes('SPHERE v1.34.61 — full-width Live table')
    && files.currentWorkloadCss.includes('.rundeckJobsProgramsWorkspace .rundeckCurrentWorkload table{')
    && files.currentWorkloadCss.includes('table-layout:fixed!important')
    && liveColumnLayoutValid
    && files.currentWorkloadCss.includes('text-align:right;font-variant-numeric:tabular-nums;')
    && files.currentWorkloadCss.includes('background:rgba(79,198,200,.045)!important')
    && files.currentWorkloadCss.includes('box-shadow:inset 2px 0 0 var(--sphere-accent,#4fc6c8)!important')],
  ['Compact Correlated Events summary avoids long timing text truncation', files.evidenceTimeline.includes('No overlap · ${formatDurationMinutes(workloadGapMinutes)} apart') && files.evidenceTimeline.includes('${formatDurationMinutes(pair.deltaMinutes)} ${relativeTiming}') && files.evidenceTimeline.includes('events · ${timingDetail}') && files.evidenceTimeline.includes('issueWorkloadTimePair, formatDurationMinutes')],
  ['issues review 35/65 layout is preserved', files.workspace.includes('.rundeckIssuesReviewBand') && files.workspace.includes('grid-template-columns: minmax(0, 35fr) minmax(0, 65fr)')],
  ['APP cross-focus uses unified host selection without auto-scroll or hidden legacy table',
    files.unifiedApp.includes('const focusHost =') &&
    files.unifiedApp.includes('chooseUnifiedApp(') &&
    files.unifiedApp.includes('onSelectApp?.(host.host)') &&
    files.unifiedApp.includes('onClick={openSelectedAnalysis}') &&
    !files.unifiedApp.includes('scrollIntoView(') &&
    !files.unifiedApp.includes('rundeckLegacyAppTable')],
  ['APP card opens one modal with SAP and independent Infrastructure evidence', files.unifiedApp.includes('onInspectApp?.({') &&
    files.core.includes('onInspectApp={props.onInspectApp}') &&
    files.wrapper.includes("activeOverlay?.type === 'app'") &&
    files.wrapper.includes('size="unified-app"') &&
    files.wrapper.includes('RundeckUnifiedAppAnalysis') &&
    files.workspaceDrawer.includes('const isModal = true') &&
    files.workspaceDrawer.includes('aria-modal={isModal}') &&
    files.workspaceDrawer.includes('event.key !== \'Tab\'') &&
    files.workspaceDrawer.includes('document.body.style.overflow = previousOverflow') &&
    read('src/tools/components/RundeckUnifiedModalPolish.css').includes('.is-unified-app,.is-wide') &&
    files.unifiedAnalysis.includes('<strong>SAP</strong>') &&
    files.unifiedAnalysis.includes('<strong>Infrastructure</strong>') &&
    files.unifiedAnalysis.includes('app.infraHostVerified === true') &&
    files.unifiedAnalysis.includes('No verified Infrastructure host mapping') &&
    files.unifiedAnalysis.includes('lockedHost')],
  ['Performance Review pages the full evaluated population, not first 100 rows', files.performanceReview.includes('FULL_EVALUATED_POPULATION') && files.performanceReview.includes('const visibleRows = loadedKey !== requestKey ? [] : forceSearch') && files.performanceReview.includes('rundeckReviewPager') && !files.performanceReview.includes("is-top4")],
  ['Performance Review keeps previous data visible while filters update', files.performanceReview.includes('loading && hasLoaded') && files.performanceReview.includes('Showing previous result until the new review is ready.') && files.performanceReview.includes("' is-updating'")],
    ['Performance Review controls preserve long-range loading state in the scroll-list layout', files.performanceReview.includes('Updating {periodLabel}') && files.performanceReview.includes('Showing previous result until the new review is ready.') && files.workspace.includes('.rundeckReviewControlsV1231')],
  ['Performance Review rows open the shared Performance Analysis drawer',
    files.performanceReview.includes('onClick={() => openQuick(row)}') &&
    files.performanceReview.includes('onOpenQuickAnalysis(row, { period, days:') &&
    files.wrapper.includes('onOpenQuickAnalysis={openEvaluatedWorkload}') &&
    files.wrapper.includes("source: 'performance-review'") &&
    files.wrapper.includes("setActiveOverlay(previous => ({ type: 'job', reviewRow: row, reviewContext") &&
    files.wrapper.includes('size="performance"')],
  ['Review Result drawer keeps related events and closing workflow without a duplicate performance renderer', !files.quickAnalysis.includes('RundeckJobHistory') && files.quickAnalysis.includes('RundeckEvidenceTimeline') && files.quickAnalysis.includes('Analysis Result') && files.quickAnalysis.includes('Open Performance Analysis')],
  ['Quick Analysis supports keyboard close and responsive drawer', files.quickAnalysis.includes("event.key === 'Escape'") && files.quickAnalysisCss.includes('.rundeckQuickAnalysisDrawer') && files.quickAnalysisCss.includes('@media(max-width:1180px)')],
  ['Review Result light theme avoids dark islands and keeps closing actions visible', files.quickAnalysisCss.includes('html[data-theme="light"] .rundeckClosingForm input') && files.quickAnalysisCss.includes('background:#fff!important') && files.quickAnalysisCss.includes('html[data-theme="light"] .rundeckClosingPreview') && files.quickAnalysisCss.includes('position:sticky') && files.quickAnalysisCss.includes('scrollbar-gutter:stable')],
  ['Review Result uses Basis-friendly operator labels', files.quickAnalysis.includes('Performance Review') && files.quickAnalysis.includes('CPU Avg') && files.quickAnalysis.includes('Memory Avg (PSS)') && files.quickAnalysis.includes('APP Critical WP Overlap') && files.quickAnalysis.includes('Baseline')],
  ['Performance review reasons use fixed Basis terminology', read('src/tools/components/rundeckEvaluationExplain.js').includes('Sustained high CPU') && read('src/tools/components/rundeckEvaluationExplain.js').includes('APP Critical WP overlap') && read('src/tools/components/rundeckEvaluationExplain.js').includes('Above historical baseline')],
  ['Correlated events use APP Server and Job Program terms', read('src/tools/components/RundeckEvidenceTimeline.jsx').includes("return 'Job / Program'") && read('src/tools/components/RundeckEvidenceTimeline.jsx').includes("return 'APP Server'") && read('src/tools/components/RundeckEvidenceTimeline.jsx').includes('WITHIN WINDOW')],
  ['Correlated events can anchor timing to the selected observation', files.evidenceTimeline.includes("params.set('at', anchorAt)") && files.api.includes('anchor_at: str | None = Query(None, alias="at"') && files.evidenceBackend.includes('_nearest_item') && files.evidenceBackend.includes('_nearest_snapshot')],
  ['Issue correlation compares nearest retained observations instead of unrelated latest snapshots', files.evidenceBackend.includes('correlation_anchor') && files.evidenceBackend.includes('Issue Start') && files.evidenceBackend.includes('_nearest_item') && files.evidenceBackend.includes('_nearest_snapshot') && files.evidenceBackend.includes('Timing alignment uses retained timestamps')],
  ['Current workloads search across APP-host observations while declaring partial coverage',
    files.currentWorkload.includes('combineCurrentWorkloadResponses(results, collectionId)') &&
    files.currentWorkload.includes('host=${encodeURIComponent(host)}') &&
    files.currentWorkload.includes('const loaded = sortedRows') &&
    files.currentWorkload.includes('workloadMeta.total') &&
    files.currentWorkload.includes('Filter workload APP') &&
    files.currentWorkload.includes('rundeckCurrentWorkloadTableWrap') &&
    files.source.includes('compactLimit={100}') &&
    files.source.includes('sourceHosts={operationalHosts}') &&
    files.cockpitPolish.includes('overflow-y:auto!important')],
  ['Performance summary labels averaged process count and observations precisely', files.jobHistory.includes('Avg Processes') && files.jobHistory.includes('<b>Observations</b>') && files.jobHistory.includes('<b>Checks</b>')],
  ['Closing workflow stores finding recommendation owner and follow-up', files.quickAnalysis.includes('closing_status') && files.quickAnalysis.includes('Analysis Summary') && files.quickAnalysis.includes('Basis Check Notes') && files.quickAnalysis.includes('Validation / Follow-up')],
  ['Closing API supports get save and history', files.api.includes('@app.get("/analysis/closing")') && files.api.includes('@app.post("/analysis/closing")') && files.api.includes('@app.get("/analysis/closings")')],
  ['Closing persistence uses a dedicated migration and safe upsert identity', files.closingMigration.includes('rundeck_analysis_closures') && files.closingMigration.includes('uq_rundeck_analysis_closure_window') && files.closingBackend.includes('ON CONFLICT (consumer_type, consumer_key, host, period_key, window_end)')],
  ['Performance evaluation uses bounded multi-key cache with runtime timing', files.evaluationBackend.includes('EVALUATION_CACHE_TTL_SECONDS') && files.evaluationBackend.includes('EVALUATION_CACHE_MAX_ENTRIES') && files.evaluationBackend.includes('def _cache_get') && files.evaluationBackend.includes('def _cache_put') && files.evaluationBackend.includes('duration_ms') && !files.evaluationBackend.includes('_EVALUATION_CACHE.clear()')],
  ['Performance evaluation prefers full retained workload observations with legacy Top Consumers fallback', files.evaluationBackend.includes('_workload_source_relation') && files.evaluationBackend.includes('rundeck_workload_observations') && files.evaluationBackend.includes('ALL_OBSERVED_ACTIVE_WORKLOADS')],
  ['Performance evaluation labels WP evidence as APP-level temporal overlap rather than workload causation', files.evaluationBackend.includes('APP Critical WP overlap') && files.evaluationBackend.includes('temporal co-observation, not workload-level causation')],
  ['Review Result does not assign status or narrative text without operator input', files.quickAnalysis.includes("closing_status: item?.closing_status || ''") && files.quickAnalysis.includes("finding: item?.finding || ''") && files.quickAnalysis.includes("recommendation: item?.recommendation || ''") && files.quickAnalysis.includes("closing_status: ''") && files.quickAnalysis.includes('Select a result before saving') && !files.quickAnalysis.includes('suggestedFinding') && !files.quickAnalysis.includes('suggestedRecommendation')],
  ['SM37 unconfigured source remains neutral compact context', files.sm37.includes('is-source-unconfigured') && files.uiPolish.includes('.rundeckSm37Verification.is-source-unconfigured') && files.uiPolish.includes('background: transparent !important')],
  ['Operational Events can collapse to natural content height', files.uiPolish.includes('.is-operational-events .rundeckEvidenceTimeline') && files.uiPolish.includes('height: auto !important')],
  ['System Data moved out of inline disclosure into shared analysis drawer', !files.source.includes('rundeckSupportingDataDisclosure') && files.wrapper.includes("activeOverlay?.type === 'system-data'") && files.wrapper.includes('systemDataContent')],
  ['Current Workloads keeps explicit compact column allocation', files.currentWorkloadCss.includes('table-layout: fixed') && files.currentWorkloadCss.includes('nth-child(2)') && files.currentWorkloadCss.includes('width: 45%')],
  ['Current Workloads exposes multi-core CPU semantics and opens shared analysis without duplicate selected card',
    files.currentWorkload.includes('CPU (cores) ↓') &&
    files.currentWorkload.includes('rundeckWorkloadCpuUnit') &&
    files.currentWorkload.includes("active?'is-selected':'") &&
    files.currentWorkload.includes('onSelectJob?.(context)') &&
    files.wrapper.includes('React.cloneElement(props.currentWorkloadContent, { onSelectJob: inspectJob })') &&
    files.wrapper.includes('size="performance"') &&
    !files.monitoringCore.includes('rundeckSelectedCompactIdentity')],
  ['Trend chart point opens a compact modal instead of expanding the live page', files.serverTrend.includes('rundeckTrendPointModalBackdrop') && files.serverTrend.includes('aria-modal="true"') && files.serverTrend.includes('closeTrendDetails') && !files.serverTrend.includes('<details className="rundeckHistoricalSnapshot">')],
  ['Trend modal uses one hierarchy and full-width actionable workload rows', files.serverTrend.includes('rundeckTrendInvestigationSnapshot') && files.serverTrend.includes('rundeckTrendWorkloadPanel') && files.serverTrend.includes('rundeckTrendWorkloadRow') && files.serverTrend.includes('Analyze Top Workload') && !files.serverTrend.includes('rundeckTrendSpikeSummary')],
  ['Trend snapshot launches shared Performance Analysis with exact saved workload details', files.serverTrend.includes("source: 'trend-snapshot'") && files.serverTrend.includes('snapshot: {') && files.serverTrend.includes('details: consumer.details || {}') && files.jobHistory.includes("jobSource === 'trend-snapshot'") && files.jobHistory.includes('const snapshotRow = jobSnapshot') && files.jobHistory.includes('const selectedObservation = snapshotRow')],
  ['Historical trend snapshot exposes selected observation identity and reuses WP trace signal panel', files.jobHistory.includes('Selected Observation') && files.jobHistory.includes('rundeckHistoricalSnapshotContext') && files.jobHistory.includes("const signalObservation = selectedObservation") && files.jobHistory.includes('Observed SAP WP / Trace Signals') && files.jobHistoryCss.includes('.rundeckHistoricalSnapshotContext')],
  ['Trend modal restores graph context with time labels and a selected-point marker', files.serverTrend.includes('<MiniTrendContext') && files.serverTrend.includes('rundeckTrendMiniMarkerLine') && files.serverTrend.includes('Peak observed ') && files.serverTrend.includes('Bucket ')],
  ['Trend modal traps focus locks page scroll and restores focus', files.serverTrend.includes("document.body.style.overflow = 'hidden'") && files.serverTrend.includes("event.key !== 'Tab'") && files.serverTrend.includes('restoreFocusRef.current?.focus')],
  ['Trend point selection ignores distant clicks', files.serverTrend.includes('distance > 900')],
  ['Trend modal explains multicore CPU and uses GB Processes labels', files.serverTrend.includes('<span>Processes</span>') && files.serverTrend.includes('<span>PSS Memory</span>') && files.serverTrend.includes('Grouped CPU is multicore and may exceed 100%') && files.serverTrend.includes(' GB')],
  ['Trend modal distinguishes actual sample time from aggregation bucket time', files.serverTrend.includes('selectedActualAt') && files.serverTrend.includes('selectedBucketAt') && files.serverTrend.includes('Peak observed ') && files.serverTrend.includes('Bucket ')],
  ['Trend mini history anchors marker to clicked bucket while preserving exact selected value', files.serverTrend.includes("const selectedBucketAt = Date.parse(selected?.bucket || '')") && files.serverTrend.includes('rows.find(row => row.at === selectedBucketAt)') && files.serverTrend.includes('const resolvedSelectedValue = selectedValue ?? selectedRow?.value ?? null') && files.serverTrend.includes('selectedValue:resolvedSelectedValue') && files.serverTrend.includes('<MiniTrendContext')],
  ['Peak tooltip labels the bucket and exact retained peak separately', files.serverTrend.includes('Bucket ${formatWib(bucketAt, true)}${intervalLabel}') && files.serverTrend.includes('Peak at ${formatWib(point.data.peakAt, true)} WIB') && files.serverTrend.includes("mode === 'max' && point.data?.peakAt")],
  ['Trend point selection prefers exact ECharts data before nearest-point fallback', files.serverTrend.includes("chart.on('click', exactClick)") && files.serverTrend.includes("chart.getZr().on('click', fallbackClick)") && files.serverTrend.includes('Date.now() - lastExactClickAt < 80')],
  ['Trend Details header distinguishes historical value, exact observation time and bucket',
    files.serverTrend.includes('SPHERE ANALYSIS · HISTORICAL OBSERVATION') &&
    files.serverTrend.includes("selected?.mode === 'max' && selected?.peakAtVerified ? 'Peak observed'") && files.serverTrend.includes("selected?.mode === 'max' ? 'Peak bucket starts' : 'Average bucket starts'") &&
    files.serverTrend.includes("selected?.value == null ? '—'") &&
    files.serverTrend.includes("formatWib(selected.at, true)") &&
    files.serverTrend.includes('formatSavedBucketWindow(activeTrend,selected.bucket)')],
  ['Trend Details history mirrors dashboard context with axes thresholds selected marker and peak summary', files.serverTrend.includes('rundeckTrendMiniAxisLabel') && files.serverTrend.includes('Warn ') && files.serverTrend.includes('Crit ') && files.serverTrend.includes('Selected ') && files.serverTrend.includes('Peak ') && files.serverTrend.includes('Peak observed ') && files.serverTrend.includes('Bucket ')],
  ['All configurable trend panels reuse the Trend Details drilldown', files.serverTrend.includes('renderTrendState(panel.trend, panel.loading, panel.error, selectPoint,') && files.serverTrend.includes('SelectedTime selected={selected}')],
  ['Infrastructure summary metrics open the existing analysis at requested host metric and series', files.liveOverview.includes("openMetric('filesystem'") && files.liveOverview.includes("openMetric('network'") && files.liveOverview.includes("openMetric('storage'") && files.infrastructure.includes('initialContext?.metric') && files.infrastructure.includes('initialContext?.series')],
  ['Trend Details final polish removes nested-card weight while preserving interaction', read('src/tools/components/RundeckWorkloadExplorer.css').includes('SPHERE v1.34.73 — final flat Trend Details hierarchy') && read('src/tools/components/RundeckWorkloadExplorer.css').includes('border-bottom:1px solid rgba(126,147,158,.045)') && read('src/tools/components/RundeckWorkloadExplorer.css').includes('.rundeckTrendWorkloadRow:hover')],
  ['Infrastructure overview final polish removes outer scan-box lines while keeping metric drilldown', files.liveOverviewCss.includes('SPHERE v1.34.73 — final flat Infrastructure overview') && files.liveOverviewCss.includes('border-top:0!important') && files.liveOverviewCss.includes('rundeckLiveMetricLink:hover')],
  ['APP Server Analysis uses a single flat metric strip instead of nested metric cards', files.appServerAnalysisCss.includes('SPHERE v1.34.74 — APP Server Analysis uses one metric strip') && files.appServerAnalysisCss.includes('.rundeckAppServerSummary span') && files.appServerAnalysisCss.includes('border-right:1px solid rgba(126,147,158,.035)')],
  ['Infrastructure Analysis final pass keeps history and snapshot in one flat investigation flow', files.infrastructureCss.includes('SPHERE v1.34.74 — final flat Infrastructure Analysis investigation flow') && files.infrastructureCss.includes('.rundeckInfraFreshness') && files.infrastructureCss.includes('border-bottom:0!important')],
  ['Performance Analysis final pass flattens summary timing evidence and chart workspace', files.jobHistoryCss.includes('SPHERE v1.34.74 — final flat Performance Analysis hierarchy') && files.jobHistoryCss.includes('.rundeckJobEpisodeMatrix') && files.jobHistoryCss.includes('.rundeckJobTimeline') && files.jobHistoryCss.includes('.rundeckWpSignalPanel')],
  ['Performance related analysis launchers render as compact flat links', files.monitoringCss.includes('SPHERE v1.34.74 — Performance drawer related analysis uses compact links') && files.monitoringCss.includes('.rundeckJobRelatedLinks button') && files.wrapper.includes('rundeckJobRelatedAnalysis')],
  ['Shared analysis drawers use one restrained outer visual contract', files.workspaceDrawerCss.includes('SPHERE v1.34.74 — one restrained visual contract for analysis drawers') && files.workspaceDrawerCss.includes('.rundeckDrawerAnalysisMenu>button') && files.workspaceDrawerCss.includes('border-bottom:1px solid rgba(126,147,158,.035)')],
  ['Trend snapshot preserves bucket and selected trend value provenance', files.serverTrend.includes("trendBucket: selected?.bucket || ''") && files.serverTrend.includes('trendValue: selected?.value ?? null')],
  ['Workload evidence exposes NO OVERLAP when an episode ended before the issue window', files.evidenceBackend.includes('"state": "NO OVERLAP"') && files.evidenceBackend.includes('workload_gap_minutes') && files.jobHistory.includes("timingState === 'NO OVERLAP'") && files.evidenceTimeline.includes("state === 'NO OVERLAP'")],
  ['Evidence timing accepts exact selected episode boundaries and suppresses current-incident NO OVERLAP for historical anchors', files.api.includes('episode_start: str | None') && files.api.includes('episode_end: str | None') && files.evidenceBackend.includes('workload_first_seen = _dt(episode_start)') && files.evidenceBackend.includes('workload_last_seen = _dt(episode_end)') && files.evidenceBackend.includes('if not selected_anchor and issue_start')],
  ['Job Performance sends displayed episode boundaries to evidence correlation', files.jobHistory.includes("params.set('episode_start', job.episodeStart)") && files.jobHistory.includes("params.set('episode_end', job.episodeEnd)") && files.jobHistory.includes('const episodeStart = selectedEpisode[0]?.collected_at') && files.jobHistory.includes('const episodeEnd = selectedEpisode.at(-1)?.collected_at')],
  ['History truncation labels are episode-aware instead of global', files.jobHistory.includes('selectedEpisodeFirstAt === oldestLoadedAt') && files.jobHistory.includes("'First Loaded'") && files.jobHistory.includes("'Loaded Span'")],
  ['Review selection opens shared Performance Analysis instead of a duplicate live card', files.performanceReview.includes('onClick={() => openQuick(row)}') && files.wrapper.includes("source: 'performance-review'") && !files.monitoringCore.includes('Review Selection -')],
  ['Historical Performance hides current incident timing from the selected-time drawer', files.jobHistory.includes('historicalContext') && files.jobHistory.includes("'workload-explorer', 'observation-history', 'trend-snapshot'") && files.jobHistory.includes('effectiveIncidentStart')],
  ['Full evaluation cache is keyed to the committed collection anchor, independent of page limit', files.evaluationBackend.includes('anchor_key = f"{anchor_id}@{end.isoformat()}"') && files.evaluationBackend.includes('cache_key = (period_key, type_key, anchor_key)') && files.evaluationBackend.includes('_cache_get(cache_key)') && files.evaluationBackend.includes('_cache_put(cache_key, result)') && files.evaluationBackend.includes('"items": evaluated') && files.evaluationBackend.includes('_evaluation_page(result, limit=limit_key, offset=offset_key') && !files.evaluationBackend.includes('_EVALUATION_CACHE.clear()')],
  ['Job history reports truncation instead of presenting a loaded limit as complete lifetime', files.jobHistoryBackend.includes('observation_count') && files.jobHistoryBackend.includes('loaded_observations') && files.jobHistoryBackend.includes('history_truncated') && files.jobHistory.includes("'First Loaded'") && files.jobHistory.includes("'Loaded Span'")],
  ['WP signal labels distinguish resource classification counters and missing program capture', files.jobHistory.includes('CPU Signal') && files.jobHistory.includes('RABAX / RXMSG counters observed in the retained WP trace sample') && files.jobHistory.includes('SXPG / JobStart counters observed in the retained WP trace sample') && files.jobHistory.includes('Not captured') && files.jobHistory.includes('WP/Trace signal was not retained for this observation')],
  ['APP Critical WP wording is scoped to the workload period rather than the current incident', files.jobHistory.includes('APP Critical WP in period') && files.jobHistory.includes('APP-server evidence during this workload range, not workload execution status') && files.jobHistory.includes('do not establish causation')],
  ['Performance drawer has two bounded desktop evidence columns without clipping chart lanes',
    files.jobHistory.includes('rundeckJobAnalysisWorkspace')
    && files.jobHistory.includes('dense={drawerPresentation')
    && files.jobHistory.includes("'--sphere-job-chart-height': `${chartConfig.height}px`")
    && mockupStyle.includes('grid-template-columns:minmax(0,1.16fr) minmax(0,1fr)!important')
    && mockupStyle.includes('grid-column:1!important')
    && mockupStyle.includes('grid-column:2!important')
    && mockupStyle.includes('height:var(--sphere-job-chart-height,244px)!important')],
  ['Performance drawer keeps six working related-analysis paths in one bottom rail', files.wrapper.includes('rundeckJobRelatedAnalysis') && files.wrapper.includes("returnTo: { type: 'job'") && !files.wrapper.includes('className="rundeckPerformanceDrawerEvidence"')],
  ['Performance operational drilldowns return directly to Performance Analysis', files.wrapper.includes("activeOverlay.returnTo?.type === 'job' ? 'Back to Performance Analysis'")],
  ['Live cockpit lower half is content-driven and compact', files.currentWorkloadCss.includes('max-height:260px!important') && files.monitoringCss.includes('ramping pass: content-driven live cockpit') && files.monitoringCss.includes('min-height:60px!important')],
  ['Performance drawer exposes four working investigation actions without duplicate run-history control', files.wrapper.includes('rundeckJobRelatedAnalysis') && files.wrapper.includes('rundeckJobRelatedLinks') && files.wrapper.includes('Related Events</button>') && files.wrapper.includes('Infrastructure</button>') && files.wrapper.includes('SAP Checks</button>') && files.wrapper.includes('System Data</button>')],

  ['Current Jobs keeps a bounded internal scan area without artificial fixed height', files.currentWorkloadCss.includes('max-height:260px!important') && files.currentWorkloadCss.includes('height:auto!important') && !files.currentWorkloadCss.includes('height:390px!important') && !files.currentWorkloadCss.includes('height:430px!important')],
  ['Current Jobs band is content-driven so Performance Review follows actual selected-workload content', files.workspace.includes('workload band is content-driven') && !files.workspace.includes('min-height:438px!important') && !files.workspace.includes('min-height:478px!important')],

  ['History empty states use stronger intentional visual hierarchy', files.workloadExplorerCss.includes('min-height:235px') && files.workloadExplorerCss.includes('.rundeckExplorerEmptyState strong')],
  ['Correlated Events improves timestamp state and timeline readability', files.evidenceTimelineCss.includes('grid-template-columns:118px 12px') && files.evidenceTimelineCss.includes('background-position:123px 11px')],
  ['Unified APP analysis names SAP and Infrastructure while preserving selected job/program context',
    files.wrapper.includes("shortHost(activeOverlay.app.host) + ' Analysis'") &&
    files.wrapper.includes("currentAppSample(activeOverlay.app, true)") && files.wrapper.includes("formatWib(activeOverlay.app.collected_at, true)") &&
    files.wrapper.includes("performanceCollectedAt={props.latestCollectionAt || ''}") &&
    files.wrapper.includes('size="unified-app"') &&
    files.unifiedAnalysis.includes('aria-label="SAP performance evidence"') &&
    files.unifiedAnalysis.includes('aria-label="Infrastructure evidence"') &&
    files.appServerAnalysis.includes('Jobs &amp; Programs · {hostLabel}') &&
    files.investigationContext.includes('SELECTED JOB / PROGRAM · LIVE')],
  ['Observation History defaults to eight rows with explicit expansion', files.observationHistory.includes('rows.slice(0, 8)') && files.observationHistory.includes('View all ${rows.length}')],
  ['Observation History summary exposes compact CPU memory and Critical WP range', files.observationHistory.includes('historySummary') && files.observationHistory.includes('CPU ${numberText') && files.observationHistory.includes('Critical WP ${Math.min(...criticalValues)}')],
  ['Selected job performance opens directly without nested disclosure', files.jobHistory.includes('rundeckJobPerformanceDisclosure is-direct') && !files.jobHistory.includes('className="rundeckJobPerformanceDisclosure" open')],
  ['Selected job header exposes JOB or PROGRAM badge', files.jobHistory.includes('rundeckJobTypeBadge') && files.jobHistory.includes('displayType')],
  ['Selected job inline panel is removed and Current Jobs launches shared Performance Analysis', !files.core.includes('rundeckSelectedCompact') && files.wrapper.includes('React.cloneElement(props.currentWorkloadContent, { onSelectJob: inspectJob })') && files.wrapper.includes('Job / Program Performance Analysis')],
  ['Run History and Infrastructure retain source-backed page and modal entry points',
    files.wrapper.includes('RundeckObservationHistory') &&
    files.wrapper.includes('onOpenTrendEvidence=') &&
    files.wrapper.includes('onOpenInfrastructureMetric=') &&
    files.wrapper.includes('infraContext: context') &&
    files.wrapper.includes("activeView === 'infrastructure'")],
  ['Generic analysis drawer supports escape close and responsive full width', files.workspaceDrawer.includes("event.key === 'Escape'") && files.workspaceDrawerCss.includes('.rundeckWorkspaceDrawer') && files.workspaceDrawerCss.includes('@media(max-width:1180px)')],
  ['Exactly one overlay state controls Review, paired events and standalone infrastructure', files.wrapper.includes('const [activeOverlay, setActiveOverlay]') && files.wrapper.includes("activeOverlay?.type === 'review'") && files.wrapper.includes("['evidence', 'history'].includes(activeOverlay?.type)") && files.wrapper.includes("activeOverlay?.type === 'infrastructure'")],
  ['Review rows do not mount a second Job Performance renderer', !files.quickAnalysis.includes('RundeckJobHistory') && files.wrapper.includes("source: 'performance-review'")],
  ['Trend detail mini chart exposes first sample bucket and last timestamps without hiding actual selected time', files.serverTrend.includes('firstAt:minAt') && files.serverTrend.includes('lastAt:maxAt') && files.serverTrend.includes('selectedActualAt:') && files.serverTrend.includes('selectedBucketAt:Number.isFinite(selectedBucketAt) ? selectedBucketAt : null')],
  ['Performance chart reserves right edge and adapts issue-marker placement for edge labels', files.jobHistory.includes('right:44') && files.jobHistory.includes('chartAxisSplitNumber') && files.jobHistory.includes('issueMarkerPosition') && files.jobHistory.includes("return (issueTs - Number(startTs)) / span > .72 ? 'insideStartTop' : 'insideEndTop'")],
  ['Historical Performance empty range is an intentional centered state with recovery guidance', files.jobHistory.includes('rundeckJobHistoricalEmpty') && files.jobHistory.includes('Try another range with retained data.') && files.jobHistoryCss.includes('min-height:260px') && files.jobHistoryCss.includes('.rundeckJobHistoricalEmpty strong')],
  ['Performance charts expose explicit operator-friendly lane labels', files.jobHistory.includes("name: 'CPU'") && files.jobHistory.includes("name: 'PSS Memory'") && files.jobHistory.includes("name: 'APP Critical WP'") && files.jobHistory.includes("text:'PSS Memory'")],
  ['Selected workload investigation rows keep aligned evidence and navigation actions', files.monitoringCss.includes('grid-template-rows:auto auto minmax(0,1fr) auto') && files.monitoringCss.includes('grid-template-columns:auto minmax(0,1fr) auto')],
  ['Selected workload evidence and supporting analysis share one aligned three-column authority', files.monitoringCss.includes('--selected-investigation-columns:minmax(0,1.15fr) minmax(0,1fr) minmax(0,.95fr)') && files.monitoringCss.includes('grid-template-columns:var(--selected-investigation-columns)!important') && files.monitoringCss.includes('margin-top:0!important') && files.monitoringCss.includes('border-top:0!important')],
  ['Live Server Trend uses a readable desktop chart height without changing the 35/65 layout', files.monitoringCss.includes('.is-server-trend .rundeckTrendChart') && files.monitoringCss.includes('height:286px!important') && files.workspace.includes('grid-template-columns: minmax(0, 35fr) minmax(0, 65fr)')],
  ['One flat action bar replaces three nested card groups', files.wrapper.includes("import './RundeckFlatWorkspace.css'") && files.operationalEvidence.includes('rundeckAnalysisActions') && !files.operationalEvidence.includes('rundeckAnalysisGroupActions')],
  ['Current workload carries CPU PSS process and APP Critical WP evidence into Performance Analysis', files.currentWorkload.includes('cpuPct: row.cpu_pct') && files.currentWorkload.includes('memoryGb: pssGb(row)') && files.currentWorkload.includes('processes: processCount(row.details || {})') && files.currentWorkload.includes('criticalWp: row.host_wp_critical')],
  ['Current Jobs secondary identity is visually subordinate to the workload name', files.currentWorkloadCss.includes('primary workload identity first') && files.currentWorkloadCss.includes('.rundeckCurrentWorkloadName small') && files.currentWorkloadCss.includes('opacity:.86')],
  ['Correlated Events drawer separates title scope status and timing while increasing event scan spacing', files.evidenceTimelineCss.includes('grid-template-areas:') && files.evidenceTimelineCss.includes('"title status"') && files.evidenceTimelineCss.includes('padding:6px 0!important')],
  ['Review reason chips remain supporting context instead of competing with workload identity', files.monitoringCss.includes('.rundeckReviewReasonChips span') && files.monitoringCss.includes('font-weight:560!important')],
  ['Infrastructure issue strip stays compact but has a stronger left-edge cue', files.liveOverviewCss.includes('infrastructure exception remains compact') && files.liveOverviewCss.includes('min-height:28px!important') && files.liveOverviewCss.includes('border-left-width:3px!important')],
  ['Infrastructure analysis history chart uses a full investigation-height canvas', files.infrastructureCss.includes('infrastructure history uses the drawer canvas') && files.infrastructureCss.includes('height:390px!important') && files.infrastructureCss.includes('height:330px!important')],
  ['Performance chart supports exact observation drilldown without changing raw observation semantics', files.jobHistory.includes('onSelectObservation') && files.jobHistory.includes("setDetailView({ type: 'observation', row })") && files.jobHistory.includes('Observation Details') && files.jobHistory.includes('APP Critical WP')],
  ['Historical performance buckets open bucket-specific aggregate details instead of raw-observation labels', files.jobHistory.includes('onSelectBucket') && files.jobHistory.includes("type: 'bucket'") && files.jobHistory.includes('Historical Bucket Details') && files.jobHistory.includes('APP Critical WP in period')],
  ['WP trace rows expose keyboard-accessible detail drilldown while preserving SM37 authority', files.jobHistory.includes("role=\"button\"") && files.jobHistory.includes("type: 'wp'") && files.jobHistory.includes('SAP WP Signal Details') && files.jobHistory.includes('SM37 remains the authority for SAP job execution status')],
  ['Low-sample workload episodes remain explicitly labelled and use source-computed chart lane height',
    files.jobHistory.includes('Limited samples -')
    && files.jobHistory.includes('episodeItems.length > 1 && episodeItems.length <= 5')
    && files.jobHistory.includes('const compactEpisode = rows.length <= 10')
    && files.jobHistory.includes('const laneScale = dense ? 1 : (compactEpisode ? .76 : 1)')
    && files.jobHistory.includes('const chartHeight = dense ? Math.max(185, top + 20) : Math.max(170, top + 30)')
    && files.jobHistory.includes("style={{ height: `${chartConfig.height}px`")
    && mockupStyle.includes('height:var(--sphere-job-chart-height,244px)!important')],
  ['Performance issue marker label is short and horizontal', files.jobHistory.includes("formatter: `Issue · ${formatWib(incidentStart, false)}`") && files.jobHistory.includes('rotate: 0')],
  ['Infrastructure chart uses readable compact geometry and range-aware WIB axes', files.infrastructureChart.includes('const width=920,height=250') && files.infrastructureChart.includes('const pad={left:56,right:34,top:12,bottom:34}') && files.infrastructureChart.includes('formatAxisTime') && files.infrastructureChart.includes("range==='30d'?7") && files.infrastructure.includes('range={range}')],
  ['Infrastructure analysis fixes Network Storage split and prevents clipped metric columns', files.infrastructureCss.includes('grid-template-columns:minmax(0,40fr) minmax(0,60fr)!important') && files.infrastructureCss.includes('table-layout:fixed') && files.infrastructureCss.includes('nth-child(4)')],
  ['Infrastructure history uses structured current min max change and secondary metric stats', files.infrastructure.includes('rundeckInfraTrendStats') && files.infrastructure.includes("Last sample in range") && files.infrastructure.includes('<b>Peak TX</b>') && files.infrastructure.includes('<b>Peak Drop Delta</b>')],
  ['Performance Analysis preserves missing versus observed APP Critical WP semantics', files.jobHistory.includes('APP Critical WP') && files.currentWorkload.includes('criticalWp: row.host_wp_critical')],
  ['Selected Job evidence keeps primary cards stronger than flat secondary launchers', files.monitoringCss.includes('grid-auto-rows:76px!important') && files.monitoringCss.includes('grid-auto-rows:48px!important')],
  ['Performance charts break retained-history gaps instead of drawing missing time as zero', files.jobHistory.includes("from './rundeckJobHistoryData.js'") && files.jobHistoryData.includes('current - previous > GAP_MS') && files.jobHistoryData.includes('data.push([new Date(previous + 1).toISOString(), null])')],
  ['Global WIB formatting standardizes clock labels to colon-separated HH:mm', read('src/tools/components/sapUiFormat.js').includes("replace(/(\\d{1,2})\\.(\\d{2})/g, '$1:$2')")],
  ['Availability hierarchy makes DOWN points stronger while no-observation bands remain secondary', files.serverTrend.includes("=== 'DOWN' ? 8 : 3.5") && files.serverTrend.includes("opacity: availabilityMode ? .035 : .06")],
  ['WP trace evidence is compacted without removing detail drilldown', files.jobHistoryCss.includes('max-height:170px') && files.jobHistoryCss.includes('padding:4px 6px!important') && files.jobHistory.includes('SAP WP Signal Details')],
  ['Live APP workload and review rows expose hover drilldown affordance without action columns', files.monitoringCss.includes('make drilldown targets discoverable') && files.monitoringCss.includes("content:'›'") && files.monitoringCss.includes('.rundeckReviewTableV1231 tbody tr[role="button"]')],
  ['Performance Review marks genuinely small observation sets without turning the hint into RCA', files.quickAnalysis.includes('limitedSample') && files.quickAnalysis.includes('Limited sample') && files.quickAnalysisCss.includes('.rundeckQuickSampleHint')],
  ['Review drawer keeps evidence compact and closing summary readable at short desktop height', files.quickAnalysisCss.includes('.rundeckQuickAnalysisDrawer .rundeckEvidenceEvent') && files.quickAnalysisCss.includes('max-height:220px') && files.quickAnalysisCss.includes('.rundeckQuickAnalysisDrawer .rundeckClosingPreview p') && files.quickAnalysisCss.includes('line-height:1.38')],
  ['Performance Review delegates its drawer to the central overlay manager', files.performanceReview.includes('onOpenQuickAnalysis') && files.performanceReview.includes('externalQuickKey') && files.performanceReview.includes('!onOpenQuickAnalysis && quickRow')],
  ['Opening a new analysis replaces the previous overlay instead of stacking',
    !files.wrapper.includes('detailDrawer') &&
    files.wrapper.includes('const [activeOverlay, setActiveOverlay] = React.useState(null)') &&
    files.wrapper.includes("setActiveOverlay(previous => ({ type: 'job'") &&
    files.wrapper.includes("setActiveOverlay({ type: 'app', app: context })") &&
    files.wrapper.includes("activeOverlay?.type === 'job'") &&
    files.wrapper.includes("activeOverlay?.type === 'app'")],
  ['APP Server Analysis uses the same single-overlay manager', files.wrapper.includes("setActiveOverlay({ type: 'app', app: context })") && files.wrapper.includes('<RundeckUnifiedAppAnalysis') && files.wrapper.includes("returnTo: { type: 'app', app: activeOverlay.app")],
  ['APP Server drawer resolves latest host metrics and lists current jobs/programs', files.appServerAnalysis.includes('/history/hosts/latest') && files.appServerAnalysis.includes('/history/jobs/current') && files.appServerAnalysis.includes('Jobs &amp; Programs · {hostLabel}') && files.appServerAnalysis.includes('Critical WP')],
  ['APP Server job/program rows transition into Job Performance Analysis', files.appServerAnalysis.includes("source:'app-server-analysis'") && files.wrapper.includes('onSelectJob?.(job)')],
  ['Selected job opens detail-on-demand drawer instead of page scroll', files.wrapper.includes("setActiveOverlay({ type: 'job' })") && !files.wrapper.includes('scrollToSelectedWorkload')],
  ['SM37 source is compact integration status instead of a fourth infrastructure card', files.liveOverview.includes('rundeckLiveJobSource') && files.liveOverview.includes('SM37 NOT CONNECTED') && !files.liveOverview.includes('rundeckLiveJobsCard')],
  ['Current selection carries live CPU memory process and Critical WP metrics', read('src/tools/components/RundeckCurrentWorkload.jsx').includes('cpuPct: row.cpu_pct') && read('src/tools/components/RundeckCurrentWorkload.jsx').includes('criticalWp: row.host_wp_critical')],
  ['Selected job context is enriched from the matching current workload row', read('src/tools/components/RundeckCurrentWorkload.jsx').includes('onSelectedContext(context)') && files.source.includes('onSelectedContext={enrichSelectedJob}') && files.source.includes('return { ...current, ...context, pinned: current.pinned }')],
  ['Current workload CPU warning color requires an explicit review or anomaly signal', read('src/tools/components/RundeckCurrentWorkload.jsx').includes('workloadCpuSignal(row)') && !read('src/tools/components/RundeckCurrentWorkload.jsx').includes("cpu >= 80 ? 'is-attention'")],
  ['Review CPU chip uses compact Basis wording', read('src/tools/components/rundeckEvaluationExplain.js').includes("parts.push('High CPU')") && !read('src/tools/components/rundeckEvaluationExplain.js').includes("parts.push('High CPU usage')")],
  ['Review chips remain readable at nine pixels', files.monitoringCss.includes('.rundeckReviewReasonChips span') && files.monitoringCss.includes('font-size:9px')],
  ['Review reasons render as compact signal chips', files.performanceReview.includes('evaluationReasonParts') && files.performanceReview.includes('rundeckReviewReasonChips') && files.monitoringCss.includes('.rundeckReviewReasonChips')],
  ['SAP Issues use one consistent indicator status treatment', files.sapIssues.includes('rundeckIssueStatus') && files.sapIssues.includes('NORMAL') && files.sapIssues.includes('WARNING') && files.sapIssues.includes('CRITICAL') && !files.sapIssues.includes('<InlineStatus value={severity} />')],
  ['Observation History drawer uses six primary columns without horizontal minimum width', files.observationHistory.includes('<th title="Host-level Critical WP') && files.workspaceDrawerCss.includes('.rundeckObservationHistoryV1234 table') && files.workspaceDrawerCss.includes('min-width:0')],
  ['Job drawer hides duplicate inner selected-job header', files.workspaceDrawerCss.includes('.rundeckJobHistoryHead') && files.workspaceDrawerCss.includes('display:none')],
  ['Job performance drawer requests drawer presentation', files.wrapper.includes('presentation="drawer"') && files.jobHistory.includes("presentation = 'inline'") && files.jobHistory.includes("presentation === 'drawer'")],
  ['Drawer performance chart expands lane heights for analysis', files.jobHistory.includes("expanded ? 126 : 76") && files.jobHistory.includes('expanded={drawerPresentation}')],
  ['Workspace drawer widens and removes inline width caps', files.workspaceDrawerCss.includes('width:min(860px,58vw)') && files.workspaceDrawerCss.includes('.rundeckJobPerformanceWrap') && files.workspaceDrawerCss.includes('max-width:none!important')],
  ['Workspace drawer exposes Back without replacing Close', files.workspaceDrawer.includes('onBack = null') && files.workspaceDrawer.includes('rundeckWorkspaceBack') && files.workspaceDrawer.includes('rundeckWorkspaceClose')],
  ['APP to Job navigation keeps a return target inside the drawer', files.wrapper.includes("returnTo: { type: 'app', app: activeOverlay.app, returnTo: activeOverlay.returnTo || null }") && files.wrapper.includes("activeOverlay.returnTo?.type === 'app'")],
  ['Review Result can return to the same shared Performance Analysis drawer', files.wrapper.includes('returnToJob: true') && files.wrapper.includes("setActiveOverlay({ type: 'job', reviewRow: activeOverlay.row, reviewContext: activeOverlay.reviewContext })")],
  ['Run History drilldown preserves the paired modal return stack', files.wrapper.includes("setActiveOverlay({ type: 'job', returnTo: activeOverlay })") && files.wrapper.includes('RundeckObservationHistory') && files.wrapper.includes("activeOverlay.returnTo?.type === 'history'")],
  ['Drawer Back control has compact header styling', files.workspaceDrawerCss.includes('.rundeckWorkspaceDrawerHeaderActions') && files.workspaceDrawerCss.includes('.rundeckWorkspaceBack')],
  ['Sidebar connects Operational Checks without a duplicate analysis menu',
    !files.wrapper.includes("activeOverlay?.type === 'menu'") &&
    files.wrapper.includes('RundeckPerformanceNavigation') &&
    files.wrapper.includes("activeView === 'events'") &&
    files.wrapper.includes("activeView === 'sap-checks'") &&
    files.wrapper.includes("activeView === 'infrastructure'") &&
    files.wrapper.includes("activeView === 'system-data'")],
  ['Paired Run History remains available from selected investigation and Job context', files.wrapper.includes("type: 'evidence', job, returnTo: { type: 'selected' }") && files.wrapper.includes("type: 'evidence', job: selectedJob") && files.wrapper.includes('aria-label="Rundeck collection history"')],
  ['Infrastructure opens from APP metric, Job context and standalone page',
    files.wrapper.includes('onOpenInfrastructureMetric=') &&
    files.wrapper.includes('infraContext: context') &&
    files.wrapper.includes("type: 'infrastructure', returnTo: { type: 'job'") &&
    files.wrapper.includes("activeView === 'infrastructure'")],
  ['Job Performance preserves APP return stack without menu hop', files.wrapper.includes("returnTo: { type: 'app', app: activeOverlay.app, returnTo: activeOverlay.returnTo || null }") && !files.wrapper.includes("type: 'job', returnTo: { type: 'menu' }")],
  ['Paired operational analysis renders events/runs and availability/issues without a menu', files.wrapper.includes('rundeckOperatorPairedWorkspace is-events') && files.wrapper.includes('rundeckOperatorPairedWorkspace is-sap-checks') && !files.wrapper.includes('rundeckDrawerAnalysisMenu')],
  ['Operational evidence has four direct destinations without duplicate navigation', files.operationalEvidence.includes('className="rundeckAnalysisActions" role="group" aria-label="Investigation shortcuts"') && files.operationalEvidence.includes('className="rundeckAnalysisLaunchers" aria-label="Operational analysis"') && !files.operationalEvidence.includes('rundeckOperationalSummaryCards') && files.operationalEvidence.includes('Related Events') && files.operationalEvidence.includes('SAP Checks') && files.operationalEvidence.includes('Infrastructure') && files.operationalEvidence.includes('System Data') && files.operationalEvidence.includes('onOpenEvidence') && files.operationalEvidence.includes('onOpenIssues') && files.operationalEvidence.includes('onOpenInfrastructure') && files.operationalEvidence.includes('onOpenSystemData')],
  ['Related Events and Run History share the evidence drawer', files.wrapper.includes("['evidence', 'history'].includes(activeOverlay?.type)") && files.wrapper.includes('title="Related Events & Rundeck Collection History"') && files.wrapper.includes('aria-label="Related events timeline"') && files.wrapper.includes('aria-label="Rundeck collection history"')],
  ['SAP Availability remains combined with issues in compact System Health', files.wrapper.includes("['availability', 'issues', 'system-health'].includes(activeOverlay?.type)") && files.wrapper.includes('title="System Health"') && files.wrapper.includes('<RundeckAvailability refreshToken={refreshToken} inlineSummary hideDetailsAction />')],
  ['SAP Issues and verified APP drilldown preserve System Health return', files.wrapper.includes("['availability', 'issues', 'system-health'].includes(activeOverlay?.type)") && files.wrapper.includes('<RundeckSapIssues refreshToken={refreshToken} inlineSummary') && files.wrapper.includes("returnTo: activeOverlay.returnTo") && files.wrapper.includes("activeOverlay?.type === 'app'")],
  ['Infrastructure current snapshot and history are visible side by side', files.infrastructure.includes('rundeckInfraWorkspace') && files.infrastructure.includes('rundeckInfraTrendWorkspace') && files.infrastructureCss.includes('grid-template-columns:minmax(330px,42fr) minmax(420px,58fr)')],
  ['Infrastructure history no longer requires opening a disclosure', !files.infrastructure.includes('ref={trendRef}') && !files.infrastructure.includes('<details ref={trendRef}')],
  ['Infrastructure selected series is forced into the visible chart groups', files.infrastructureChart.includes('map.has(selectedSeries)') && files.infrastructureChart.includes('visible[visible.length-1]')],
  ['Review analysis has one focused Performance Analysis geometry authority', !files.quickAnalysis.includes('presentation="drawer"') && !files.quickAnalysis.includes('RundeckJobHistory') && files.wrapper.includes('size="performance"') && files.workspaceDrawerCss.includes('width:min(1100px,72vw)!important') && files.jobHistoryCss.includes('SPHERE v1.34.61 — Performance Analysis chart-first finishing')],
  ['Infrastructure split view keeps freshness compact and history visible immediately', files.workspaceDrawerCss.includes('.rundeckInfraFreshness') && files.workspaceDrawerCss.includes('margin-bottom:8px') && files.infrastructure.includes('rundeckInfraTrendWorkspace')],
  ['Infrastructure drawer gives Filesystem a full-width row', files.workspaceDrawerCss.includes('.rundeckInfraGrid article:first-child') && files.workspaceDrawerCss.includes('grid-column:1/-1')],
  ['Healthy aligned data and secondary chrome remain visually subdued', files.sourceCss.includes('.rundeckStatus.is-aligned') && files.sourceCss.includes('border-color:transparent!important') && files.accessibilityTheme.includes('restrained navigation chrome')],
  ['SAP Job Check is limited to JOB context and compact while disconnected', files.jobHistory.includes("toUpperCase() === 'JOB' && <details") && files.jobHistory.includes('rundeckSm37Verification is-compact')],
  ['operator copy uses jobs and programs instead of generic workload labels', read('src/tools/components/RundeckCurrentWorkload.jsx').includes('Current Jobs & Programs') && files.performanceReview.includes('Jobs & Programs to Review') && read('src/tools/components/RundeckJobHistory.jsx').includes('Selected Job / Program')],
  ['Run History uses saved performance record wording without treating collections as SM37', read('src/tools/components/RundeckObservationHistory.jsx').includes('Rundeck collection history') && read('src/tools/components/RundeckObservationHistory.jsx').includes('No saved performance records') && read('src/tools/components/RundeckObservationHistory.jsx').includes('Verify job execution in SM37')],
  ['top navigation names the actual performance analysis use case', read('src/tools/index.js').includes("title: 'Performance Analysis'")],
  ['Top navigation active state has no underline bar', files.accessibilityTheme.includes("display:none!important") && files.accessibilityTheme.includes("sphereToolTabs a[data-active=\"true\"]::after")],
  ['Theme selector supports only Dark and Light with persistent preference', files.navbar.includes("localStorage.setItem('sphere.theme', themeMode)") && (files.navbar.split('aria-label="Display theme"')[1]?.split('</select>')[0].match(/<option /g) || []).length === 2 && files.navbar.includes('<option value="light">Light</option>') && !files.navbar.includes('<option value="system">')],
  ['Final theme override removes active nav underline and raises font floor', files.accessibilityThemeFinal.includes('border-bottom:0!important') && files.accessibilityThemeFinal.includes('font-size:11.5px!important') && files.main.includes('accessibility-theme-v13412.css')],
  ['Historical drilldown is consolidated into Review search and shared Performance Analysis',
    !files.wrapper.includes('const openJobFromHistory = React.useCallback') &&
    !files.wrapper.includes("activeOverlay?.type === 'history-job'") &&
    files.performanceReview.includes('totalMatching') &&
    files.performanceReview.includes('appliedQuery') &&
    files.wrapper.includes('onOpenQuickAnalysis={openEvaluatedWorkload}') &&
    files.wrapper.includes("setActiveOverlay(previous => ({ type: 'job', reviewRow: row, reviewContext")],
  ['Job Performance owns Selected 3H 6H 24H 7D 30D ranges', ['current:Selected', '3h:3H', '6h:6H', '24h:24H', '7d:7D', '30d:30D'].every(pair => {
    const [key, label] = pair.split(':')
    return files.jobHistory.includes("['" + key + "','" + label + "']")
  }) && files.jobHistory.includes('HistoricalRangeChart')],
  ['Historical Job Performance supports Avg and Peak aggregation', files.jobHistory.includes("rangeMode==='avg'") && files.jobHistory.includes("rangeMode==='peak'")],
  ['Job Performance separates selected period from retained-range analysis', files.jobHistory.includes('Selected Period') && files.jobHistory.includes('Performance Analysis') && files.jobHistory.includes('Selected = saved workload observations; execution status must be checked in SM37')],
  ['Job Performance uses observation wording instead of claiming authoritative SAP execution state', files.jobHistory.includes('Observation Span') && files.jobHistory.includes('IN LATEST COLLECTION') && files.jobHistory.includes('NOT IN LATEST COLLECTION') && !files.jobHistory.includes("'RUNNING'")],
  ['Selected period exposes timestamped CPU PSS and APP Critical WP peaks with plain Basis labels', files.jobHistory.includes('peakCpuAt') && files.jobHistory.includes('peakPssAt') && files.jobHistory.includes('peakCriticalWpAt') && files.jobHistory.includes('<b>Peak CPU</b>') && files.jobHistory.includes('<b>Peak PSS</b>') && files.jobHistory.includes('<b>Peak APP Critical WP</b>')],
  ['Historical Job Performance anchors Review and History ranges to selected Last Seen while live context stays latest', files.jobHistory.includes("if (anchorAt) params.set('at', anchorAt)") && files.jobHistory.includes('selectedRangeAnchor') && files.jobHistory.includes('selectedLatest?.collected_at') && files.workloadExplorerBackend.includes('anchor_at') && files.workloadExplorerBackend.includes('_parse_anchor(anchor_at)')],
  ['Historical Job Performance exposes APP Critical WP overlap lane and denominator', files.jobHistory.includes("name:'APP Critical WP'") && files.jobHistory.includes('<b>APP Critical WP</b>') && files.jobHistory.includes('critical_wp_checks') && files.jobHistory.includes('Observations / checks')],
  ['Historical tooltip includes CPU PSS processes Critical WP and check counts', files.jobHistory.includes('Processes <b>') && files.jobHistory.includes('APP Critical WP <b>') && files.jobHistory.includes('Observations / checks') && files.jobHistory.includes('max_critical_wp')],
  ['Timing correlation follows backend evidence state and preserves RCA boundary', files.jobHistory.includes('loadEvidenceAlignment') && files.jobHistory.includes("timingState === 'ALIGNED'") && files.jobHistory.includes('nearest observations') && files.jobHistory.includes('Timing: {timingLabel}')],
  ['SAP Availability shows HANA and APP technical checks directly without nested disclosure', files.availability.includes('rundeckAvailabilitySummaryStrip') && files.availability.includes('HANA checks') && files.availability.includes('SAP APP SSH') && !files.availability.includes('<details className="rundeckAvailabilityMore"')],
  ['Drawer widths are content-aware for performance and operational detail', files.workspaceDrawer.includes("size = 'default'") && files.workspaceDrawerCss.includes('.rundeckWorkspaceDrawer.is-wide') && files.workspaceDrawerCss.includes('.rundeckWorkspaceDrawer.is-medium')],
  ['Performance and unified APP modal preserve viewport-capped content-aware geometry', files.wrapper.includes('size="performance"') && files.wrapper.includes('size="unified-app"') && files.workspaceDrawerCss.includes('max-height:calc(100vh - 94px)') && files.cockpitPolish.includes('.rundeckWorkspaceDrawer.is-unified-app') && files.cockpitPolish.includes('max-height:calc(100dvh - 32px)')],
  ['System Health modal shows compact summaries and five APPs with history separately', files.wrapper.includes('title="System Health"') && files.wrapper.includes('size="wide"') && files.wrapper.includes('sphereSystemHealthCompactGrid') && files.wrapper.includes('RundeckInfrastructure healthMatrix') && files.infrastructure.includes('Array.from({length:5}') && !files.wrapper.includes('Infrastructure History') && !files.wrapper.includes('size="menu"') && files.workspaceDrawerCss.includes('.rundeckWorkspaceDrawer.is-wide')],
  ['Floating analysis drawers use four-side radius and restrained shadow', files.workspaceDrawerCss.includes('border-radius:10px') && files.workspaceDrawerCss.includes('box-shadow:-8px 10px 28px')],
  ['Job charts use adaptive WIB labels and explicit operator-friendly performance lane labels', files.jobHistory.includes('chartAxisText') && files.jobHistory.includes("type:'text'") && files.jobHistory.includes("name: 'CPU'") && files.jobHistory.includes("name: 'PSS Memory'") && files.jobHistory.includes("name: 'APP Critical WP'") && files.jobHistory.includes("'WP Count'")],
  ['History charts expose visible start/end time labels', files.jobHistory.includes('showMinLabel:true') && files.jobHistory.includes('showMaxLabel:true') && files.serverTrend.includes('showMinLabel: true') && files.serverTrend.includes("showMaxLabel: !['7d', '30d'].includes(range)") && files.infrastructureChart.includes("const tickCount=range==='30d'?7:range==='7d'?6:range==='24h'?6:5")],
  ['Historical Performance pins every chart lane to backend window bounds so single-point ranges do not auto-expand', files.jobHistory.includes("const windowStart = Date.parse(trend?.window_start || '')") && files.jobHistory.includes("const windowEnd = Date.parse(trend?.window_end || '')") && files.jobHistory.includes("gridIndex:0,min:first,max:last") && files.jobHistory.includes("gridIndex:1,min:first,max:last")],
  ['Operator wording avoids analytics-heavy labels in core performance flow', files.jobHistory.includes('Selected Period') && files.jobHistory.includes('Performance Summary') && files.jobHistory.includes('Observations') && files.jobHistory.includes('Checks') && files.evidenceTimeline.includes('WITHIN WINDOW') && files.evidenceTimeline.includes('Timing') && files.evidenceTimeline.includes('relativeTiming') && files.evidenceTimeline.includes('alignmentHint')],
  ['Selected episode shows Critical WP evidence denominator', files.jobHistory.includes('profile.criticalSamples') && files.jobHistory.includes('profile.totalSamples')],
  ['Light theme defines RDP-safe monitoring tokens', files.accessibilityThemeFinal.includes('--sphere-accent:#14747b') && files.accessibilityThemeFinal.includes('--sphere-positive:#287a55') && files.accessibilityThemeFinal.includes('--sphere-text-secondary:#3f515a')],
  ['ST03N honors the global light theme with shared readable surfaces', files.st03nTheme.includes('html[data-theme="light"] .rca26Shell') && files.st03nTheme.includes('--bg:#f4f7f8') && files.st03nTheme.includes('.rca26Table th')],
  ['Current Jobs and Selected Job use one balanced content-driven desktop layout', files.workspace.includes('grid-template-columns:minmax(0,45fr) minmax(0,55fr)') && files.workspace.includes('height:fit-content!important') && !files.liveOverviewCss.includes('minmax(0,38fr) minmax(0,62fr)')],
  ['Review queue frames ranking as Basis prioritization rather than an automatic verdict', files.performanceReview.includes('Basis review priority') && files.jobsPrograms.includes(">Review</button>") && !files.performanceReview.includes('automatic verdict')],
  ['Final light hierarchy strengthens healthy states and source integrity text', files.accessibilityThemeFinal.includes('.rundeckSm37VerificationHead strong') && files.accessibilityThemeFinal.includes('.rundeckStatus.is-normal') && files.accessibilityThemeFinal.includes('.rundeckReviewWorkloadV1231 button')],
  ['Final APP rows remain readable in light mode with a distinct selected focus state', files.accessibilityThemeFinal.includes('.rundeckServerTable tbody tr:not(.is-cross-panel-focus) td') && files.accessibilityThemeFinal.includes('box-shadow:inset 2px 0 0 rgba(20,125,134,.55)')],
  ['Selected workload gives evidence more height than secondary launchers', files.monitoringCss.includes('grid-auto-rows:70px!important') && files.monitoringCss.includes('height:70px!important') && files.monitoringCss.includes('grid-auto-rows:58px!important')],
  ['Theme selector keeps native behavior with readable size and keyboard focus',
    themeWidthPx >= 90 && themeWidthPx <= 110
    && themeMinHeightPx >= 31
    && themeSelectStyle.includes('cursor:pointer')
    && files.accessibilityThemeFinal.includes('outline:2px solid rgba(79,198,200,.26)')
    && files.accessibilityThemeFinal.includes('html[data-theme="light"] .sphereThemeControl select')
    && files.navbar.includes('<select className="form-select form-select-sm" aria-label="Display theme"')
    && files.navbar.includes('<option value="dark">Dark</option>')
    && files.navbar.includes('<option value="light">Light</option>')
    && !files.navbar.includes('<option value="system">')
    && !files.navbar.includes('window.location.reload()')],
  ['Current Jobs uses compact content-driven scan depth without artificial fixed height', files.currentWorkloadCss.includes('max-height:260px!important') && files.currentWorkloadCss.includes('height:auto!important') && files.currentWorkloadCss.includes('max-height:235px!important') && files.currentWorkloadCss.includes('max-height:290px!important')],
  ['Light mode closes host selector dark island and preserves active range contrast', files.accessibilityThemeFinal.includes('.rundeckLiveOverviewHead') && files.accessibilityThemeFinal.includes('#dff2f2') && files.accessibilityThemeFinal.includes('#0f5960')],
  ['Light mode keeps workload review and operational cards readable', files.accessibilityThemeFinal.includes('.rundeckCurrentWorkloadName button') && files.accessibilityThemeFinal.includes('.rundeckReviewReasonChips span') && files.accessibilityThemeFinal.includes('.rundeckCompactDetailRow>button')],
  ['Light theme swaps SPHERE logo and defines accessible surface tokens', files.sphereLogo.includes("theme === 'light'") && files.accessibilityTheme.includes('html[data-theme="light"]') && files.accessibilityTheme.includes('--sphere-page:#f4f7f8')],
  ['Accessibility theme loads after workspace CSS', files.main.indexOf("SphereWorkspacePerf2026.css") < files.main.indexOf("accessibility-theme-v13411.css")],
  ['Operator typography raises table and navigation font floors', files.accessibilityTheme.includes('font-size:10.6px!important') && files.accessibilityTheme.includes('font-size:12px!important')],
  ['SAP Issues drawer covers performance service and source indicators', files.sapIssues.includes('<b>Active findings</b><strong>{activeFindings}</strong>') && files.sapIssues.includes('<b>No Data</b><strong>{unknownCount}</strong>') && files.sapIssues.includes('CPU') && files.sapIssues.includes('RAM') && files.sapIssues.includes('I/O Wait') && files.sapIssues.includes('APP Critical WP') && files.sapIssues.includes('HANA') && files.sapIssues.includes('Web Dispatcher') && files.sapIssues.includes('SM37 Feed') && files.liveOverviewCss.includes('SAP Issues operational indicator console')],
  ['Healthy SAP Availability uses compact summary mode', files.availability.includes('is-healthy-compact') && files.availabilityCss.includes('.rundeckAvailability.is-healthy-compact .rundeckAvailabilityBody')],
  ['Availability does not show cross-cycle timing gap while refresh is running', files.availability.includes("const bundleAbnormal = ['PARTIAL', 'FAILED'].includes(bundleState)")],
  ['Live investigation context stays compact and neutral', files.investigationContext.includes("'Active issue'") && files.investigationFlow.includes('.rundeckInvestigationContext.is-live') && files.investigationFlow.includes('background: transparent')],
  ['Infrastructure details disclosure keeps left-aligned label and right chevron', files.uiPolish.includes('.rundeckLiveDetail > summary::after') && files.uiPolish.includes('justify-content: flex-start !important') && files.uiPolish.includes('margin-left: auto')],
  ['Infrastructure rows can focus history series', files.infrastructure.includes('openTrend') && files.infrastructure.includes('selectedSeries')],
  ['Infrastructure history supports 30D and timestamped Critical WP marker', files.infrastructure.includes("'30d'") && files.infrastructureChart.includes('Critical WP first observed') && files.infrastructureChart.includes('formatTime(incidentStart)') && files.infrastructureBackend.includes('"30d": 720') && files.infrastructureBackend.includes('24h|7d|30d')],
  ['Infrastructure selected series exposes current min max change and secondary peaks', files.infrastructure.includes('trendCurrent') && files.infrastructure.includes('trendMin') && files.infrastructure.includes('trendMax') && files.infrastructure.includes('Peak TX') && files.infrastructure.includes('Peak Write')],
  ['Infrastructure reports freshness, collection identity and measured operational state separately', files.infrastructure.includes("className={`is-${overall.toLowerCase()}`}") && files.infrastructure.includes('<b>Freshness</b>') && files.infrastructure.includes("hostRow?.collection_id") && files.infrastructure.includes("Collector interval") && !files.infrastructure.includes('<b>State</b> infrastructure')],
  ['Infrastructure history labels range-start change and network drop delta semantics', files.infrastructure.includes('Change from range start') && files.infrastructure.includes('Peak Drop Delta') && files.infrastructure.includes('combined RX + TX dropped-counter delta')],
  ['Infrastructure history exposes retained coverage instead of implying zero before first sample', files.infrastructureBackend.includes('first_observed_at') && files.infrastructureBackend.includes('last_observed_at') && files.infrastructure.includes('Retained history starts') && files.infrastructure.includes('no retained collection')],
  ['Storage utilization over 100 remains visible as source-quality evidence instead of silent clamping', files.infrastructureBackend.includes("'SOURCE_OVER_100'") && files.infrastructure.includes('util &gt;100% - verify') && files.infrastructure.includes("storageSourceOver100?'Reported Max':'Max'")],
  ['Infrastructure distinguishes filesystem used capacity from per-device storage I/O activity', files.infrastructure.includes('<small>Capacity · {observedData.fs.length} mount(s)</small>') && files.infrastructure.includes('fsRows.map(row=>') && files.infrastructure.includes('observedStatus(statusFs(row.used_pct))') && files.infrastructure.includes('<h4>Storage I/O</h4>') && files.infrastructure.includes('Storage I/O Activity - write peaks shown above')],
  ['Correlated Events declares selected-workload or selected-observation context', files.evidenceTimeline.includes("const anchorAt = job?.at || ''") && files.evidenceTimeline.includes("params.set('at', anchorAt)") && files.evidenceTimeline.includes('rundeckEvidenceScope')],
  ['Infrastructure summary never aggregates unrelated series', files.infrastructure.includes("selectedSeries?trend.filter") && files.infrastructure.includes(":[]") && files.infrastructure.includes('Selected: {selectedSeries}') && !files.infrastructure.includes("'All series'")],
  ['Infrastructure auto-selects highest-risk available series', files.infrastructure.includes('grouped.set(key,Math.max') && files.infrastructure.includes('if(top)setSelectedSeries(top)')],
  ['Infrastructure filesystem chart uses shared threshold constants and an exact 0–100% scale', files.infrastructureChart.includes("const max=metricType==='filesystem'?100") && files.infrastructureChart.includes('OPERATOR_THRESHOLDS.filesystem.warning') && files.infrastructureChart.includes('OPERATOR_THRESHOLDS.filesystem.critical') && files.infrastructureChart.includes('metricType===\'filesystem\'?Math.round(tick)')],
  ['Infrastructure open disclosure has no permanent focus outline', files.infrastructureCss.includes('.rundeckInfraTrendDisclosure[open]') && files.infrastructureCss.includes('summary:focus-visible')],
  ['System Data collection history defaults to eight and exposes run detail', files.systemData.includes('history.slice(0,8)') && files.systemData.includes('rundeckSystemDataDetail')],
  ['System Data summarizes SPHERE services and exposes a dedicated tab', files.source.includes('serviceSummary') && files.systemData.includes('SPHERE Services') && files.systemData.includes("tab==='services'")],
  ['System Data distinguishes normal from not configured services', files.source.includes('serviceNotConfiguredCount') && files.source.includes('not configured')],
  ['System Data drawer uses tabbed full-width panels', files.systemDataCss.includes('.rundeckSystemDataTabs') && files.systemDataCss.includes('.rundeckSystemDataTableWrap') && files.systemDataCss.includes('width:100%')],
  ['Aligned workload evidence stays visually subdued', files.evidenceCss.includes('.rundeckEvidenceAlignment.is-aligned') && files.evidenceCss.includes('opacity: .82')],
  ['Stale availability freshness is consolidated without implying service failure', files.availability.includes('last reported: {serviceState}') && files.availability.includes('using last reliable data') && files.availability.includes('const showDataTrust = Boolean(collectionNotice || showCollectionGap)') && !files.availability.includes('Data age {availabilityAge}m')],
  ['SM37 execution schema is authoritative and separate from WP sampling', files.migration.includes('sap_job_executions') && files.intelligence.includes('never promoted to an authoritative')],
  ['SM37 import supports dry run before apply', files.importer.includes('MODE=DRY-RUN') && files.importer.includes('--apply')],
  ['SM37 HTTP import is disabled by default and secret protected', files.api.includes('SPHERE_SM37_IMPORT_ENABLED') && files.api.includes('SPHERE_SM37_IMPORT_TOKEN') && files.api.includes('secrets.compare_digest') && files.api.includes('5000 records')],
  ['SM37 settings are documented without a committed secret', files.envExample.includes('SPHERE_SM37_IMPORT_ENABLED=false') && files.envExample.includes('SPHERE_SM37_IMPORT_TOKEN=')],
  ['SM37 verification supports matched partial and not verified', files.intelligence.includes('MATCHED') && files.intelligence.includes('PARTIAL_MATCH') && files.intelligence.includes('NOT_VERIFIED')],
  ['SAP Job Check stays read-only and uses the verification endpoint', files.sm37.includes('SAP Job Check') && files.sm37.includes('/jobs/verify') && files.sm37.includes('JOB DATA NOT CONNECTED')],
  ['live Selected Workload receives dynamic SM37 verification', files.wrapper.includes('RundeckSm37LivePortal') && files.sm37Portal.includes('createPortal') && files.sm37Portal.includes('/history/job') && files.sm37Css.includes('has-dynamic-verification')],
  ['DEV workload evaluation API supports complete search, offset and health categories',
    files.apiCore.includes('offset: int = Query(0, ge=0, le=100000)') &&
    files.apiCore.includes('health: str = Query("ALL"') &&
    files.performanceReview.includes('q: effectiveSearchOpen && appliedQuery.length >= 2') &&
    files.performanceReview.includes('health:healthGroup') &&
    files.performanceReview.includes('Evaluation category')],
  ['Review queue endpoint exists', files.api.includes('@app.get("/review/queue")')],
  ['Investigation report endpoint exists', files.api.includes('@app.get("/reports/investigation")')],
  ['Platform readiness endpoint exists', files.api.includes('@app.get("/platform/readiness")')],
  ['Historical explorer supports 3H through 30D', ['3h', '6h', '24h', '3d', '7d', '30d'].every((value) => files.explorer.includes(`'${value}'`)) && files.workloadExplorerBackend.includes('"3h"') && files.workloadExplorerBackend.includes('"6h"')],
  ['Baseline requires retained evidence and Basis validation', files.intelligence.includes('Baseline signals compare retained observations and require Basis validation.')],
  ['Correlation wording avoids causation claim', files.intelligence.includes('Temporal alignment narrows investigation; it does not prove causation.')],
  ['Investigation report preserves root-cause boundary', files.intelligence.includes('Root-cause validation remains a Basis investigation step.')],
  ['SM37 evidence styling is subdued', files.sm37Css.includes('background:transparent') && files.sm37Css.includes('border-left-width:1px')],
  ['Selected workload still hides zero-value I/O noise in multi-series profile', files.jobHistory.includes('chartProfile') && files.jobHistoryData.includes('some((value) => Math.abs(value) > 0)')],
  ['Job Intelligence smoke covers readiness source monitor and review queue', files.smoke.includes('/platform/readiness') && files.smoke.includes('/jobs/source') && files.smoke.includes('/jobs/monitor') && files.smoke.includes('/review/queue')],
  ['Server Trend pins selected range and exposes a dedicated collection-gap band', files.serverTrend.includes('CollectionGapBand') && files.serverTrend.includes('COLLECTION GAP') && files.serverTrend.includes('gapDurationText') && files.serverTrend.includes('min: displayWindow?.from ?? (Number.isFinite(rangeStart) ? rangeStart : undefined)') && files.serverTrend.includes('max: displayWindow?.to ?? rangeEnd') && files.serverTrend.includes('aria-pressed={Boolean(displayWindow)}') && files.serverTrend.includes('CollectionGapBand')],
  ['Collection gap detection follows resolved bucket interval', files.serverTrend.includes('resolvedGapIntervalMs') && files.trendFormatting.includes('bucket_interval_seconds') && files.trendFormatting.includes("'30m': 30 * 60 * 1000") && files.trendFormatting.includes("'6h': 6 * 60 * 60 * 1000")],
  ['Availability gaps come from backend observation metadata', files.serverTrend.includes('observation_gaps') && files.serverTrend.includes('No Observation') && files.availabilityBackend.includes('availability_observation_profile') && files.availabilityBackend.includes('OBSERVED_AVAILABILITY')],
  ['Availability missing observations are never inferred as DOWN', files.availabilityBackend.includes('Missing observations are UNKNOWN/NO OBSERVATION and are never inferred as DOWN.')],
  ['Availability cadence uses retained execution timing with drift tolerance', files.availabilityBackend.includes('from statistics import median') && files.availabilityBackend.includes('SPHERE_AVAILABILITY_GAP_FACTOR') && files.availabilityBackend.includes('cadence_snapshots')],
  ['Availability exposes coverage start and observed uptime', files.serverTrend.includes('AvailabilityCoverageBand') && files.serverTrend.includes('AvailabilityObservationSummary') && files.availabilityBackend.includes('coverage_limited') && files.availabilityBackend.includes('"uptime": uptime')],
  ['Long range trend axes use WIB date labels',
    files.serverTrend.includes('formatTrendAxis') &&
    files.trendFormatting.includes("['7d', '30d', 'last_month', '90d', '180d', '365d'].includes(range)") &&
    files.trendFormatting.includes("range === '24h'") &&
    files.trendFormatting.includes("timeZone: 'Asia/Jakarta'") &&
    files.serverTrend.includes("showMinLabel: true") &&
    files.serverTrend.includes("showMaxLabel: !['7d', '30d'].includes(range)")],
  ['HANA and technical availability preserve category-specific labels', files.availabilityBackend.includes('HANA System DB Availability') && files.availabilityBackend.includes('HANA Replication Availability') && files.availabilityBackend.includes('Web Dispatcher Availability')],
  ['watchdog uses exact job identity and confirmation guard', files.watchdog.includes('job_matches') && files.watchdog.includes('required_confirmations') && files.watchdog.includes('SPHERE_WATCHDOG_AUTO_ABORT')],
  ['Prometheus exposes collector reliability metrics', files.metrics.includes('sphere_collection_age_seconds') && files.metrics.includes('sphere_rundeck_execution_stuck') && files.metrics.includes('sphere_watchdog_auto_abort_total')],
  ['System Health exposes source-backed collector watchdog and auto-healing context',
    files.source.includes('json(`${API}/platform/health`)') &&
    files.source.includes('sourceCollector={platform?.collector || null}') &&
    files.wrapper.includes('sourceCollector={props.sourceCollector}') &&
    files.systemHealth.includes('sourceCollector = null') &&
    files.systemHealth.includes('collectorTitle(collector)') &&
    files.systemHealth.includes('watchdog_status') &&
    files.systemHealth.includes('auto_healing_enabled') &&
    files.systemHealth.includes('last_successful_collection') &&
    !files.systemHealth.includes('fetch(')],
  ['System Health exposes concrete Critical WP signal instead of generic workload status', files.systemHealth.includes('Critical WP ${top.wp}') && !files.systemHealth.includes('Jobs / Programs CRITICAL') && !files.systemHealth.includes('Jobs / Programs ATTENTION')],
  ['System Health explains old or missing Availability without inferring SAP DOWN',
    files.systemHealth.includes('availabilityFreshnessSignal(availabilityAge)') &&
    files.systemHealthState.includes("text: 'Availability observation missing'") &&
    files.systemHealthState.includes('Availability data ${minutes}m old') &&
    files.systemHealthState.includes('outside the freshness window') &&
    files.systemHealthState.includes('This does not mean SAP DOWN.') &&
    files.systemHealthState.includes("observedAvailability = availabilityEvidenceStale ? 'UNKNOWN'") &&
    files.systemHealthState.includes('observedImpact = !availabilityEvidenceStale &&')],
  ['Monitoring source alignment and freshness remain verified after moving into sidebar', files.source.includes('sourceFreshness={{ status: initialSourceCheck') && files.source.includes('performanceAgeMinutes, availabilityAgeMinutes') && read('src/tools/components/RundeckPerformanceNavigation.jsx').includes('sphereSidebarFreshness') && read('src/tools/components/RundeckSystemHealth.jsx').includes('deriveSystemHealthEvidence')],
  ['Unified APP overview retains observed host CPU/RAM, Critical WP and full infrastructure drilldown without redundant counters',
    files.unifiedApp.includes('SAP APP Landscape') &&
    files.unifiedApp.includes('const hostCpu = verified ? host.cpu_pct : null') &&
    files.unifiedApp.includes('const hostRam = verified ? host.ram_pct : null') &&
    files.unifiedApp.includes('Critical WP') &&
    !files.unifiedApp.includes('WP Issues <strong>') &&
    files.unifiedApp.includes('<small>Host CPU</small>') &&
    files.unifiedApp.includes('<small>Host RAM</small>') &&
    files.unifiedApp.includes('<small>Highest FS</small>') &&
    !files.unifiedApp.includes('<th>Signal</th>') &&
    files.monitoringCore.includes('<RundeckUnifiedAppInfrastructure')],
  ['APP cards explain filesystem usage with host-matched mount and retained capacity details',
    files.unifiedApp.includes('<small>Highest FS</small>') &&
    files.unifiedApp.includes('const mountPoint = String(selectedInfra?.topFs?.mount_point') &&
    files.unifiedApp.includes('filesystemMountSource(selectedInfra.topFs)') &&
    files.unifiedApp.includes('const mountNote = mountPoint') &&
    files.unifiedApp.includes("'Device ' + (String(selectedInfra?.topFs?.device") &&
    files.unifiedState.includes('export function filesystemMountSource(') &&
    files.unifiedApp.includes('filesystemCapacitySummary(selectedInfra?.topFs)') &&
    files.unifiedApp.includes('formatWib(selectedInfra.topFs.collected_at, true)') &&
    files.unifiedApp.includes('SAP and Infrastructure statuses are independent') &&
    files.unifiedState.includes('export function filesystemCapacitySummary(') &&
    files.unifiedState.includes('filesystemSamplesForHost(infra, filesystems)') &&
    mockupStyle.includes('.rundeckUnifiedAppCardMount:only-child')],
  ['Infrastructure filesystem NORMAL state is explicit for fresh data and stale data is not live',
    files.infrastructure.includes("is-${observedStatus(statusFs(row.used_pct)).toLowerCase()}") &&
    files.infrastructure.includes('{observedStatus(statusFs(row.used_pct))}</b>') &&
    files.infrastructure.includes("const observedStatus=(state)=>infrastructureObservationStatus(state,freshness)") &&
    files.infraFreshness.includes("return freshness === 'FRESH' ? rawStatus : freshness") &&
    !files.infrastructure.includes("statusFs(row.used_pct)==='NORMAL'?<span className=\"is-normal-muted\">—</span>")],
  ['Run identity separates committed Collection, running Collection, and Availability cycles', files.source.includes("quality.performanceValid ? 'READY' : 'LAST READY'") && files.source.includes('collectionAction={runState.enabled') && files.source.includes('onClick={collectNow}') && files.availability.includes('Availability Run #')],
  ['Long-range trend reduces point clutter while preserving hover emphasis', files.serverTrend.includes("compactPoints = ['30m', '1h', '3h', '6h'].includes(range) || (range === 'custom' && trend?.bucket === 'raw')") && files.serverTrend.includes("showSymbol: availabilityMode || compactPoints") && files.serverTrend.includes("emphasis: { focus: 'series'")],
  ['watchdog audit route is read-only and available', files.apiCore.includes('@app.get("/watchdog/events")') && files.apiCore.includes('read_watchdog_events')],
  ['Prometheus scrape and alert rules are versioned', files.promConfig.includes('/dev/api/metrics') && files.promRules.includes('SphereCollectorExecutionStuck') && files.promRules.includes('SphereWatchdogAutoRecovery')],
]

// Guard the QA contract itself: a stray comma creates a sparse array item,
// which previously threw an unhelpful TypeError while printing results.
for (let index = 0; index < checks.length; index += 1) {
  if (!Object.hasOwn(checks, index) || !Array.isArray(checks[index]) || checks[index].length !== 2 ||
      typeof checks[index][0] !== 'string' || typeof checks[index][1] !== 'boolean') {
    console.error(`INVALID QA CONTRACT: checks[${index}] must be [name, boolean].`)
    process.exit(1)
  }
}

const failed = checks.filter(([, ok]) => !ok)
for (const [name, ok] of checks) console.log(`${ok ? 'PASS' : 'FAIL'} ${name}`)
if (failed.length) {
  console.error(`\n${failed.length} Basis investigation contract check(s) failed.`)
  process.exit(1)
}
console.log('\nSPHERE v1.34.91 monitoring flow, data trust, gap evidence and motion checks passed.')
