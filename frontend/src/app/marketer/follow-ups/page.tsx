'use client';

import { FollowUpsList } from '@/components/shared/FollowUpsList';
import { useMarketerAuth } from '@/context/MarketerAuthContext';

export default function MarketerFollowUpsPage() {
  const { marketer } = useMarketerAuth();
  return <FollowUpsList marketerId={marketer?._id} />;
}
