import LiveDetail from '@/components/live/LiveDetail';

export default async function LiveId({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  console.log('🚀 ~ page ~ LiveId ~ id:', id);
  return <LiveDetail id={id} />;
}
