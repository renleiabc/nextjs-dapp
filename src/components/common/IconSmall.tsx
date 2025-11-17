'use client';

import IconFont from '@/plugins/IconFont';

const IconSmall = ({ type, size = 20, className = '' }: { type: string; size: number; className?: string }) => {
  return <IconFont type={type} style={{ fontSize: size }} className={className} />;
};
export default IconSmall;
