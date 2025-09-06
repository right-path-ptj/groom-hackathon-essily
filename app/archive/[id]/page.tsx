
import Link from 'next/link';
import ArchiveDetailContent from './ArchiveDetailContent';

export async function generateStaticParams() {
  return [
    { id: '1' },
    { id: '2' },
    { id: '3' },
  ];
}

export default function ArchiveDetailPage({ params }: { params: { id: string } }) {
  return <ArchiveDetailContent params={params} />;
}
