'use client';

import { useEffect, useState } from 'react';
import { Carousel, Grid, Image } from 'antd';

import { getBannerList } from '@/plugins/request/client/market';
import { BannerItem } from '@/types';

const { useBreakpoint } = Grid;

const CarouselPage = () => {
  const screens = useBreakpoint();
  const [bannerList, setBannerList] = useState<BannerItem[] | null>([]);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  useEffect(() => {
    if (!mounted) return;
    const type = screens.md ? '0' : '1';
    const fetchBannerList = async () => {
      const res = await getBannerList(type);
      console.log('🚀 ~ fetchBannerList ~ res:', res);
      if (res.code === 200) {
        setBannerList(res.data);
      }
    };
    fetchBannerList();
  }, [mounted, screens.md]);
  return (
    <div className="mb-5">
      {bannerList ? (
        <Carousel dots={bannerList.length > 1} autoplay>
          {bannerList.map((item: BannerItem) => {
            return (
              <Image
                key={item.id}
                src={`${item.imageUrl}?imageMogr2/format/webp/quality/60`}
                height={`${screens.md ? '180px' : '150px'}`}
                width={'100%'}
                style={{ objectFit: 'cover', borderRadius: '10px' }}
                alt="from"
                preview={false}
              />
            );
          })}
        </Carousel>
      ) : (
        ''
      )}
    </div>
  );
};

export default CarouselPage;
