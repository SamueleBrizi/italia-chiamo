import { BillingScreen } from './billing/BillingScreen';
import { BusinessDashboard } from './dashboard/BusinessDashboard';
import { NewPollScreen } from './newpoll/NewPollScreen';
import { BusinessReportScreen } from './report/BusinessReportScreen';

/**
 * Smistamento dell'area aziendale in base al parametro della rotta:
 * #azienda · #azienda-nuovo · #azienda-abbonamento · #azienda-report-<id>
 */
export function BusinessArea({ param }: { param?: string }) {
  if (param === 'nuovo') return <NewPollScreen />;
  if (param === 'abbonamento') return <BillingScreen />;
  if (param?.startsWith('report-')) return <BusinessReportScreen pollId={param.slice('report-'.length)} />;
  return <BusinessDashboard />;
}
