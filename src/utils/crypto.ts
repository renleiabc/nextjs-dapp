import CryptoJS from 'crypto-js';

/**
 * 生成 AES Key，模仿 Java SHA1PRNG 的方式
 */
function getAESKey(userId: string): CryptoJS.lib.WordArray {
  const passwordBytes = CryptoJS.enc.Utf8.parse(userId);
  const sha1Digest1 = CryptoJS.SHA1(passwordBytes);
  const sha1Digest2 = CryptoJS.SHA1(sha1Digest1);

  // 取前 16 字节（128 位）
  const keyWords = CryptoJS.lib.WordArray.create(sha1Digest2.words.slice(0, 4), 16);
  return keyWords;
}

/**
 * AES-ECB-PKCS7 解密（base64 密文）
//  */
export function decrypt(base64Text: string, userId: string) {
  const key = getAESKey(userId);
  const ciphertext = CryptoJS.enc.Base64.parse(base64Text);
  const decrypted = CryptoJS.AES.decrypt({ ciphertext } as CryptoJS.lib.CipherParams, key, {
    mode: CryptoJS.mode.ECB,
    padding: CryptoJS.pad.Pkcs7
  });

  return decrypted.toString(CryptoJS.enc.Utf8);
}
