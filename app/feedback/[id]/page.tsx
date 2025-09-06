
import Link from 'next/link';
import FeedbackDetailContent from './FeedbackDetailContent';

export async function generateStaticParams() {
  return [
    { id: '1' },
    { id: '2' },
    { id: '3' },
  ];
}

export default function FeedbackDetailPage({ params }: { params: { id: string } }) {
  return <FeedbackDetailContent params={params} />;
}
