'use client';

import React, { useState } from 'react';
import { Button, GetProp, Image, Upload, UploadFile, UploadProps } from 'antd';
import { useTranslations } from 'next-intl';

import { uploadSignUrl } from '@/plugins/request/client/api';
import { useTheme } from '@/theme/ThemeContext';
import { UserInfo } from '@/types';

type FileType = Parameters<GetProp<UploadProps, 'beforeUpload'>>[0];
const EditPersonalForm: React.FC<{
  userInfo: UserInfo;
  onClose?: () => void;
  onSave?: (userInfo: UserInfo) => void;
}> = ({ userInfo, onClose, onSave }) => {
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [avatarUrl, setAvatarUrl] = useState(userInfo?.avatarUrl);
  const [nickname, setNickname] = useState(userInfo?.nickname || '');
  const [signature, setSignature] = useState(userInfo?.bio || '');
  const { themeMode } = useTheme();
  const trans = useTranslations('personal');
  const getCharLength = (str: string) => {
    return str.length;
  };

  // 获取昵称字符长度
  const nicknameLength = getCharLength(nickname);
  // 获取签名字符长度
  const signatureLength = getCharLength(signature);

  // 昵称长度验证
  const isNicknameValid = nicknameLength <= 24;
  // 签名长度验证
  const isSignatureValid = signatureLength <= 40;
  const beforeUpload = (file: any) => {
    console.log('🚀 ~ beforeUpload ~ file:', file);
    const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png' || file.type === 'image/gif';
    if (file && !isJpgOrPng) return false;
    const isLt1M = file.size / 1024 / 1024 > 20; // 限制图片大小小于 20MB
    console.log('🚀 ~ beforeUpload ~ isLt1M:', isLt1M);
    if (file && isLt1M) return false;
    return isJpgOrPng && !isLt1M;
  };

  const onPreview = async (file: UploadFile) => {
    let src = file.url as string;
    if (!src) {
      src = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.readAsDataURL(file.originFileObj as FileType);
        reader.onload = () => resolve(reader.result as string);
      });
    }
    const image = document.createElement('img');
    image.src = src;
    const imgWindow = window.open(src);
    if (imgWindow) {
      const img = imgWindow.document.createElement('img');
      img.src = src;
      imgWindow.document.body.appendChild(img);
    }
  };

  const handleChange: UploadProps['onChange'] = (info) => {
    console.log('🚀 ~ handleChange ~ info:', info);
    setFileList(info.fileList);
  };

  const customRequest = async ({ file, onSuccess, onError }: any) => {
    console.log('🚀 ~ customRequest ~ file:', file);
    const isLt1M = file.size / 1024 / 1024 > 20;
    const isJpgOrPng = ['image/jpeg', 'image/png', 'image/gif'].includes(file.type);

    if (file && !isJpgOrPng) return;
    if (file && isLt1M) return;
    try {
      // 获取后端返回的签名 URL
      const res = await uploadSignUrl('avatar', `${file.type}`.replace('image/', '')); // 这里是获取签名的请求
      console.log('🚀 ~ customRequest ~ res:', res);
      // 使用签名 URL 上传文件到 COS
      const response = await fetch(res.data.url, {
        method: 'PUT',
        headers: {
          'Content-Type': file.type // 设置文件类型
        },
        body: file
      });
      if (response.ok) {
        console.log('🚀 ~ customRequest ~ response:', res);
        console.log('🚀 ~ customRequest ~ response:', res.data.host + res.data.path);
        const fileUrl = res.data.host + res.data.path;
        setAvatarUrl(fileUrl);
        onSuccess({ url: fileUrl });
      }
    } catch (error) {
      onError(error);
    }
  };

  const handleRemove = () => {
    setAvatarUrl(userInfo.avatarUrl);
    return true;
  };

  const handleSave = () => {
    // 保存逻辑
    console.log('Save:', { avatarUrl, nickname, signature });
    // 保存前验证数据
    if (!isNicknameValid) {
      // message.error('昵称长度不能超过24个字符');
      return;
    }

    if (!isSignatureValid) {
      // message.error('个人签名长度不能超过40个字符');
      return;
    }

    const updatedUserInfo = { avatarUrl, nickname, bio: signature };
    if (onSave) {
      return onSave(updatedUserInfo as UserInfo);
    }
    return updatedUserInfo;
  };

  const handleCancel = () => {
    if (onClose) onClose();
  };
  return (
    <div className={`fixed inset-0 z-50 mx-auto flex w-[90%] items-start justify-center bg-black/40 pt-[20vh] text-sm`}>
      <div
        className={`bg-opacity-80 absolute w-full max-w-md rounded-[12px] p-6 shadow-lg md:max-w-lg ${themeMode === 'dark' ? 'bg-[#1E1E1E]' : 'bg-[#FFFFFF]'}`}
      >
        <h2 className="mb-4 text-left">{trans('editProfile')}</h2>
        <div className={`mb-4 border-b ${themeMode === 'dark' ? 'border-[#252525]' : 'border-[#F9F9F9]'}`} />
        <div className="mb-4 flex flex-row items-start">
          <div className="mr-4 flex-shrink-0">
            {avatarUrl ? (
              <Image
                src={`${avatarUrl}?imageMogr2/format/webp/quality/60/`}
                preview={false}
                alt=""
                width={60}
                height={60}
                className="h-[60px] w-[60px] rounded-full border-0 object-cover outline-none"
              />
            ) : (
              <div className="h-[60px] w-[60px] rounded-full border-gray-300 object-cover outline-none" />
            )}
          </div>
          <div className="flex flex-col">
            <Upload
              name="logo"
              accept="image/*"
              fileList={fileList}
              beforeUpload={beforeUpload}
              customRequest={customRequest}
              listType="picture"
              onRemove={handleRemove}
              maxCount={1}
              onChange={handleChange}
              onPreview={onPreview}
              showUploadList={{
                showPreviewIcon: false,
                showRemoveIcon: true
              }}
              className="mb-2 max-w-[200px]"
            >
              {fileList.length >= 1 ? null : (
                <Button type="primary" className="mr-2 mb-1 !text-sm">
                  {trans('changeAvatar')}
                </Button>
              )}
            </Upload>
            <p className="text-gray-400">{trans('supportsFiles')}</p>
          </div>
        </div>

        <div className="mb-4">
          <label className="mb-2 block text-gray-400">{trans('nickName')}</label>
          <div className="relative mb-4 flex max-w-[300px] items-center">
            <input
              type="text"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              maxLength={24}
              className={`h-10 w-full rounded border-0 px-2 py-2 pr-12 !text-sm ${themeMode === 'dark' ? 'bg-[#252525]' : 'bg-[#F9F9F9]'}`}
            />
            <span className="absolute top-1/2 right-2 -translate-y-1/2 transform text-xs text-gray-400">
              {nickname.length}/24
            </span>
          </div>
        </div>
        <div className="mb-4">
          <label className="mb-2 block text-gray-400">{trans('personalSignature')}</label>
          <textarea
            value={signature}
            onChange={(e) => setSignature(e.target.value)}
            className={`h-[78px] w-full rounded border-0 p-2 !text-sm ${themeMode === 'dark' ? 'bg-[#252525]' : 'bg-[#F9F9F9]'} `}
            maxLength={40}
            rows={4}
          ></textarea>
          <span className="absolute right-10 bottom-20 text-xs text-gray-400">{signature.length}/40</span>
        </div>
        <div className="flex justify-center gap-2">
          <Button className={`flex-1 border-none! shadow-none outline-none`} onClick={handleCancel}>
            {trans('cancel')}
          </Button>
          <Button type="primary" className="flex-1 border-0" onClick={handleSave}>
            {trans('save')}
          </Button>
        </div>
      </div>
    </div>
  );
};
export default EditPersonalForm;
