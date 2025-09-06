
import Link from 'next/link';
import JobDetailContent from './JobDetailContent';

export async function generateStaticParams() {
  return [
    { id: '1' },
    { id: '2' },
    { id: '3' },
  ];
}

export default function JobDetailPage({ params }: { params: { id: string } }) {
  return <JobDetailContent params={params} />;
}
