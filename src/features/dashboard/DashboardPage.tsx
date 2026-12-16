import { useQuery } from '@tanstack/react-query'
import { getDashboardSummary } from '@/api/dashboard'
import { PageHeader } from '@/components/ui/PageHeader'
import { QueryContent } from '@/components/ui/QueryContent'
import { DetailsSkeleton } from '@/components/ui/Skeleton'
import { DashboardContent } from './components/DashboardContent'

export function DashboardPage() {
  const summary = useQuery({ queryKey: ['dashboard'], queryFn: getDashboardSummary })

  return (
    <>
      <PageHeader title="Pulpit" />
      <QueryContent query={summary} loading={<DetailsSkeleton />}>
        {(data) => <DashboardContent summary={data} />}
      </QueryContent>
    </>
  )
}
