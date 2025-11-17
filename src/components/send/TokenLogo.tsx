import { useState } from 'react';
import { PlusOutlined } from '@ant-design/icons';
import { App, Form, GetProp, Upload, UploadFile, UploadProps } from 'antd';
import { useTranslations } from 'next-intl';

import { handleTencentSignUrl } from '@/plugins/request/client/market';
import { TokenDeloyType } from '@/types';

type FileType = Parameters<GetProp<UploadProps, 'beforeUpload'>>[0];
const TokenLogo = () => {
  const t = useTranslations('market');
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const { message } = App.useApp();
  // 校验图片大小（限制 1MB）和类型（JPG/PNG）
  const beforeUpload = (file: File) => {
    const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png';
    if (file && !isJpgOrPng) return false;
    const isLt1M = file.size / 1024 / 1024 > 1; // 限制图片大小小于 1MB
    if (file && isLt1M) return false;
    return isJpgOrPng && !isLt1M;
  };
  const normFile = (e: any) => {
    console.log('🚀 ~ normFile ~ e:', e);
    if (Array.isArray(e)) {
      return e;
    }
    return e?.fileList;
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
    const image = new Image();
    image.src = src;
    const imgWindow = window.open(src);
    if (imgWindow) {
      const img = imgWindow.document.createElement('img');
      img.src = src;
      imgWindow.document.body.appendChild(img);
    }
  };
  // 自定义上传函数
  const customRequest = async ({ file, onSuccess, onError }: any) => {
    console.log('🚀 ~ customRequest ~ file:', file);
    const isLt1M = file.size / 1024 / 1024 > 1;
    const isJpgOrPng = ['image/jpeg', 'image/png'].includes(file.type);
    if (file && !isJpgOrPng) return;
    if (file && isLt1M) return;
    try {
      // 获取后端返回的签名 URL
      const res = await handleTencentSignUrl(); // 这里是获取签名的请求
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
        onSuccess({ url: fileUrl });
        message.success(t('successUpload'));
      } else {
        message.error(t('failUpload'));
        throw new Error(t('failUpload'));
      }
    } catch (error) {
      console.error(`${t('failUpload')}:`, error);
      onError(error);
    }
  };
  const handleRemove = () => {
    console.log('🚀 ~ handleRemove ~ handleRemove:', 'qweqweqwe');
    return true;
  };
  const handleChange: UploadProps['onChange'] = (info) => {
    setFileList(info.fileList);
  };

  return (
    <Form.Item<TokenDeloyType>
      label={t('logo')}
      name="logo"
      valuePropName="fileList"
      getValueFromEvent={normFile}
      rules={[
        {
          required: true,
          validator: async (_, fileList) => {
            if (!fileList || fileList.length === 0) {
              return Promise.reject(new Error(t('logoDes')));
            }
            const file = fileList[0].originFileObj;
            const isJpgOrPng = ['image/jpeg', 'image/png'].includes(file.type);
            const isLt1M = file.size / 1024 / 1024 > 1;
            if (!isJpgOrPng) {
              return Promise.reject(new Error(t('logoDes2')));
            }
            if (file && isLt1M) {
              return Promise.reject(new Error(t('logoDes3')));
            }

            return Promise.resolve();
          }
        }
      ]}
    >
      <Upload
        name="logo"
        accept="image/*"
        fileList={fileList}
        beforeUpload={beforeUpload}
        customRequest={customRequest}
        listType="picture-card"
        onRemove={handleRemove}
        maxCount={1}
        onChange={handleChange}
        onPreview={onPreview}
        showUploadList={{
          showPreviewIcon: false, // 取消预览图标
          showRemoveIcon: true // 是否显示删除图标
        }}
      >
        {fileList.length >= 1 ? null : (
          <button style={{ color: 'inherit', cursor: 'inherit', border: 0, background: 'none' }} type="button">
            <PlusOutlined />
            <div style={{ marginTop: 8 }}>Upload</div>
          </button>
        )}
      </Upload>
    </Form.Item>
  );
};
export default TokenLogo;
