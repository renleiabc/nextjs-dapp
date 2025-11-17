// app/page.tsx 或 app/redirect/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Alert, Spin } from 'antd';
import branch from 'branch-sdk';

type BranchParams = {
  desktop_url?: string;
  [key: string]: any;
};
// const { Text, Title } = Typography;
async function initBranch(): Promise<BranchParams | null> {
  return new Promise((resolve, reject) => {
    (branch.init as any)('key_live_fAa42eecigm3MdqMQO8RQefdzziNc7Jh', (err: any, data: any) => {
      if (err) {
        console.error('Branch init error:', err);
        return reject(err);
      }
      resolve(data?.data_parsed ?? null);
    });
  });
}
const RedirectClient = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const fetchBranchData = async () => {
      setLoading(true);
      try {
        const data = await initBranch();
        console.log('🚀 ~ fetchBranchData ~ data:', data);
        if (data) {
          if (data.desktop_url) {
            window.location.replace(data.desktop_url);
          } else {
            router.replace('/');
          }
        }
      } catch (err) {
        console.error(err);
        router.replace('/');
      } finally {
        setLoading(false);
      }
    };
    fetchBranchData();
  }, [router]);

  return (
    <Spin tip="Loading..." spinning={loading}>
      <Alert message="Redirecting..." description="Please wait, jump to the target page immediately" type="info" />
    </Spin>
  );
};

export default RedirectClient;
