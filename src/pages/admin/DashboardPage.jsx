import './AdminPages.css'

export default function DashboardPage() {
  return (
    <div className="admin-page">
      <div className="admin-page__header">
        <div>
          <h1>KPI Dashboard</h1>
          <p>Live marketing performance — creatives, leads, and revenue in one view.</p>
        </div>
        <a
          href="/kpi-dashboard.html"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--olive"
        >
          Open in full screen ↗
        </a>
      </div>

      {/* Embedded dashboard iframe */}
      <div className="admin-page__iframe-wrap">
        <iframe
          src="/kpi-dashboard.html"
          title="KPI Dashboard"
          className="admin-page__iframe"
          allowFullScreen
        />
      </div>
    </div>
  )
}
