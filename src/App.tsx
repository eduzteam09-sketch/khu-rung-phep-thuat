// @ts-nocheck
import React, { useState, useEffect, useRef } from 'react';

// --- BỘ CÔNG CỤ ÂM THANH NỘI BỘ (Web Audio API) ---
const playTone = (frequency, type, duration, vol = 0.1) => {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);
    gainNode.gain.setValueAtTime(vol, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(
      0.00001,
      ctx.currentTime + duration
    );
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (e) {
    console.log('Audio not supported');
  }
};

const playTing = () => {
  playTone(987.77, 'sine', 0.1, 0.15);
  setTimeout(() => playTone(1318.51, 'sine', 0.3, 0.15), 100);
};

const playBoing = () => {
  playTone(300, 'square', 0.1, 0.1);
  setTimeout(() => playTone(150, 'sawtooth', 0.3, 0.1), 100);
};

const playMagic = () => {
  playTone(523.25, 'sine', 0.1, 0.15);
  setTimeout(() => playTone(659.25, 'sine', 0.1, 0.15), 100);
  setTimeout(() => playTone(783.99, 'sine', 0.1, 0.15), 200);
  setTimeout(() => playTone(1046.5, 'sine', 0.4, 0.15), 300);
};

// --- CẤU HÌNH BẢO MẬT CHO GOOGLE TTS ---
if (typeof document !== 'undefined') {
  let meta = document.querySelector('meta[name="referrer"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'referrer';
    meta.content = 'no-referrer';
    document.head.appendChild(meta);
  }
}

