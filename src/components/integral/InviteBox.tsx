'use client';

import { useState } from 'react';

import { InviteData } from '@/types';
import Container from '../common/Container';
import InviteLink from './InviteLink';
import InviteTabs from './InviteTabs';

const InviteBox = () => {
  const [inviteCode, setInviteCode] = useState('');
  const handleTabsChange = (data: InviteData) => {
    console.log('🚀 ~ handleTabsChange ~ data:', data);
    setInviteCode(data.inviteCode);
  };
  return (
    <div>
      <Container className="mx-auto mb-10 w-4/5" padding="12px 20px">
        <InviteLink inviteCode={inviteCode}></InviteLink>
      </Container>
      <Container padding="5px 20px">
        <InviteTabs change={handleTabsChange}></InviteTabs>
      </Container>
    </div>
  );
};

export default InviteBox;
