import type { ServiceTableProps } from '@/types/dashboard'
import { format } from '@/utils/format'

export function ServiceTable({ services, onSelect }: ServiceTableProps) {
  const sorted = [...services].sort((a, b) => (b.errorRatePct ?? -1) - (a.errorRatePct ?? -1))
  const partial = services.some(row => row.costRows < row.records)
  return <section className="panel">
    <div className="row"><h2>Service breakdown</h2><small>Highest error rate first</small></div>
    <div className="scroll"><table>
      <thead><tr>{['Service', 'Requests', 'Errors', 'Error rate', 'Avg daily P95', 'Cost (USD)'].map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead>
      <tbody>{sorted.map(row =>
        <tr key={row.service}>
          <th scope="row"><button onClick={() => onSelect(row.service)}>{row.service}</button></th>
          <td>{format('requests', row.requests)}</td><td>{format('requests', row.errors)}</td>
          <td>{format('errorRatePct', row.errorRatePct)}</td>
          <td>{row.avgDailyP95Ms === null ? '—' : Math.round(row.avgDailyP95Ms) + ' ms'}</td>
          <td>{format('costUsd', row.costUsd)}{row.costRows < row.records && ' *'}</td>
        </tr>)}</tbody>
    </table></div>
    {partial && <small>* Cost unavailable for some records.</small>}
  </section>
}
