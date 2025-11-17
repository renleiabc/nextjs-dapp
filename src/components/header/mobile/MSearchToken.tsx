'use client';

import { useCallback, useEffect, useState } from 'react';
import { Grid, Input, Popover } from 'antd';
import { useTranslations } from 'next-intl';

import MListTable from '@/components/market/mobile/MListTable';
import IconFont from '@/plugins/IconFont';
import { handleSearchToken } from '@/plugins/request/client/market';
import { useTheme } from '@/theme/ThemeContext';
import { TopList } from '@/types/market';

const { useBreakpoint } = Grid;
const SearchToken = () => {
  const screens = useBreakpoint();
  const { themeMode } = useTheme();
  const t = useTranslations('common');
  const [searchToken, setSearchToken] = useState('');
  const [rankingTop, setRankingTop] = useState<TopList>([]);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const isMobile = !screens.md;
  const handleSearch = useCallback(async () => {
    try {
      const res = await handleSearchToken(searchToken);
      if (res.code == 200) {
        setRankingTop(res.rows);
      }
    } catch (error) {
      console.log(error);
    }
  }, [searchToken]);

  useEffect(() => {
    if (searchToken) {
      handleSearch();
    } else {
      setRankingTop([]);
    }
  }, [searchToken, handleSearch]);

  useEffect(() => {
    setPopoverOpen(() => {
      return searchToken ? true : false;
    });
  }, [searchToken]);

  return (
    <div className="mr-5 flex-1">
      <Popover
        placement="bottom"
        open={popoverOpen}
        onOpenChange={(open) => setPopoverOpen(open && !!searchToken)}
        title=""
        styles={{ body: { padding: 0 } }}
        content={
          <div className="px-5">
            <MListTable rankingTop={rankingTop} loading={false}></MListTable>
          </div>
        }
      >
        <Input
          className="!placeholder:text-xs"
          placeholder={t('nav.search')}
          prefix={!isMobile ? <IconFont type="icon-search" style={{ fontSize: 16, color: '#999' }} /> : null}
          suffix={isMobile ? <IconFont type="icon-search" style={{ fontSize: 16 }} /> : null}
          onChange={(e) => {
            setSearchToken(e.target.value);
          }}
          style={{
            fontSize: 16,
            width: '100%',
            border: 'none',
            background: themeMode === 'dark' ? 'rgba(0, 0, 0, 0.40)' : '#fbfbfb'
          }}
          value={searchToken}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              handleSearch();
            }
          }}
          allowClear
        />
      </Popover>
    </div>
  );
};

export default SearchToken;
