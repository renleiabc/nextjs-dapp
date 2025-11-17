'use client';

import '@ant-design/icons';

import React, { memo, useCallback, useEffect, useRef, useState } from 'react';
import { LoadingOutlined } from '@ant-design/icons';
import { TIM } from '@tencentcloud/tuiroom-engine-js';
import { Flex, Image, Input, Popover, Spin } from 'antd';
import { useLocale, useTranslations } from 'next-intl';

import icon_send from '@/assets/images/live/icon_send.png';
import icon1 from '@/assets/images/live/icon1.png';
import icon2 from '@/assets/images/live/icon2.png';
import UserProfileCell from '@/components/live/UserProfileCell';
import { handleUserDetail } from '@/plugins/request/client/live';
import { getUserInfo } from '@/store/common';
import { useAppSelector } from '@/store/hooks';
import { LangType } from '@/types';
import { getEmojiImagePath, MessageInfo, UserDetailsResponse } from '@/types/live';

interface ChatListCellProps {
  roomId: string;
  followed: boolean;
  anchorName: string;
  timRef: any | null;
  onChangeTrigger: (url: string, trigger: number) => void;
  onChangeData: (data: any) => void;
}
const ChatListCell: React.FC<ChatListCellProps> = ({
  timRef,
  followed,
  roomId,
  anchorName,
  onChangeTrigger,
  onChangeData
}) => {
  const divRef = useRef<HTMLDivElement>(null);
  const t = useTranslations('live');
  const locale = useLocale() as LangType;
  const userInfo = useAppSelector(getUserInfo);
  // console.log('🚀 ~ userInfo:', userInfo);
  const [messageInput, setMessageInput] = useState('');
  const [messageList, setMessageList] = useState<MessageInfo[]>([]);
  const [userDetail, setUserDetail] = useState<UserDetailsResponse | null>(null);
  const [isComposing, setIsComposing] = useState(false);
  const [isClickable, setIsClickable] = useState(true);
  useEffect(() => {
    const fetchUserDetail = async () => {
      if (userInfo) {
        try {
          const res = await handleUserDetail({ targetUserId: String(userInfo?.sysUser.userId) });
          // setUserDetail(res?.code === 200 ? res.data : null);
          const detail = res?.code === 200 ? res.data : null;
          setUserDetail(detail);
        } catch (error) {
          console.log(error);
        }
      }
    };
    fetchUserDetail();
  }, [userInfo]);

  //消息处理
  const handleMessage = useCallback(
    (message: any) => {
      console.log('🚀 -------~ message接收到的消息type-------------------:', JSON.stringify(message?.type));
      console.log('🚀 ~ message接收到的消息:', message);
      try {
        const msgInfo: MessageInfo = {
          from: '',
          nick: '',
          time: 0,
          type: '',
          to: '',
          isFollows: false,
          isVerified: false,
          isCreator: false,
          content: '',
          businessID: '',
          avatar: '',
          gift: {
            animationUrl: '',
            giftId: '',
            giftName: 'string',
            imageUrl: '',
            giftCount: 0
          }
        };
        msgInfo.from = message.from;
        console.log('🚀 ~ userInfo:', userInfo);
        //  console.log('昵称', userInfo.sysUser.nickname);
        //  msgInfo.nick = userInfo ? userInfo.sysUser.nickname : message.from;
        console.log('🚀 ~ message.from:', message.from);
        msgInfo.nick = message.nick ? message.nick : message.from;
        if (userInfo && String(message.from) === String(userInfo.sysUser.userId)) {
          msgInfo.nick = userInfo.sysUser.nickname;
        }
        msgInfo.time = message.time;
        msgInfo.type = message.type;
        msgInfo.to = message.to;
        // 根据消息类型处理
        if (message.type === TIM.TYPES.MSG_TEXT) {
          console.log('消息接收', JSON.parse(message.payload.text));
          const text = JSON.parse(message.payload.text);
          console.log('🚀 ~ text:', text);
          // msgInfo.nick = text.nick || message.from; // ✅ 设置昵称
          if (text.nick) {
            msgInfo.nick = text.nick;
          }
          msgInfo.isFollows = text.isFollows;
          msgInfo.isVerified = text.isVerified;
          msgInfo.isCreator = text.isCreator;
          msgInfo.avatar = text.avatar;

          msgInfo.content =
            text.isEnterRoom === 'true'
              ? text.contentI18n?.[locale] || 'Entered the room'
              : text.contentI18n?.[locale] || text.content;
          setMessageList((prev) => [...prev, msgInfo]);
        } else if (message.type == TIM.TYPES.MSG_CUSTOM) {
          console.log('🚀 ~ customData---------message:', message);
          if (message.payload.data) {
            const customData = JSON.parse(message.payload.data);
            console.log('🚀 ~ customData:', customData);
            if (customData.businessID && customData.businessID === 'TUIGift') {
              const giftData = customData.data;
              msgInfo.avatar = giftData.sender.avatarUrl;
              msgInfo.nick = giftData.sender.userName;
              msgInfo.gift.giftCount = giftData.giftCount;
              msgInfo.gift.giftId = giftData.gift.giftId;
              msgInfo.gift.imageUrl = giftData.gift.imageUrl;
              msgInfo.gift.animationUrl = giftData.gift.animationUrl;
              const extInfo = giftData.gift.extInfo;
              if (extInfo) {
                msgInfo.isFollows = extInfo.isFollows == 'true' ? true : false;
                msgInfo.isVerified = extInfo.isVerified === 'true' ? true : false;
                msgInfo.isCreator = extInfo.isCreator === 'true' ? true : false;
                const giftName = JSON.parse(extInfo.giftName);
                console.log('🚀 ~ giftName:', giftName);
                msgInfo.gift.giftName = giftName[locale] || giftName['en-SU'];
                //msgInfo.gift.giftName_en = giftName.en;
              }
              console.log('🚀 ~ msgInfo:', msgInfo);
              onChangeTrigger(giftData.gift.animationUrl, Date.now());
              setMessageList((prev) => [...prev, msgInfo]);
            } else if (customData.messageType && customData.messageType === 'ROOM_BATTLE') {
              //通过 IM 消息广播通知： 移动端在发起 PK 时，向房间发送一条 custom 类型的消息
              const battlePkData = customData.callbackData;
              console.log('🚀 ChatListCell~ 收到移动端发起PK信号 battlePkData:', battlePkData);
              let scoreList: any[] = [];
              if (customData.score && customData.score.scoreList) {
                scoreList = customData.score.scoreList;
                scoreList = scoreList.map((item: any) => {
                  return {
                    userId: `${item.roomId}`.split('_')[0],
                    score: item.score
                  };
                });
                console.log('🚀 ~ 收到移动端发起PK信号 battlePkData -scoreList:', scoreList);
              }
              const newObj = {
                BattleType: customData.command, //AfterStartBattle、AfterEndBattle 、scoreUpdate、AfterForceQuitBattle
                startTime: battlePkData?.StartTime ? battlePkData?.StartTime * 1000 : 0, // 单位：秒时间戳
                currentTime: battlePkData?.CreateTime ? battlePkData?.StartTime * 1000 : 0,
                duration: battlePkData?.Duration ?? 0, // 倒计时总时长（秒）
                anchorA: {
                  name: battlePkData?.FromRoomInfo?.Owner_Account,
                  avatarId: battlePkData?.FromRoomInfo?.Owner_Account,
                  score: scoreList
                },
                anchorB: {
                  name: battlePkData?.ToRoomList[0]?.Owner_Account,
                  avatarId: battlePkData?.ToRoomList[0]?.Owner_Account,
                  score: scoreList
                },
                forceQuitUserId: customData?.forceQuitUserId
              };
              onChangeData({ ...newObj });
            }
            if (customData.messageType && customData.messageType === 'ROOM_MEMBER') {
              onChangeData({
                likesCount: customData.likesCount,
                members: customData.members,
                onlineCount: customData.onlineCount
              });
            }
            if (customData.messageType && customData.messageType === '"ROOM_SEAT"') {
              onChangeData({ messageType: customData.messageType, pkMembers: customData.members });
            }

            if (customData.messageType && customData.messageType === 'ROOM_LIKES') {
              onChangeData({
                likesCount: customData.likesCount,
                onlineCount: customData.onlineCount
              });
            }
            if (customData.messageType && customData.messageType === 'ROOM_REWARD') {
              onChangeData({
                likesCount: customData.likesCount,
                onlineCount: customData.onlineCount,
                topDonators: customData.members
              });
            }
          }

          console.log('自定义消息:', message.payload.data);
        } else if (message.type == TIM.TYPES.MSG_GRP_TIP) {
          // 群提示消息（成员加入、退出、修改群资料等）
        } else if (message.type == TIM.TYPES.MSG_GRP_SYS_NOTICE) {
          // 群系统通知（如被踢出群等）
        }
      } catch (error) {
        console.error('消息体解析错误', error);
      }
    },
    [locale, onChangeData, onChangeTrigger, userInfo]
  );

  const sendMessage = async (str: string) => {
    try {
      if (!timRef || !str || !str.trim()) {
        return;
      }
      // 创建一条文本消息
      const params = {
        content: str,
        isFollows: followed,
        isVerified: userDetail?.isVerified,
        isCreator: userDetail?.creatorTokens ? true : false,
        nick: userDetail?.nickname || userInfo?.sysUser.nickname, // ✅ 这里加上昵称
        avatar: userDetail?.avatarUrl || userInfo?.sysUser.avatarUrl
      };
      const message = timRef.createTextMessage({
        to: roomId, // 接收方 ID, 可能是房间 ID 或用户 ID
        conversationType: TIM.TYPES.CONV_GROUP, // 群聊类型
        payload: {
          text: JSON.stringify(params)
        }
      });
      // 发送消息
      timRef
        .sendMessage(message)
        .then((response: any) => {
          console.log('消息已成功发送:', response);
          if (response.code == 0 && response.data && response.data.message) {
            handleMessage(response.data.message);
          }
        })
        .catch((error: any) => {
          console.error('消息发送失败:', error);
        });
    } catch (error) {
      console.log('消息发送失败！' + error);
    }
  };
  const sendBefore = () => {
    if (!isClickable) return;
    setIsClickable(false);
    sendMessage(messageInput);
    setMessageInput('');
    setTimeout(() => {
      setIsClickable(true);
    }, 500);
  };
  const parseMessage = useCallback(
    (event: any) => {
      const messages = event.data;
      console.log('有新的消息');
      messages.forEach((message: any) => {
        console.log('接收到的消息:', message);
        handleMessage(message);
      });
    },
    [handleMessage]
  );

  useEffect(() => {
    if (timRef) {
      timRef.on(TIM.EVENT.MESSAGE_RECEIVED, parseMessage);
    }
    //  getUserDetail();
    return () => {
      if (timRef) {
        timRef.off(TIM.EVENT.MESSAGE_RECEIVED, parseMessage);
      }
    };
  }, [timRef, parseMessage]);

  useEffect(() => {
    if (divRef.current) {
      divRef.current.scrollTop = divRef.current.scrollHeight;
    }
  }, [messageList.length]);

  const getColor = (i: number): string => {
    const colors: string[] = [
      '#3CCFA5', // 碧绿色
      '#FF8607', // 橙色
      '#F7AF97', // 浅珊瑚色
      '#FF8BB7', // 粉红色
      '#FC6091', // 玫红色
      '#FCAF41' // 橙黄色
    ];
    // 使用取模运算确保索引在数组范围内
    return colors[Math.abs(i) % colors.length];
  };

  // 方法：解析字符串成图片+文字，不换行
  const parseTextWithEmojis = (text: string) => {
    const regex = /(\[TUIEmoji_[a-zA-Z0-9_]+\])/g; // 捕获表情标记
    let parts = text.split(regex); // 保留括号里的表情标记
    parts = parts.filter((p) => p !== '');
    const parsedContent: React.ReactNode[] = [];
    parts.forEach((part, index) => {
      if (!part) return; // 过滤空字符串
      const emojiRegex = /\[TUIEmoji_[a-zA-Z0-9_]+\]/;
      if (emojiRegex.test(part)) {
        // 是表情
        const emoji = getEmojiImagePath(part);
        if (emoji) {
          parsedContent.push(
            <Image
              key={`emoji-${index}`}
              src={emoji}
              alt={part}
              width={20}
              height={20}
              preview={false}
              style={{ display: 'inline-block' }}
            />
          );
        }
      } else {
        // 是普通文字
        parsedContent.push(
          <span key={`text-${index}`} style={{ display: 'inline' }}>
            {part}
          </span>
        );
      }
    });

    return parsedContent;
  };

  return (
    <Flex vertical style={{ height: '100%', width: '100%' }}>
      <Flex ref={divRef} vertical style={{ flex: 1, overflow: 'auto' }}>
        <div style={{ color: '#3F7FFE', fontSize: 14 }}>
          {t('t21')} {anchorName} {t('t22')}～
        </div>
        {messageList.map((item: MessageInfo, index) => {
          return (
            <div key={index} style={{ marginTop: 10 }}>
              {item.isVerified ? (
                <div style={{ float: 'left', marginRight: 6, height: 16 }}>
                  <Image
                    style={{ userSelect: 'none', width: 16, height: 16 }}
                    alt="."
                    preview={false}
                    src={icon1.src}
                  ></Image>
                </div>
              ) : null}
              {item.isCreator ? (
                <div style={{ float: 'left', marginRight: 6, height: 16 }}>
                  <Image
                    style={{ userSelect: 'none', width: 16, height: 16 }}
                    alt="."
                    preview={false}
                    src={icon2.src}
                  ></Image>
                </div>
              ) : null}
              {item.isFollows ? (
                <div
                  style={{
                    float: 'left',
                    marginRight: 6
                  }}
                >
                  <Flex
                    align="center"
                    justify="center"
                    style={{
                      userSelect: 'none',
                      // width: 36,
                      padding: '0px 6px',
                      height: 16,
                      backgroundColor: '#FE3F3F',
                      borderRadius: 8
                    }}
                  >
                    <span style={{ fontSize: 10, color: '#ffffff' }}>{t('t8')}</span>
                  </Flex>
                </div>
              ) : null}
              <Popover
                placement="leftTop"
                destroyTooltipOnHide={true}
                content={<UserProfileCell roomId={''} targetUserId={item.from} />}
                title=""
                styles={{ body: { padding: 0 } }}
              >
                <div style={{ lineHeight: '16px', float: 'left', marginRight: 6, color: '#3F7FFE', cursor: 'pointer' }}>
                  {item.nick}:
                </div>
              </Popover>
              {item.content ? (
                <div style={{ lineHeight: '16px', wordBreak: 'break-all' }}>{parseTextWithEmojis(item.content)}</div>
              ) : null}
              {item.gift && item.gift.giftId ? (
                <div style={{ lineHeight: '16px', float: 'left' }}>
                  <div style={{ float: 'left' }}>{t('t19')}</div>
                  <div style={{ float: 'left', color: getColor(index), fontSize: 12 }}>{item.gift.giftName}</div>
                  <Image
                    style={{
                      float: 'left',
                      width: 16,
                      height: 16,
                      objectFit: 'contain',
                      marginLeft: 6,
                      marginRight: 6
                    }}
                    alt="."
                    preview={false}
                    src={item.gift.imageUrl}
                  ></Image>
                  <div style={{ float: 'right' }}>x{item.gift.giftCount}</div>
                </div>
              ) : null}
            </div>
          );
        })}
      </Flex>
      <Flex justify="center" align="center" style={{ position: 'relative' }}>
        <Input
          value={messageInput}
          onCompositionStart={() => setIsComposing(true)}
          onCompositionEnd={() => setIsComposing(false)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !isComposing) {
              e.preventDefault();
              sendBefore();
            }
          }}
          onChange={(e) => {
            setMessageInput(e.target.value);
          }}
          style={{ boxSizing: 'border-box', paddingRight: 40, height: 44 }}
          placeholder={t('t18')}
        />
        <Flex
          onClick={() => {
            sendBefore();
          }}
          align="center"
          justify="center"
          style={{ position: 'absolute', right: 20, width: 30, height: 30 }}
        >
          {!isClickable ? (
            <Spin indicator={<LoadingOutlined spin />} size="small" />
          ) : (
            <Image
              style={{ cursor: 'pointer' }}
              alt="."
              width={30}
              height={30}
              preview={false}
              src={icon_send.src}
            ></Image>
          )}
        </Flex>
      </Flex>
    </Flex>
  );
};

export default memo(ChatListCell);
