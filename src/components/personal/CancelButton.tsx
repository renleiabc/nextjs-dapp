'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Button, Flex } from 'antd';
import { useTranslations } from 'next-intl';

import { useAppSelector } from '@/store/hooks';
import { useTheme } from '@/theme/ThemeContext';

export default function CancelComponent({ id }: { id: string }): React.ReactNode {
  const router = useRouter();
  const searchParams = useSearchParams();
  const from = searchParams.get('fromShare');
  const currentUserInfo = useAppSelector((state) => state.common);
  const sysUser = currentUserInfo?.userInfo?.sysUser;
  const { themeMode } = useTheme();
  const trans = useTranslations('personal');
  console.log('from', from);
  if (from) {
    return null;
  }
  const handleBack = () => {
    router.back();
  };

  return sysUser?.userId !== Number(id) ? (
    <Flex className="relative">
      <Button
        className={`absolute top-0 left-0 mb-2 border-none! pt-5 ${themeMode === 'dark' ? 'hover:bg-[#1E1E1E]! focus:bg-[#1E1E1E]!' : 'hover:bg-[#f2f2f2]! focus:bg-[#f2f2f2]!'} `}
        type="default"
        onClick={handleBack}
      >
        {trans('back')}
      </Button>
    </Flex>
  ) : null;
}
