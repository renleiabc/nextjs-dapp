'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Avatar, Button, Col, Divider, Flex, Grid, Image, Pagination, Row, Skeleton, Spin, Typography } from 'antd';
import { useTranslations } from 'next-intl';

import { getPosterList, getRegionList } from '@/plugins/request/client/api';
import { useTheme } from '@/theme/ThemeContext';
import { Poster, PosterParams, Region, RegionChildren } from '@/types';
import IconSmall from '../common/IconSmall';

const { Text } = Typography;
const bg = {
  border: 0,
  aspectRatio: 2 / 3,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'center',
  backgroundSize: 'cover',
  cursor: 'pointer',
  borderRadius: '18px'
};

// const pageSize = 12;
const { useBreakpoint } = Grid;
const RegionList = () => {
  const screens = useBreakpoint();
  const { themeMode } = useTheme();
  const t = useTranslations('community');
  const [loading, setLoading] = useState(false);
  //  const [pageSize, setPageSize] = useState(12);
  const [posterLoading, setPosterLoading] = useState(false);
  const [regionList, setRegionList] = useState<RegionChildren[]>([]);
  const [posterList, setPosterList] = useState<Poster[]>([]);
  const [selectContinent, setSelectContinent] = useState(0);
  const [selectCountry, setSelectCountry] = useState(0);
  const [regionParams, setRegionParams] = useState<PosterParams | null>(null);
  const [total, setTotal] = useState(0);
  const pageSize = useMemo(() => {
    if (screens.xxl) return 12;
    if (screens.xl) return 10;
    return 10;
  }, [screens.xl, screens.xxl]);
  /*  const [continents, setContinents] = useState<Region[]>([]);
  const [countries, setCountries] = useState<Region[]>([]); */
  const continents = useMemo(() => {
    return regionList.map((item: RegionChildren) => {
      return {
        ...item,
        isSelected: item.id === selectContinent
      };
    });
  }, [regionList, selectContinent]);
  const countries = useMemo(() => {
    const region = regionList.find((item: RegionChildren) => item.id === selectContinent);
    if (!region || !region.children) return [];
    return region.children.map((item: Region) => {
      return {
        id: item.id,
        name: item.name,
        parentId: item.parentId,
        sortOrder: item.sortOrder,
        status: item.status,
        isAll: item.isAll,
        isSelected: item.id === selectCountry
      };
    });
  }, [regionList, selectContinent, selectCountry]);
  useEffect(() => {
    setLoading(true);
    const fetchRegionList = async () => {
      try {
        const res = await getRegionList();
        if (res.code === 200) {
          const firstContinent = res.data[0];
          const firstCountry = firstContinent.children?.[0];
          if (firstCountry) {
            setRegionList(res.data);
            setSelectContinent(res.data[0].id);
            setSelectCountry(firstCountry.id);
            console.log(firstCountry, firstCountry.isAll);
            setRegionParams(() => {
              if (!firstCountry.isAll) {
                return {
                  parentId: firstCountry.parentId,
                  pageSize: pageSize,
                  pageNum: 1,
                  regionId: firstCountry.id
                };
              }
              console.log('🚀 ~ fetchRegionList ~ firstContinent.parentId:', firstContinent.parentId);
              return {
                pageSize: pageSize,
                pageNum: 1,
                parentId: firstCountry.parentId
              };
            });
          }
        }
      } catch (error) {
        console.error('🚀 ~ fetchRegionList ~ error:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchRegionList();
  }, [pageSize]);
  useEffect(() => {
    const fatchPosterList = async () => {
      if (!regionParams) return;
      setPosterLoading(true);

      try {
        const res = await getPosterList(regionParams);
        if (res.code === 200) {
          const applyPoster: Poster = {
            id: 0,
            userId: 0,
            realName: t('apply2'),
            nickname: '',
            avatarUrl: '',
            posterImageUrl: '',
            telegramAccount: 'https://web.telegram.org/',
            regionId: 36,
            regionName: t('apply3'),
            flag: '',
            sortOrder: 1,
            status: '1',
            xaccount: 'https://x.com/'
          };

          let newPosterList = res.rows;
          const realTotal = res.total;
          const isTotalFull = realTotal % pageSize === 0;
          // 1. 若是第一页加载时 total 是 pageSize 的整数倍，就加 1 到 total
          //    这样分页器一开始就显示多出的 applyCard 页面
          const isFirstPage = regionParams.pageNum === 1;
          if (isFirstPage) {
            if (isTotalFull) {
              setTotal(realTotal + 1);
            } else {
              setTotal(realTotal);
            }
          }

          // 2. 判断当前页是否是“虚拟的最后一页”
          const pageCount = Math.ceil((isTotalFull ? realTotal + 1 : realTotal) / pageSize);
          const isLastVirtualPage = regionParams.pageNum === pageCount;

          if (isLastVirtualPage && isTotalFull) {
            // 这是补加的最后一页 → 只显示 applyCard
            newPosterList = [applyPoster];
          } else if (isLastVirtualPage && !isTotalFull && newPosterList.length < pageSize) {
            // 非满页的最后一页，追加 applyCard
            newPosterList.push(applyPoster);
          }

          setPosterList(newPosterList);
        }
      } catch (error) {
        console.error('🚀 ~ fatchPosterList ~ error:', error);
      } finally {
        setPosterLoading(false);
      }
    };

    fatchPosterList();
  }, [pageSize, regionParams, t]);

  const handlePageChange = (pageNum: number) => {
    setRegionParams((prev) => (prev ? { ...prev, pageNum } : prev));
  };
  const ApplyAndCommunity = ({ vertical = false }: { vertical?: boolean }) => {
    return (
      <Flex
        style={{ rowGap: '10px', columnGap: '20px' }}
        wrap={true}
        align="center"
        justify="space-between"
        vertical={vertical}
      >
        <Button
          type="primary"
          target="_blank"
          href="https://docs.google.com/forms/d/12cxmBBgvA7kVjbVX8XNwjOhE_nZ0w4pFhaGUO4TJtQc/preview"
          icon={<IconSmall type="icon-apply" size={15} />}
          style={{ width: vertical ? '100%' : '' }}
        >
          {t('apply')}
        </Button>
        <Button
          type="primary"
          target="_blank"
          href="https://t.me/CreatorX_Official_Group"
          icon={<IconSmall type="icon-tg2" size={15} />}
          style={{ width: vertical ? '100%' : '' }}
        >
          {t('join')}
        </Button>
        <Button
          type="primary"
          target="_blank"
          href="https://t.me/OfficialCreatorX"
          icon={<IconSmall type="icon-tg2" size={15} />}
          style={{ width: vertical ? '100%' : '' }}
        >
          {t('subscribe')}
        </Button>
      </Flex>
    );
  };
  return (
    <div>
      <div className="mb-5">
        {loading ? (
          <Skeleton active />
        ) : (
          <>
            {!screens.md ? (
              <div className="!mb-5">
                <ApplyAndCommunity vertical={true} />
              </div>
            ) : (
              ''
            )}
            <Flex align="center" justify="space-between" className="!mb-5" wrap={true}>
              <Flex align="center" style={{ rowGap: '10px', columnGap: '20px' }} wrap={true}>
                {continents &&
                  continents.map((item: RegionChildren) => {
                    return (
                      <Button
                        key={item.id}
                        type="text"
                        className="hover:!text-[#3f7ffe]"
                        style={{
                          border: 'none',
                          height: 'auto',
                          padding: '0',
                          color: item.isSelected ? '#3f7ffe' : '',
                          backgroundColor: 'transparent'
                        }}
                        onClick={() => {
                          setSelectContinent(item.id);
                          setSelectCountry(item.children[0].id);

                          const firstCountry = item.children?.[0];
                          if (firstCountry) {
                            setSelectCountry(firstCountry.id);
                            setRegionParams(() => {
                              if (!firstCountry.isAll) {
                                return {
                                  parentId: firstCountry.parentId,
                                  pageSize: pageSize,
                                  pageNum: 1,
                                  regionId: firstCountry.id
                                };
                              }
                              return {
                                pageSize: pageSize,
                                pageNum: 1,
                                parentId: firstCountry.parentId
                              };
                            });
                          }
                        }}
                      >
                        {item.name}
                      </Button>
                    );
                  })}
              </Flex>
              {screens.md ? <ApplyAndCommunity /> : ''}
            </Flex>
            <Flex align="center" wrap={true} style={{ rowGap: '10px', columnGap: '20px' }}>
              {countries &&
                countries.map((item: Region) => {
                  return (
                    <Button
                      key={item.id}
                      type="text"
                      className="hover:!text-[#3f7ffe]"
                      style={{
                        border: 'none',
                        height: 'auto',
                        padding: 0,
                        color: item.isSelected ? '#3f7ffe' : '',
                        backgroundColor: 'transparent'
                      }}
                      onClick={() => {
                        setSelectCountry(item.id);
                        setRegionParams(() => {
                          if (!item.isAll) {
                            return {
                              parentId: item.parentId,
                              regionId: item.id,
                              pageSize: pageSize,
                              pageNum: 1
                            };
                          }
                          return {
                            parentId: item.parentId,
                            pageSize: pageSize,
                            pageNum: 1
                          };
                        });
                      }}
                    >
                      {item.name}
                    </Button>
                  );
                })}
            </Flex>
          </>
        )}
      </div>
      <Spin size="large" tip="Loading..." spinning={posterLoading}>
        {posterList.length ? (
          <>
            <Row gutter={[16, 24]} wrap>
              {posterList.map((item: Poster) => {
                return (
                  <Col
                    key={item.id}
                    className="xs:!w-[50%] !w-[50%] sm:!w-[50%] md:!w-[40%] lg:!w-[33.33%] xl:!w-[20%] 2xl:!w-[16.66%]"
                  >
                    {item.id ? (
                      <Flex
                        align="center"
                        justify="end"
                        vertical
                        style={{
                          ...bg,
                          //  backgroundImage: `url(${'/images/community/apply.png'})`
                          backgroundImage: `url(${item.posterImageUrl})`
                        }}
                      >
                        <Flex
                          align="center"
                          justify="end"
                          vertical
                          style={{
                            width: '100%',
                            aspectRatio: '3/1',
                            background:
                              themeMode === 'dark'
                                ? 'linear-gradient(180deg, rgba(0, 0, 0, 0.00) 0%, #000 100%)'
                                : 'linear-gradient(180deg, rgba(255, 255, 255, 0.00) 0%, #FFF 100%)'
                          }}
                        >
                          <Text className="mb-5" style={{ maxWidth: 100 }} ellipsis={{ tooltip: item.realName }}>
                            {item.realName}
                          </Text>
                        </Flex>
                        <Flex
                          justify="space-between"
                          vertical
                          style={{
                            width: '100%',
                            backgroundRepeat: 'no-repeat',
                            backgroundPosition: 'center',
                            backgroundSize: 'cover',
                            padding: '10px',
                            borderRadius: '0 0 15px 15px',
                            backgroundImage: `url(${
                              themeMode === 'dark'
                                ? '/images/community/bottom-dark.png'
                                : '/images/community/bottom-light.png'
                            })`
                          }}
                        >
                          <Flex align="center" justify="space-between">
                            <Flex align="center" justify="space-between" gap={10}>
                              <Avatar size={20} src={item.avatarUrl} alt="Avatar" />
                              <Text style={{ maxWidth: screens.md ? 120 : 50 }} ellipsis={{ tooltip: item.nickname }}>
                                {item.nickname}
                              </Text>
                              {/*   <Text>{item.nickname}</Text> */}
                            </Flex>
                            <Flex align="center" justify="space-between" gap={10}>
                              <Button
                                type="text"
                                className="custom-hover-button"
                                style={{ padding: 0, height: 'auto' }}
                              >
                                <Link href={item.telegramAccount}>
                                  <IconSmall type="icon-tg2" size={15} />
                                </Link>
                              </Button>
                              <Button
                                type="text"
                                className="custom-hover-button"
                                style={{ padding: 0, height: 'auto' }}
                              >
                                <Link href={item.xaccount}>
                                  <IconSmall type="icon-x3" size={15} />
                                </Link>
                              </Button>
                            </Flex>
                          </Flex>
                          <Flex align="center" gap={10}>
                            <Image style={{ width: 20 }} src={item.flag} alt="flag" preview={false} />
                            {/*  <Avatar size={20} src={item.flag} alt="flag" shape="square" /> */}
                            <Text>{item.regionName}</Text>
                          </Flex>
                        </Flex>
                      </Flex>
                    ) : (
                      <Flex
                        align="center"
                        justify="center"
                        vertical
                        style={{
                          ...bg,
                          padding: '25px',
                          backgroundImage: `url(${'/images/community/apply.png'})`
                        }}
                      >
                        <Image
                          src="/images/community/icon.png"
                          alt="icon"
                          preview={false}
                          width={screens.md ? 80 : 50}
                          height={screens.md ? 80 : 50}
                        ></Image>
                        <Text className="!text-center !text-xs !text-[#3f7ffe]">{t('apply2')}</Text>
                        <Divider style={{ backgroundColor: '#3f7ffe' }} />
                        <Button
                          type="primary"
                          target="_blank"
                          href="https://docs.google.com/forms/d/12cxmBBgvA7kVjbVX8XNwjOhE_nZ0w4pFhaGUO4TJtQc/preview"
                          style={{
                            width: '100%',
                            border: 0,
                            boxShadow: 'none',
                            height: '40px',
                            borderRadius: '30px',
                            fontSize: screens.md ? '12px' : '10px'
                          }}
                        >
                          {t('apply3')}
                        </Button>
                      </Flex>
                    )}
                  </Col>
                );
              })}
            </Row>
            <Flex justify="center" align="center" className="!my-5">
              <Pagination
                onChange={handlePageChange}
                className="custom-pagination"
                current={regionParams?.pageNum || 1}
                total={total}
                hideOnSinglePage={true}
                defaultPageSize={pageSize}
                showSizeChanger={false}
                pageSizeOptions={['bottomCenter']}
              />
            </Flex>
          </>
        ) : (
          <Col xs={12} sm={12} md={12} lg={12} xl={4} xxl={4}>
            <Flex
              align="center"
              justify="center"
              vertical
              style={{
                ...bg,
                padding: '25px',
                backgroundImage: `url(${'/images/community/apply.png'})`
              }}
            >
              <Image
                src="/images/community/icon.png"
                alt="icon"
                preview={false}
                width={screens.md ? 80 : 50}
                height={screens.md ? 80 : 50}
              ></Image>
              <Text className="!text-center !text-sm !text-[#3f7ffe]">{t('apply2')}</Text>
              <Divider style={{ backgroundColor: '#3f7ffe' }} />
              <Button
                type="primary"
                target="_blank"
                href="https://docs.google.com/forms/d/12cxmBBgvA7kVjbVX8XNwjOhE_nZ0w4pFhaGUO4TJtQc/preview"
                style={{
                  width: '100%',
                  border: 0,
                  boxShadow: 'none',
                  height: '40px',
                  borderRadius: '30px',
                  fontSize: screens.md ? '12px' : '10px'
                }}
              >
                {t('apply3')}
              </Button>
            </Flex>
          </Col>
        )}
      </Spin>
    </div>
  );
};

export default RegionList;
