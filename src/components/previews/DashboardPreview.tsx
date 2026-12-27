import { ArrowUpRight, TrendingUp } from 'lucide-react';
import type { TypographyState } from '../../types/typography';

interface DashboardPreviewProps {
  typography: TypographyState;
}

const KPI_CARDS = [
  {
    label: 'Monthly Recurring Revenue',
    value: '$1,284,920',
    delta: '+18.4%',
    note: 'vs. $1,085,200 last quarter',
  },
  {
    label: 'Active Enterprise Seats',
    value: '14,892',
    delta: '+6.2%',
    note: '98.4% weekly retention',
  },
  {
    label: 'Median API Latency',
    value: '42.8 ms',
    delta: '-11.5%',
    note: 'P99 under 118.0 ms globally',
  },
];

const TRANSACTIONS = [
  {
    id: 'INV-8841',
    account: 'Linear Design Systems',
    plan: 'Enterprise',
    amount: '$4,800.00',
    latency: '38.2 ms',
    status: 'Settled',
  },
  {
    id: 'INV-8840',
    account: 'Monolith Architecture',
    plan: 'Pro Studio',
    amount: '$1,290.00',
    latency: '41.5 ms',
    status: 'Settled',
  },
  {
    id: 'INV-8839',
    account: 'Nordic Digital Press',
    plan: 'Enterprise',
    amount: '$6,400.00',
    latency: '44.9 ms',
    status: 'Pending',
  },
  {
    id: 'INV-8838',
    account: 'Koto Brand Foundry',
    plan: 'Pro Studio',
    amount: '$960.00',
    latency: '36.1 ms',
    status: 'Settled',
  },
];

export function DashboardPreview({ typography }: DashboardPreviewProps) {
  return (
    <section
      className="ts-preview-inner ts-dash-wrap"
      aria-label="Product dashboard typography specimen"
    >
      <div className="ts-dash-header">
        <div>
          <div className="spec-eyebrow" style={{ marginBottom: 4 }}>
            Product UI &amp; Tabular Figures
          </div>
          <h1 className="spec-heading ts-dash-title">Revenue &amp; Telemetry</h1>
        </div>
        <div className="ts-dash-pill">
          <TrendingUp size={13} strokeWidth={1.8} />
          <span>
            {typography.heading.family} + {typography.body.family}
          </span>
        </div>
      </div>

      <div className="ts-dash-kpis">
        {KPI_CARDS.map((kpi) => (
          <div key={kpi.label} className="ts-dash-kpi-card">
            <div className="spec-body ts-dash-kpi-label">{kpi.label}</div>
            <div className="ts-dash-kpi-row">
              <div className="spec-heading ts-dash-kpi-value">{kpi.value}</div>
              <span className="ts-dash-delta">{kpi.delta}</span>
            </div>
            <div className="spec-body ts-dash-kpi-note">{kpi.note}</div>
          </div>
        ))}
      </div>

      <div className="ts-dash-table-card">
        <div className="ts-dash-table-head">
          <h2 className="spec-heading ts-dash-table-title">Recent Billing Activity</h2>
          <span className="ts-dash-table-hint">
            Tip: Toggle OpenType <strong>tnum</strong> in sidebar to compare aligned figures
          </span>
        </div>

        <div className="ts-dash-table-scroll">
          <table className="ts-dash-table">
            <thead>
              <tr>
                <th>Invoice</th>
                <th>Workspace</th>
                <th>Tier</th>
                <th className="is-num">Latency</th>
                <th className="is-num">Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody className="spec-body">
              {TRANSACTIONS.map((tx) => (
                <tr key={tx.id}>
                  <td className="ts-dash-mono">{tx.id}</td>
                  <td className="ts-dash-account">
                    <span>{tx.account}</span>
                    <ArrowUpRight size={12} strokeWidth={1.8} />
                  </td>
                  <td>{tx.plan}</td>
                  <td className="is-num">{tx.latency}</td>
                  <td className="is-num ts-dash-amount">{tx.amount}</td>
                  <td>
                    <span
                      className={`ts-dash-status${
                        tx.status === 'Pending' ? ' is-pending' : ''
                      }`}
                    >
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
