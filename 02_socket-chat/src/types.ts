export interface Message {
  username: string; // 닉네임
  message: string;  // 메세지(채팅/시스템)
  timestamp: string;// 메세지전송날짜
  type?: 'system' | 'chat';
}

export interface User {
  id: string;
  username: string;
}