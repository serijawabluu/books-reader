import ReaderLoader from '@/components/ReaderLoader';

export default async function ReadPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ReaderLoader id={id} />;
}
