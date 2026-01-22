"use client";

import { useEffect, useState } from "react";
import ChatRoomHeader from "./ChatRoomHeader";
import ChatRoomMessageInput from "./ChatRoomMessageInput";
import ChatRoomMessageList from "./ChatRoomMessageList";
import ChatRoomSidebar from "./ChatRoomSidebar";
import { Message, User } from "@/types";
import { io, Socket } from "socket.io-client";
import { useRouter } from "next/navigation";

let socket: Socket;

export default function ChatRoom({
  room,
  username,
}: {
  room: string;
  username: string;
}) {
  // 채팅방 사용자 목록 - 새로운 클라이언트가 해당 방의 socket에 연결시마다 갱신, 또는 퇴장시마다 갱신
  const [roomUsers, setRoomUsers] = useState<User[]>([]);
  // 채팅 메세지 목록 - 새로운 메세지가 올때마다 갱신
  const [messages, setMessages] = useState<Message[]>([]);
  // 타이핑 중인 사용자 닉네임 관리 - 특정 사용자가 타이핑할때, 타이핑 멈출때 갱신
  const [typingUser, setTypingUser] = useState<string>("");

  const router = useRouter();

  useEffect(() => {
    // 소켓 서버와 연결을 시도 (소켓 인스턴스 생성)
    socket = io("http://localhost:4000");

    // 소켓 연결 성공시 => 채팅방입장 요청
    socket.on("connect", () => {
      console.log("소켓 연결 성공(client):", socket.id);
      socket.emit("join_room", { room, username });
    });

    // 채팅방 사용자 목록 갱신 이벤트 발생시 수행할 이벤트 리스너 등록
    socket.on("room_users", (users: User[]) => {
      setRoomUsers(users);
    });

    // 시스템 메세지 (환영/입장/퇴장) 수신하는 이벤트 리스너 등록
    socket.on("welcome_message", (data) => {
      // 본인이 방에 입장했을 때 발생
      setMessages((prev) => [
        ...prev,
        {
          username: "System",
          message: data.message, // 환영 메세지
          timestamp: data.timestamp,
          type: "system",
        },
      ]);
    });
    socket.on("user_joined", (data) => {
      // 누군가가 내 방에 입장했을 때 발생
      setMessages((prev) => [
        ...prev,
        {
          username: "System",
          message: data.message, // 입장 메세지
          timestamp: data.timestamp,
          type: "system",
        },
      ]);
    });

    socket.on("user_left", (data) => {
      // 누군가가 내 방으로부터 퇴장했을 때 발생
      setMessages((prev) => [
        ...prev,
        {
          username: "System",
          message: data.message, // 퇴장 메세지
          timestamp: data.timestamp,
          type: "system",
        },
      ]);
    });

    // 타이핑 정보 수신 이벤트 리스너 등록
    socket.on("user_typing", (data) => {
      setTypingUser(data.username);
    });
    socket.on("user_stop_typing", () => {
      setTypingUser("");
    });

    // 채팅메세지 수신 이벤트 리스너 등록
    socket.on("receive_message", (data) => {
      setMessages((prev) => [
        ...prev,
        {
          username: data.username,
          message: data.message,
          timestamp: data.timestamp,
          type: "chat",
        },
      ]);
    });

    // clean-up 함수
    return () => {
      if (socket) socket.disconnect();
    };
  }, []);

  // 나가기 버튼 클릭시 수행시킬 함수
  const handleLeaveRoom = () => {
    socket.disconnect();
    router.push("/");
  };

  // 현재 사용자가 타이핑시 수행시킬 함수
  const handleTyping = () => {
    socket.emit("typing", { room, username });
  };

  // 현재 사용자가 타이핑 중지시 수행시킬 함수
  const handleStopTyping = () => {
    socket.emit("stop_typing", { room });
  };

  // 메세지 전송시 수행시킬 함수
  const handleSendMessage = (message: string) => {
    socket.emit("send_message", { room, message, username });
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* 👥 사이드바: 사용자 목록 */}
      <ChatRoomSidebar
        room={room}
        roomUsers={roomUsers}
        currentUsername={username}
      />

      {/* 💬 메인 채팅 영역 */}
      <div className="flex-1 flex flex-col">
        {/* 헤더 */}
        <ChatRoomHeader currentUsername={username} onLeave={handleLeaveRoom} />

        {/* 메시지 목록 */}
        <ChatRoomMessageList
          messages={messages}
          typingUser={typingUser}
          currentUsername={username}
        />

        {/* 메시지 입력 영역 */}
        <ChatRoomMessageInput
          onTyping={handleTyping}
          onStopTyping={handleStopTyping}
          onSendMessage={handleSendMessage}
        />
      </div>
    </div>
  );
}
