import { useMemo } from 'react';

interface ShortAddressProps {
  address?: string; // 允许 address 为空
  length?: number; // 保留多少位，默认6
}

export default function ShortAddress({ address = '', length = 6 }: ShortAddressProps) {
  const shortAddress = useMemo(() => {
    if (!address) return '';
    const start = address.slice(0, length); // 保留 0x 开头+前 length 位
    const end = address.slice(-length);
    return `${start}...${end}`;
  }, [address, length]);

  return <span>{shortAddress}</span>;
}
