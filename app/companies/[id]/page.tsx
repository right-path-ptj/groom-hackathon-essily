
import Link from 'next/link';
import CompanyDetailContent from './CompanyDetailContent';

export async function generateStaticParams() {
  return [
    { id: '1' },
    { id: '2' },
    { id: '3' },
  ];
}

export default function CompanyDetailPage({ params }: { params: { id: string } }) {
  return <CompanyDetailContent params={params} />;
}
