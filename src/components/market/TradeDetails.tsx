'use client';

import { Divider, Skeleton } from 'antd';
import { useTranslations } from 'next-intl';

import utils from '@/plugins/utils';
import Container from '../common/Container';
import { useTokenData } from './hooks/useTokenData';

const TradeDetails = ({ id }: { id: string }) => {
  const t = useTranslations('market');
  const { tokenMarket } = useTokenData(id as string);
  return (
    <div>
      {tokenMarket ? (
        <>
          <Container className="mb-5">
            <div className="flex items-center justify-between">
              <span>{t('liquidity')}</span>
              <span>$ {utils.formatNumber(tokenMarket.liquidity)}</span>
            </div>
            <Divider />
            <div className="flex items-center justify-between">
              <span>{t('tradeVolume')}</span>
              <span>$ {utils.formatNumber(tokenMarket.volume24h)}</span>
            </div>
            <Divider />
            <div className="flex items-center justify-between">
              <span>{t('tradeNumber')}</span>
              <span>{utils.formatNumber(tokenMarket.tradeCount24h)}</span>
            </div>
            <Divider />
            <div className="flex items-center justify-between">
              <span>{t('marketValue')}</span>
              <span>$ {utils.formatNumber(tokenMarket.marketCap)}</span>
            </div>
            <Divider />
            <div className="flex items-center justify-between">
              <span>{t('total')}</span>
              <span>{utils.formatNumber(tokenMarket.circulationSupply)}</span>
            </div>
            <Divider />
            <div className="flex items-center justify-between">
              <span>{t('holdNumber')}</span>
              <span>{tokenMarket.holders}</span>
            </div>
          </Container>
          {/*   <Container>
            <div className="flex items-center justify-between">
              <span>{t('link')}</span>
              <Flex align="center">
                {tokenMarket.socialInfo.website && (
                  <Button
                    href={`${tokenMarket.socialInfo.website}`}
                    target="_blank"
                    type="text"
                    style={{ padding: '0 10px' }}
                  >
                    <IconSmall type="icon-website" size={15} />
                  </Button>
                )}
                {tokenMarket.socialInfo.telegramAccountId && (
                  <Button
                    href={`${tokenMarket.socialInfo.telegramAccountId}`}
                    target="_blank"
                    type="text"
                    style={{ padding: '0 10px' }}
                  >
                    <IconSmall type="icon-tg1" size={15} />
                  </Button>
                )}
                {tokenMarket.socialInfo.twitterAccountId && (
                  <Button
                    href={`${tokenMarket.socialInfo.twitterAccountId}`}
                    target="_blank"
                    type="text"
                    style={{ padding: '0 10px' }}
                  >
                    <IconSmall type="icon-x1" size={15} />
                  </Button>
                )}
              </Flex>
            </div>
          </Container> */}
        </>
      ) : (
        <Container className="mb-5">
          <Skeleton active />
        </Container>
      )}
    </div>
  );
};

export default TradeDetails;