// --- HÀM ĐỌC GIỌNG NÓI TIẾNG VIỆT (ĐÃ FIX CHỒNG ÂM THANH) ---
let currentTTSAudio = null;
const speak = (text, lang = 'vi-VN') => {
  try {
    // Tắt ngay âm thanh cũ đang phát nếu có
    if (currentTTSAudio) {
      currentTTSAudio.pause();
      currentTTSAudio.currentTime = 0;
    }
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&tl=${lang}&client=tw-ob&q=${encodeURIComponent(
      text
    )}`;
    currentTTSAudio = new Audio(url);
    currentTTSAudio.play();
  } catch (error) {
    console.error('Lỗi phát âm thanh:', error);
  }
};

// --- DATA CÁC MÀN CHƠI (TĂNG DẦN 1 - 2 - 3 BƯỚC) ---
const LEVELS = [
  {
    id: 1,
    title: 'Màn 1: 1 Bước',
    instruction:
      'Cú Thông Thái muốn nhờ bé lấy Lọ thuốc ma thuật đặt lên Cây nấm khổng lồ. Giúp Cú nhé!',
    question:
      'Cảm ơn bé! Bé nhắc lại xem, Lọ thuốc bây giờ đang nằm ở đâu nào?',
    type: 'drag_and_speak',
    tasks: [{ item: 'potion', zone: 'mushroom' }],
    speakTarget: [
      'trên đỉnh nấm',
      'trên cây nấm',
      'trên nấm khổng lồ',
      'ở trên nấm',
      'cây nấm',
      'trên nấm',
      'ở nấm',
      'nấm',
    ],
    items: ['potion', 'book', 'wand'],
    zones: [
      {
        id: 'mushroom',
        icon: 'GiantMushroom',
        position: 'left-2 md:left-16 bottom-[22%] md:bottom-[25%]',
        size: 'w-[260px] h-[260px] md:w-[380px] md:h-[380px]',
        dropClasses: 'top-[15%] left-[50%] -translate-x-1/2',
      },
      {
        id: 'tree',
        icon: 'AncientTree',
        position: 'right-2 md:right-16 bottom-[22%] md:bottom-[25%]',
        size: 'w-[280px] h-[280px] md:w-[420px] md:h-[420px]',
        dropClasses: 'bottom-[15%] left-[50%] -translate-x-1/2',
      },
    ],
    successMsg: 'Chính xác tuyệt đối! Bé làm rất tốt.',
  },
  {
    id: 2,
    title: 'Màn 2: 2 Bước (Trí nhớ ngắn)',
    instruction:
      'Rừng đêm tối quá. Bé hãy mang Quả cầu pha lê thả vào Giếng Ma Thuật. Sau đó, mang Đũa phép đặt lên Bệ Đá Mặt Trăng nhé.',
    question:
      'Khu rừng đã sáng rực! Bé còn nhớ, Đũa phép sao băng đang nằm ở đâu không?',
    type: 'drag_and_speak',
    tasks: [
      { item: 'crystal', zone: 'well' },
      { item: 'wand', zone: 'altar' },
    ],
    speakTarget: [
      'trên bệ đá',
      'bệ đá mặt trăng',
      'ở bệ đá',
      'trên tế đàn',
      'bệ đá',
      'bể đá',
      'trên bể đá',
      'mặt trăng',
      'đá mặt trăng',
      'bệ',
      'bể',
      'đá',
      'tế đàn',
    ],
    items: ['wand', 'crystal', 'potion', 'book'],
    zones: [
      {
        id: 'altar',
        icon: 'MoonAltar',
        position: 'left-2 md:left-10 bottom-[22%] md:bottom-[25%]',
        size: 'w-[220px] h-[220px] md:w-[320px] md:h-[320px]',
        dropClasses: 'top-[-5%] left-[50%] -translate-x-1/2',
      },
      {
        id: 'well',
        icon: 'MagicWell',
        position: 'right-2 md:right-10 bottom-[22%] md:bottom-[25%]',
        size: 'w-[240px] h-[240px] md:w-[340px] md:h-[340px]',
        dropClasses: 'top-[30%] left-[50%] -translate-x-1/2',
      },
    ],
    successMsg: 'Quá giỏi! Trí nhớ 2 bước của bé thật đáng kinh ngạc.',
  },
  {
    id: 3,
    title: 'Màn 3: 3 Bước (Thử thách siêu phàm)',
    instruction:
      'Lắng nghe kỹ trình tự nhé: Dùng Đũa phép đặt lên Gốc Cây. Tiếp theo thả Lọ thuốc vào Giếng. Cuối cùng, đặt Cuốn sách lên Cây nấm.',
    question:
      'Phép thuật đã hoàn tất! Vậy Cuốn sách ma thuật hiện đang nằm ở đâu bé nhỉ?',
    type: 'drag_and_speak',
    tasks: [
      { item: 'wand', zone: 'tree' },
      { item: 'potion', zone: 'well' },
      { item: 'book', zone: 'mushroom' },
    ],
    speakTarget: [
      'trên đỉnh nấm',
      'trên cây nấm',
      'trên nấm khổng lồ',
      'ở trên nấm',
      'cây nấm',
      'trên nấm',
      'ở nấm',
      'nấm',
    ],
    items: ['wand', 'crystal', 'book', 'potion'],
    zones: [
      {
        id: 'tree',
        icon: 'AncientTree',
        position: 'left-0 md:left-10 bottom-[25%] md:bottom-[28%]',
        size: 'w-[180px] h-[180px] md:w-[280px] md:h-[280px]',
        dropClasses: 'bottom-[15%] left-[50%] -translate-x-1/2',
      },
      {
        id: 'well',
        icon: 'MagicWell',
        position: 'right-0 md:right-10 bottom-[25%] md:bottom-[28%]',
        size: 'w-[180px] h-[180px] md:w-[280px] md:h-[280px]',
        dropClasses: 'top-[30%] left-[50%] -translate-x-1/2',
      },
      {
        id: 'mushroom',
        icon: 'GiantMushroom',
        position: 'left-1/2 -translate-x-1/2 bottom-[48%] md:bottom-[55%]',
        size: 'w-[200px] h-[200px] md:w-[300px] md:h-[300px]',
        dropClasses: 'top-[15%] left-[50%] -translate-x-1/2',
      },
    ],
    successMsg: 'Hoàn hảo! Bé đã hoàn thành chuỗi 3 mệnh lệnh xuất sắc nhất!',
  },
];

// --- CÁC COMPONENT ĐỒ HỌA SIÊU TO KHỔNG LỒ (SVG) ---
const Icons = {
  // Items nhỏ (Bảo bối)
  Wand: () => (
    <svg
      viewBox="0 0 24 24"
      className="w-full h-full drop-shadow-[0_0_12px_rgba(251,191,36,0.9)]"
    >
      <path
        d="M3 21l10-10"
        stroke="#E879F9"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M12 8l3 3m-1.5-1.5l6-6M21 3l-2 2"
        stroke="#FDE047"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <polygon
        points="17.5,2 18.5,4.5 21,5.5 18.5,6.5 17.5,9 16.5,6.5 14,5.5 16.5,4.5"
        fill="#FDE047"
      />
    </svg>
  ),
  Potion: () => (
    <svg
      viewBox="0 0 24 24"
      className="w-full h-full drop-shadow-[0_0_12px_rgba(236,72,153,0.9)]"
    >
      <path
        d="M10 3h4v4l4 9v4a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-4l4-9V3z"
        fill="#EC4899"
        stroke="#9D174D"
        strokeWidth="1.5"
      />
      <rect x="11" y="2" width="2" height="3" fill="#FDE047" />
      <path
        d="M8 15c2 1 4-1 6 0"
        stroke="#FFF"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="10" cy="18" r="1.5" fill="#FFF" />
      <circle cx="14" cy="19" r="2" fill="#FFF" opacity="0.8" />
    </svg>
  ),
  Crystal: () => (
    <svg
      viewBox="0 0 24 24"
      className="w-full h-full drop-shadow-[0_0_15px_rgba(56,189,248,1)]"
    >
      <path d="M7 21h10v2H7z" fill="#334155" />
      <path d="M10 18h4l1 3H9l1-3z" fill="#475569" />
      <circle cx="12" cy="10" r="8" fill="#38BDF8" opacity="0.9" />
      <circle cx="10" cy="7" r="2.5" fill="#FFF" opacity="0.8" />
      <path
        d="M14 6a6 6 0 0 1 2 6"
        stroke="#FFF"
        strokeWidth="1.5"
        fill="none"
        opacity="0.6"
      />
    </svg>
  ),
  Book: () => (
    <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-xl">
      <rect x="4" y="4" width="16" height="16" rx="2" fill="#4C1D95" />
      <rect x="6" y="4" width="12" height="16" fill="#8B5CF6" />
      <polygon
        points="12,8 13.5,11 16.5,11 14,13 15,16 12,14 9,16 10,13 7.5,11 10.5,11"
        fill="#FBBF24"
      />
      <line x1="6" y1="4" x2="6" y2="20" stroke="#312E81" strokeWidth="2" />
    </svg>
  ),

  // Môi trường Siêu To (Landscape SVG - THÊM OVERFLOW VISIBLE)
  GiantMushroom: () => (
    <svg
      viewBox="0 0 100 100"
      className="w-full h-full drop-shadow-[0_15px_25px_rgba(217,70,239,0.4)]"
      style={{ overflow: 'visible' }}
    >
      <path
        d="M45 55 Q40 90 25 95 L75 95 Q60 90 55 55 Z"
        fill="#FEF08A"
        stroke="#CA8A04"
        strokeWidth="2"
      />
      <path
        d="M40 70 Q45 80 40 95 M60 65 Q55 85 60 95"
        stroke="#FDE047"
        strokeWidth="3"
        fill="none"
        opacity="0.6"
        strokeLinecap="round"
      />
      <path
        d="M5 55 Q50 -10 95 55 Q50 70 5 55 Z"
        fill="#D946EF"
        stroke="#86198F"
        strokeWidth="2"
      />
      <circle cx="30" cy="35" r="8" fill="#FBCFE8" />
      <circle cx="55" cy="25" r="10" fill="#FBCFE8" />
      <circle cx="75" cy="40" r="6" fill="#FBCFE8" />
      <circle cx="45" cy="45" r="5" fill="#FBCFE8" />
      <path d="M15 95 Q20 80 25 95 Z" fill="#F472B6" />
      <path d="M85 95 Q80 85 75 95 Z" fill="#F472B6" />
      <circle cx="50" cy="15" r="2" fill="#FFF" className="animate-pulse" />
      <circle cx="20" cy="40" r="1.5" fill="#FFF" className="animate-ping" />
    </svg>
  ),
  AncientTree: () => (
    <svg
      viewBox="0 0 100 100"
      className="w-full h-full drop-shadow-[0_20px_30px_rgba(6,95,70,0.5)]"
      style={{ overflow: 'visible' }}
    >
      <path
        d="M45 95 Q20 90 10 95 L90 95 Q80 90 55 95 L52 40 L48 40 Z"
        fill="#451A03"
      />
      <path
        d="M48 40 Q30 30 15 35 M52 40 Q70 20 85 30 M50 40 L50 15"
        stroke="#451A03"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M48 60 Q40 80 40 95 M52 50 Q60 70 60 95"
        stroke="#78350F"
        strokeWidth="3"
        fill="none"
      />
      <circle cx="30" cy="35" r="25" fill="#065F46" />
      <circle cx="70" cy="35" r="25" fill="#065F46" />
      <circle cx="50" cy="20" r="30" fill="#047857" />
      <circle cx="40" cy="15" r="18" fill="#059669" />
      <circle cx="60" cy="15" r="18" fill="#059669" />
      <path
        d="M25 35 Q20 60 25 70 M75 35 Q80 55 75 65"
        stroke="#10B981"
        strokeWidth="3"
        fill="none"
        strokeDasharray="6 4"
      />
      <circle
        cx="50"
        cy="45"
        r="2.5"
        fill="#FDE047"
        className="animate-pulse"
      />
      <circle cx="30" cy="55" r="2" fill="#FDE047" className="animate-ping" />
      <circle
        cx="70"
        cy="50"
        r="2.5"
        fill="#FDE047"
        className="animate-pulse"
      />
    </svg>
  ),
  MagicWell: () => (
    <svg
      viewBox="0 0 100 100"
      className="w-full h-full drop-shadow-[0_15px_30px_rgba(6,182,212,0.6)]"
      style={{ overflow: 'visible' }}
    >
      <path d="M20 75 L80 75 L70 95 L30 95 Z" fill="#334155" />
      <path
        d="M25 60 L75 60 L80 75 L20 75 Z"
        fill="#475569"
        stroke="#1E293B"
        strokeWidth="2"
      />
      <path
        d="M30 45 L70 45 L75 60 L25 60 Z"
        fill="#64748B"
        stroke="#1E293B"
        strokeWidth="2"
      />
      <path
        d="M35 60 L35 75 M50 60 L50 75 M65 60 L65 75 M40 75 L40 95 M60 75 L60 95"
        stroke="#1E293B"
        strokeWidth="2"
        fill="none"
      />
      <ellipse cx="50" cy="45" rx="22" ry="10" fill="#0F172A" />
      <ellipse
        cx="50"
        cy="45"
        rx="18"
        ry="7"
        fill="#22D3EE"
        className="animate-[pulse_2s_infinite]"
      />
      <path
        d="M35 45 Q50 -20 65 45 Z"
        fill="url(#magicGlow)"
        opacity="0.6"
        className="animate-pulse"
      />
      <defs>
        <linearGradient id="magicGlow" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#67E8F9" stopOpacity="1" />
          <stop offset="100%" stopColor="#818CF8" stopOpacity="0" />
        </linearGradient>
      </defs>
      <text
        x="45"
        y="30"
        fill="#C084FC"
        fontSize="14"
        className="animate-bounce"
        style={{ textShadow: '0 0 10px #D8B4FE' }}
      >
        ✨
      </text>
      <circle cx="50" cy="20" r="3" fill="#FFF" className="animate-ping" />
    </svg>
  ),
  MoonAltar: () => (
    <svg
      viewBox="0 0 100 100"
      className="w-full h-full drop-shadow-[0_15px_30px_rgba(168,85,247,0.7)]"
      style={{ overflow: 'visible' }}
    >
      <path d="M35 95 L65 95 L55 55 L45 55 Z" fill="#1E293B" />
      <path
        d="M30 55 L70 55 L75 45 L25 45 Z"
        fill="#334155"
        stroke="#0F172A"
        strokeWidth="2"
      />
      <path
        d="M20 45 L80 45 L75 35 L25 35 Z"
        fill="#475569"
        stroke="#0F172A"
        strokeWidth="2"
      />
      <ellipse cx="50" cy="35" rx="25" ry="8" fill="#64748B" />
      <circle
        cx="50"
        cy="20"
        r="18"
        fill="#FEF08A"
        className="animate-[float_4s_ease-in-out_infinite]"
      />
      <circle
        cx="56"
        cy="14"
        r="18"
        fill="#1E1B4B"
        className="animate-[float_4s_ease-in-out_infinite]"
      />
      <path
        d="M40 20 Q50 50 60 20"
        stroke="#C084FC"
        strokeWidth="3"
        fill="none"
        className="animate-pulse"
        strokeLinecap="round"
      />
      <circle
        cx="50"
        cy="45"
        r="15"
        fill="#A855F7"
        opacity="0.4"
        className="animate-ping"
      />
      <circle cx="20" cy="20" r="2" fill="#E879F9" className="animate-pulse" />
      <circle
        cx="80"
        cy="25"
        r="2.5"
        fill="#E879F9"
        className="animate-bounce"
      />
    </svg>
  ),

  Owl: () => (
    <svg
      viewBox="0 0 24 24"
      className="w-32 h-32 mx-auto drop-shadow-xl animate-[bounce_3s_infinite]"
    >
      <path
        d="M12 4c-4.4 0-8 3.6-8 8v6c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2v-6c0-4.4-3.6-8-8-8z"
        fill="#6D28D9"
      />
      <path
        d="M8 10a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm8 0a3 3 0 1 1 0 6 3 3 0 0 1 0-6z"
        fill="#FFF"
      />
      <circle cx="8" cy="13" r="1.5" fill="#0F172A" />
      <circle cx="16" cy="13" r="1.5" fill="#0F172A" />
      <path d="M12 16l1.5 2h-3z" fill="#F59E0B" />
      <path d="M5 5l6-3 6 3" fill="#A78BFA" opacity="0.8" />
    </svg>
  ),
  Chest: () => (
    <svg
      viewBox="0 0 24 24"
      className="w-40 h-40 mx-auto drop-shadow-[0_0_40px_rgba(251,191,36,0.9)] animate-bounce"
    >
      <path d="M3 10h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V10z" fill="#86198F" />
      <path d="M3 10c0-3.3 3.6-6 9-6s9 2.7 9 6H3z" fill="#C026D3" />
      <rect x="10" y="8" width="4" height="5" rx="1" fill="#FBBF24" />
      <path
        d="M3 10h18M12 13v3"
        stroke="#FEF08A"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  ),
};

// --- COMPONENT HIỆU ỨNG ĐOM ĐÓM ---
const Fireflies = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
    {[...Array(20)].map((_, i) => (
      <div
        key={i}
        className="absolute w-2 h-2 bg-yellow-300 rounded-full blur-[2px] opacity-70 animate-[pulse_3s_ease-in-out_infinite]"
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          animationDuration: `${2 + Math.random() * 4}s`,
          animationDelay: `${Math.random() * 3}s`,
          transform: `scale(${0.5 + Math.random()})`,
        }}
      />
    ))}
  </div>
);

export default function App() {
  const [started, setStarted] = useState(false);
  const [currentLevelIdx, setCurrentLevelIdx] = useState(0);
  const [gameState, setGameState] = useState('playing'); // playing, speaking, success, game_over
  const [score, setScore] = useState(0);

  // Drag & Drop State (DOM Manipulation 60fps)
  const [draggedItem, setDraggedItem] = useState(null);
  const activeDragRef = useRef(null);
  const [dropSuccessItems, setDropSuccessItems] = useState([]); // Chuyển thành mảng lưu các bước đã làm

  // STT State
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const recognitionRef = useRef(null);

  const level = LEVELS[currentLevelIdx];
  const zoneRefs = useRef({});

  // Khởi tạo Nhận diện giọng nói
  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.lang = 'vi-VN';
      recognitionRef.current.interimResults = false;

      recognitionRef.current.onresult = (event) => {
        const result = event.results[event.resultIndex][0].transcript;
        setTranscript(result);
        checkSpeech(result);
      };

      recognitionRef.current.onerror = (event) => {
        setIsListening(false);
        if (event.error === 'no-speech')
          speak('Cú chưa nghe rõ. Bé bấm Micro và nói lại to lên nhé!');
      };

      recognitionRef.current.onend = () => setIsListening(false);
    }
  }, [currentLevelIdx]);

  // Đọc lệnh ban đầu
  useEffect(() => {
    if (started && gameState === 'playing') {
      speak(level.instruction);
    }
  }, [currentLevelIdx, started, gameState]);

  const handleStart = async () => {
    playTone(0, 'sine', 0.01);
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: true,
        });
        stream.getTracks().forEach((track) => track.stop());
      }
    } catch (e) {
      console.warn('Mic auth skipped');
    }
    setStarted(true);
  };

  // --- LOGIC KÉO THẢ TỐI ƯU ---
  const handlePointerDown = (e, item) => {
    if (gameState !== 'playing') return;
    setDraggedItem(item);
    e.target.setPointerCapture(e.pointerId);

    const el = e.currentTarget;
    el.style.position = 'fixed';
    el.style.zIndex = '50';
    el.style.left = `${e.clientX - 48}px`; // Căn giữa ngón tay (w-24 = 96px)
    el.style.top = `${e.clientY - 48}px`;
    activeDragRef.current = el;
  };

  const handlePointerMove = (e) => {
    if (activeDragRef.current && draggedItem) {
      activeDragRef.current.style.left = `${e.clientX - 48}px`;
      activeDragRef.current.style.top = `${e.clientY - 48}px`;
    }
  };

  const handlePointerUp = (e, item) => {
    if (!draggedItem) return;
    e.target.releasePointerCapture(e.pointerId);

    // Reset style
    if (activeDragRef.current) {
      activeDragRef.current.style.position = '';
      activeDragRef.current.style.zIndex = '';
      activeDragRef.current.style.left = '';
      activeDragRef.current.style.top = '';
      activeDragRef.current = null;
    }
    setDraggedItem(null);

    let droppedZoneId = null;
    const itemX = e.clientX;
    const itemY = e.clientY;

    for (const [zoneId, ref] of Object.entries(zoneRefs.current)) {
      if (ref) {
        const rect = ref.getBoundingClientRect();
        if (
          itemX >= rect.left &&
          itemX <= rect.right &&
          itemY >= rect.top &&
          itemY <= rect.bottom
        ) {
          droppedZoneId = zoneId;
          break;
        }
      }
    }

    // Kiểm tra thao tác với yêu cầu hiện tại của chuỗi nhiều bước
    const currentTaskIdx = dropSuccessItems.length;
    const currentTask = level.tasks[currentTaskIdx];

    if (droppedZoneId) {
      if (item === currentTask.item && droppedZoneId === currentTask.zone) {
        // Nếu đúng 1 bước
        const newSuccess = [...dropSuccessItems, item];
        setDropSuccessItems(newSuccess);

        if (newSuccess.length === level.tasks.length) {
          // Hoàn thành TOÀN BỘ chuỗi lệnh
          setGameState('speaking');
          playTing();
          setTimeout(() => speak(level.question), 500);
        } else {
          // Thành công 1 bước nhỏ (Phát âm thanh khuyến khích)
          playTone(600, 'sine', 0.1);
          setTimeout(() => playTone(800, 'sine', 0.15), 100);
        }
      } else {
        playBoing();
        speak(
          'Chưa đúng yêu cầu hoặc sai thứ tự rồi. Bé hãy nhớ làm theo đúng lời dặn nhé!'
        );
      }
    } else {
      playBoing();
    }
  };

  // --- LOGIC NHẬN DIỆN GIỌNG NÓI ---
  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      setTranscript('');
      recognitionRef.current?.start();
      setIsListening(true);
    }
  };

  const checkSpeech = (text) => {
    const normalizedText = text.toLowerCase().replace(/[.,!?;:]/g, '');
    const isMatch = level.speakTarget.some((target) =>
      normalizedText.includes(target)
    );

    if (isMatch) {
      playMagic();
      setScore((s) => s + 20);
      setGameState('success');
      speak(level.successMsg);
    } else {
      playBoing();
      speak(
        `Cú nghe thành '${text}'. Bé hãy nhớ lại vị trí và nói rõ lại nhé!`
      );
    }
  };

  const nextLevel = () => {
    if (currentLevelIdx < LEVELS.length - 1) {
      setCurrentLevelIdx((c) => c + 1);
      setGameState('playing');
      setDropSuccessItems([]); // Reset lại mảng
      setTranscript('');
    } else {
      setGameState('game_over');
      playMagic();
      setTimeout(playMagic, 600);
    }
  };

  // --- MÀN HÌNH BẮT ĐẦU ---
  if (!started) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-slate-900 flex flex-col items-center justify-center p-6 font-sans relative overflow-hidden">
        <Fireflies />
        <div className="bg-white/10 backdrop-blur-2xl border border-white/20 p-10 rounded-[3rem] shadow-2xl max-w-md w-full text-center z-10">
          <Icons.Owl />
          <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-300 to-cyan-300 mt-6 mb-4 drop-shadow-md">
            Khu Rừng Cổ Tích ✨
          </h1>
          <p className="text-purple-100 mb-10 text-lg font-medium leading-relaxed opacity-90">
            Giúp Cú Thông Thái cất giữ bảo bối vào những cảnh quan khổng lồ
            trong rừng nhé!
          </p>
          <button
            onClick={handleStart}
            className="w-full bg-gradient-to-r from-pink-500 to-violet-500 hover:from-pink-400 hover:to-violet-400 text-white font-black py-5 rounded-3xl shadow-[0_8px_0_#4C1D95] active:shadow-[0_0px_0_#4C1D95] active:translate-y-[8px] transition-all text-2xl tracking-wide border-2 border-white/20"
          >
            VÀO RỪNG NGAY!
          </button>
        </div>
      </div>
    );
  }

  // --- MÀN HÌNH CHƠI CHÍNH ---
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-950 via-purple-900 to-emerald-950 p-4 font-sans overflow-hidden flex flex-col touch-none relative">
      <Fireflies />

      {/* Header Panel */}
      <div className="bg-black/20 backdrop-blur-md rounded-3xl p-4 flex justify-between items-center shadow-lg border border-white/10 z-10">
        <div className="flex items-center gap-4">
          <div className="bg-fuchsia-500/20 border border-fuchsia-400/30 text-fuchsia-100 font-bold px-5 py-2.5 rounded-2xl shadow-inner text-lg">
            {level.title}
          </div>
          <button
            onClick={() =>
              speak(
                gameState === 'playing' ? level.instruction : level.question
              )
            }
            className="w-12 h-12 bg-white/10 border border-white/20 text-white rounded-full flex items-center justify-center hover:bg-white/20 active:scale-95 transition-all shadow-md"
          >
            <span className="text-2xl">🔊</span>
          </button>
        </div>
        <div className="bg-black/30 px-5 py-2.5 rounded-2xl border border-yellow-500/30 flex items-center gap-2 font-black text-2xl text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.6)]">
          ⭐ {score}
        </div>
      </div>

      {/* Play Area (Rừng) */}
      <div className="flex-1 relative mt-4">
        {/* Mặt đất (Ground) bo tròn dưới cùng */}
        <div className="absolute bottom-24 left-[-20%] right-[-20%] h-80 bg-gradient-to-t from-emerald-950 to-emerald-900/60 rounded-[100%] blur-[2px] pointer-events-none border-t-[4px] border-emerald-800/30"></div>

        {/* Bố trí các vùng Drop Zones (Cảnh quan Siêu to) */}
        <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
          {level.zones.map((zone) => {
            const IconComponent = Icons[zone.icon];

            // Tìm xem có item nào trong chuỗi lệnh đã được thả vào zone này chưa
            const droppedTask = level.tasks.find(
              (t) => t.zone === zone.id && dropSuccessItems.includes(t.item)
            );

            return (
              <div
                key={zone.id}
                ref={(el) => (zoneRefs.current[zone.id] = el)}
                className={`absolute ${zone.position} ${zone.size} pointer-events-auto flex flex-col items-center group origin-bottom`}
              >
                {/* SVG Cảnh quan */}
                <div className="w-full h-full transition-transform duration-500 group-hover:scale-105">
                  <IconComponent />
                </div>

                {/* Vòng sáng định vị (Phát sáng nếu vật đang kéo đúng là mục tiêu tiếp theo) */}
                <div
                  className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-[4px] border-dashed border-cyan-400 rounded-full bg-cyan-400/10 transition-all duration-300 pointer-events-none
                  ${
                    draggedItem &&
                    level.tasks[dropSuccessItems.length]?.item ===
                      draggedItem &&
                    level.tasks[dropSuccessItems.length]?.zone === zone.id
                      ? 'opacity-100 animate-[spin_4s_linear_infinite] w-[60%] h-[60%]'
                      : 'opacity-0 w-[40%] h-[40%]'
                  }
                `}
                ></div>

                {/* Vật phẩm khi đặt thành công */}
                {droppedTask && (
                  <div
                    className={`absolute w-16 h-16 md:w-20 md:h-20 transition-all duration-500 drop-shadow-[0_0_30px_rgba(255,255,255,1)] animate-[bounce_2s_infinite] z-20
                    ${zone.dropClasses}
                  `}
                  >
                    {React.createElement(
                      Icons[
                        droppedTask.item.charAt(0).toUpperCase() +
                          droppedTask.item.slice(1)
                      ]
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Khay Hành Trang (Inventory Tray) */}
        <div className="absolute bottom-4 left-2 right-2 md:left-4 md:right-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl h-36 flex items-center justify-center gap-3 md:gap-6 z-20 shadow-[0_-5px_25px_rgba(0,0,0,0.3)] px-2 md:px-6 overflow-hidden">
          {level.items.map((item) => {
            // Ẩn vật phẩm đã thả thành công
            if (dropSuccessItems.includes(item)) return null;

            const IconComponent =
              Icons[item.charAt(0).toUpperCase() + item.slice(1)];
            const isDragging = draggedItem === item;

            return (
              <div
                key={item}
                className={`w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-indigo-800/80 to-purple-900/80 rounded-2xl shadow-xl border-2 border-indigo-400/30 flex items-center justify-center cursor-grab active:cursor-grabbing p-3 md:p-4 touch-none transition-all duration-200 shrink-0
                  ${
                    isDragging
                      ? 'scale-125 shadow-[0_0_40px_rgba(167,139,250,0.8)] opacity-95 !border-purple-300'
                      : 'hover:-translate-y-4 hover:shadow-2xl hover:border-purple-400/60 animate-[float_3s_ease-in-out_infinite]'
                  }
                `}
                style={
                  !isDragging ? { animationDelay: `${Math.random()}s` } : {}
                }
                onPointerDown={(e) => handlePointerDown(e, item)}
                onPointerMove={handlePointerMove}
                onPointerUp={(e) => handlePointerUp(e, item)}
                onPointerCancel={(e) => handlePointerUp(e, item)}
              >
                <IconComponent />
              </div>
            );
          })}
        </div>

        {/* Cửa sổ Yêu cầu nói (Sau khi kéo thả đúng) */}
        {gameState === 'speaking' && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-30 flex flex-col items-center justify-center p-4 animate-in fade-in duration-300">
            <div className="bg-gradient-to-b from-indigo-900 to-slate-900 border-2 border-cyan-400/50 p-8 rounded-[3rem] shadow-[0_0_50px_rgba(34,211,238,0.3)] text-center max-w-sm w-full relative">
              <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 w-24 h-24 bg-cyan-400 rounded-full blur-[40px] opacity-40 pointer-events-none"></div>

              <h3 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-200 mb-6 drop-shadow-md">
                Bảo bối ở đâu?
              </h3>

              <button
                onClick={toggleListening}
                className={`w-32 h-32 rounded-full mx-auto flex items-center justify-center text-6xl transition-all duration-300 border-[6px]
                  ${
                    isListening
                      ? 'bg-rose-500 border-rose-300 animate-pulse scale-110 shadow-[0_0_50px_rgba(244,63,94,0.8)]'
                      : 'bg-gradient-to-br from-pink-400 to-rose-600 border-rose-300/40 shadow-2xl hover:scale-105'
                  }`}
              >
                🎤
              </button>

              <div className="mt-8 bg-black/30 rounded-2xl p-4 border border-white/10 min-h-[80px] flex items-center justify-center">
                {transcript ? (
                  <p className="text-2xl text-cyan-300 font-bold">
                    "{transcript}"
                  </p>
                ) : (
                  <p className="text-indigo-200 font-medium text-lg">
                    {isListening
                      ? 'Cú đang nghe bé nói đây...'
                      : 'Bấm Micro và trả lời nhé!'}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Màn hình Chúc mừng */}
        {gameState === 'success' && (
          <div className="absolute inset-0 bg-emerald-950/80 backdrop-blur-md z-40 flex flex-col items-center justify-center p-6 animate-in zoom-in duration-300">
            <div className="w-48 h-48 bg-yellow-400 rounded-full blur-[60px] absolute opacity-50 animate-pulse"></div>
            <div className="text-8xl mb-8 animate-bounce relative z-10 drop-shadow-[0_0_20px_rgba(255,255,255,0.8)]">
              🌟
            </div>
            <h2 className="text-5xl font-black text-white mb-6 drop-shadow-lg text-center leading-tight">
              Chính Xác!
            </h2>
            <p className="text-2xl text-emerald-100 font-medium mb-12 text-center max-w-sm">
              "{level.successMsg}"
            </p>
            <button
              onClick={nextLevel}
              className="relative z-10 bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-300 hover:to-orange-400 text-orange-950 font-black py-5 px-14 rounded-[2rem] shadow-[0_8px_0_#B45309] active:shadow-[0_0px_0_#B45309] active:translate-y-[8px] transition-all text-3xl uppercase tracking-widest border-2 border-yellow-200/50"
            >
              Tiếp Tục
            </button>
          </div>
        )}

        {/* Màn hình Kết thúc */}
        {gameState === 'game_over' && (
          <div className="absolute inset-0 bg-gradient-to-b from-indigo-950 to-purple-950 z-50 flex flex-col items-center justify-center p-6 text-center">
            <Fireflies />
            <div className="relative mb-8">
              <div className="absolute inset-0 bg-fuchsia-500 blur-[80px] opacity-40 animate-pulse"></div>
              <Icons.Chest />
            </div>
            <h1 className="text-5xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-100 drop-shadow-lg">
              Chiến Thắng!
            </h1>
            <p className="text-xl font-medium mb-10 text-purple-200 max-w-md">
              Bé đã giúp Cú Thông Thái cất gọn gàng mọi bảo bối. Trí nhớ của bé
              thật tuyệt vời!
            </p>

            <div className="bg-white/10 backdrop-blur-md px-10 py-5 rounded-3xl font-black text-4xl mb-12 border border-white/20 text-yellow-400 shadow-[inset_0_0_20px_rgba(255,255,255,0.1)]">
              Tổng điểm: {score} ⭐
            </div>

            <button
              onClick={() => {
                setCurrentLevelIdx(0);
                setScore(0);
                setGameState('playing');
                setDropSuccessItems([]); // Khôi phục mảng
                setStarted(false);
              }}
              className="bg-white text-purple-900 font-black py-5 px-12 rounded-[2rem] shadow-[0_8px_0_#D8B4FE] active:shadow-[0_0px_0_#D8B4FE] active:translate-y-[8px] transition-all text-2xl uppercase tracking-wide"
            >
              Chơi Lại Từ Đầu
            </button>
          </div>
        )}
      </div>

      {/* Khai báo keyframes cho hiệu ứng lơ lửng - Đã sửa lỗi React DOM */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `,
        }}
      />
    </div>
  );
}
