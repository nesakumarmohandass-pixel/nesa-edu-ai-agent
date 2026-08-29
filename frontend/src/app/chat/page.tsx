'use client';

import { useState, useRef, useEffect, useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Link from 'next/link';
import { API_URL } from '@/lib/api';
import { COMPLETE_PAN_INDIA_CURRICULUM, getAvailableCurriculum } from '@/lib/curriculum_data';

const indianBoards = [
  'CBSE',
  'ICSE / ISC',
  'Tamil Nadu State Board',
  'Maharashtra State Board',
  'Karnataka State Board',
  'Andhra Pradesh State Board',
  'Telangana State Board',
  'Kerala State Board',
  'Gujarat State Board',
  'Uttar Pradesh State Board',
  'Rajasthan State Board',
  'Bihar State Board',
  'West Bengal State Board',
  'NIOS (National Open)',
  'IB / Cambridge'
];

const indianLanguages = [
  'English',
  'Hindi (हिंदी)',
  'Tamil (தமிழ்)',
  'Marathi (मराठी)',
  'Kannada (ಕನ್ನಡ)',
  'Telugu (తెలుగు)',
  'Malayalam (മലയാളം)',
  'Bengali (বাংলা)',
  'Gujarati (ગુજરાતી)',
  'Sanskrit (संस्कृतम्)'
];

const engines = [
  { key: 'general', name: 'General AI Co-Pilot', icon: '💬', category: 'General', desc: 'Conversational assistant' },
  { key: 'lesson', name: '5E Lesson Plan', icon: '📘', category: 'PLAN & TEACH', desc: 'Construct engaging 5E lessons' },
  { key: 'unit', name: 'Unit / Weekly Plan', icon: '🗓️', category: 'PLAN & TEACH', desc: '6-period pacing plan' },
  { key: 'annual', name: 'Annual Curriculum Map', icon: '📅', category: 'PLAN & TEACH', desc: 'Full-year syllabus roadmap' },
  { key: 'story', name: 'Story Hook & Real-life', icon: '📖', category: 'PLAN & TEACH', desc: 'Relatable context & stories' },
  { key: 'slides', name: 'Slide Deck Outline', icon: '🖥️', category: 'PLAN & TEACH', desc: 'Presentation structure' },
  { key: 'ppt', name: 'Professional PPT', icon: '🎨', category: 'PLAN & TEACH', desc: 'Slide layouts and notes' },
  { key: 'conceptmap', name: 'Concept Map', icon: '🕸️', category: 'PLAN & TEACH', desc: 'Knowledge dependency graph' },
  { key: 'worksheet', name: 'Worksheet Generator', icon: '📝', category: 'CREATE & ENGAGE', desc: '3-Tier · Differentiated · Printable' },
  { key: 'canvas', name: 'Interactive App', icon: '🎮', category: 'CREATE & ENGAGE', desc: 'Gamified learning experiences' },
  { key: 'sim3d', name: '3D Simulation', icon: '🧊', category: 'CREATE & ENGAGE', desc: 'Three.js 3D physics models' },
  { key: 'hots', name: 'HOTS Question Bank', icon: '🧠', category: 'CREATE & ENGAGE', desc: 'Higher Order Thinking Questions' },
  { key: 'tutor', name: 'Socratic Tutor', icon: '🎓', category: 'CREATE & ENGAGE', desc: 'Guided step-by-step thinking' },
  { key: 'emerging', name: 'Emerging Learner', icon: '🌱', category: 'CREATE & ENGAGE', desc: 'Scaffolded pacing & support' },
  { key: 'accelerated', name: 'Accelerated Enrichment', icon: '🚀', category: 'CREATE & ENGAGE', desc: 'Olympiad extension challenges' },
  { key: 'inclusive', name: 'Divyangjan Support', icon: '♿', category: 'CREATE & ENGAGE', desc: 'Inclusive UDL adaptations' },
  { key: 'image', name: 'Visual Diagram & Photo', icon: '🎨', category: 'CREATE & ENGAGE', desc: 'Labeled SVG diagrams & Photos' },
  { key: 'video', name: 'Video Storyboard', icon: '🎬', category: 'CREATE & ENGAGE', desc: '60-sec video reel scripts' },
  { key: 'games', name: 'Games & Activities', icon: '🧩', category: 'CREATE & ENGAGE', desc: 'Match-up, quiz, role-play' },
  { key: 'project', name: 'Project-Based Learning', icon: '🔧', category: 'CREATE & ENGAGE', desc: 'Hands-on NEP 2020 projects' },
  { key: 'lab', name: 'Lab & Experiment', icon: '🔬', category: 'CREATE & ENGAGE', desc: 'Safety and observation guide' },
  { key: 'testpaper', name: 'Test Paper Blueprint', icon: '📋', category: 'PRACTICE & ASSESS', desc: 'Board-pattern test blueprint' },
  { key: 'revision', name: 'Revision One-Pager', icon: '🗂️', category: 'PRACTICE & ASSESS', desc: 'Formula cheat sheets' },
  { key: 'examstrategy', name: 'Exam Strategy', icon: '🎯', category: 'PRACTICE & ASSESS', desc: 'Weightage and scoring tips' },
  { key: 'hpc', name: 'Holistic Progress Card', icon: '📊', category: 'PRACTICE & ASSESS', desc: 'PARAKH 360-degree rubric' },
  { key: 'fln', name: 'Foundational Literacy', icon: '🔤', category: 'SUPPORT & INCLUSION', desc: 'NIPUN Bharat activities' },
  { key: 'parent', name: 'Parent Connect', icon: '👨‍👩‍👧', category: 'CONNECT', desc: 'Home reinforcement notes' },
  { key: 'ptm', name: 'PTM Prep', icon: '🗣️', category: 'CONNECT', desc: 'Parent meeting talking points' },
  { key: 'studyplan', name: 'Smart Study Planner', icon: '📆', category: 'STUDENT TOOLS', desc: 'Spaced repetition schedule' },
  { key: 'notebooklm', name: 'NotebookLM Studio', icon: '🎧', category: 'CREATE & ENGAGE', desc: 'Audio podcast scripts' }
];

const categories = ['PLAN & TEACH', 'CREATE & ENGAGE', 'PRACTICE & ASSESS', 'SUPPORT & INCLUSION', 'CONNECT', 'STUDENT TOOLS'];

type Message = {
  role: 'user' | 'agent';
  content: string;
  engineUsed?: string;
  feedback?: 'like' | 'dislike';
};

export default function ChatPage() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [userRole, setUserRole] = useState<'teacher' | 'student'>('teacher');
  const [currentEngineKey, setCurrentEngineKey] = useState('general');
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [sessionId, setSessionId] = useState(() => 'sess_' + Math.random().toString(36).substring(2, 9));
  const [isListening, setIsListening] = useState(false);
  const [isSpeakingIndex, setIsSpeakingIndex] = useState<number | null>(null);
  const [fontSize, setFontSize] = useState<'normal' | 'large'>('normal');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Simulation player modal state
  const [simulationCode, setSimulationCode] = useState<string | null>(null);

  // Authentic Pan-India State
  const [selectedBoard, setSelectedBoard] = useState('CBSE');
  const [selectedGrade, setSelectedGrade] = useState('8');
  const [selectedSubject, setSelectedSubject] = useState('Science');
  const [isCustomSubject, setIsCustomSubject] = useState(false);
  const [customSubjectText, setCustomSubjectText] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('9. Friction');
  const [customTopicText, setCustomTopicText] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('English');

  // Dynamically compute authentic subjects & stage for currently selected board & grade
  const curriculumInfo = useMemo(() => {
    return getAvailableCurriculum(selectedBoard, selectedGrade);
  }, [selectedBoard, selectedGrade]);

  const availableSubjects = curriculumInfo.subjects;
  const currentStage = curriculumInfo.stage;

  // Auto-sync subject when grade/board changes
  useEffect(() => {
    if (availableSubjects.length > 0 && !isCustomSubject) {
      const exists = availableSubjects.some(s => s.name === selectedSubject);
      if (!exists) {
        setSelectedSubject(availableSubjects[0].name);
      }
    }
  }, [availableSubjects, selectedSubject, isCustomSubject]);

  // Current Subject Chapters / Topics
  const currentSubjectObj = availableSubjects.find(s => s.name === selectedSubject);
  const availableChapters = currentSubjectObj ? currentSubjectObj.chapters : [];

  useEffect(() => {
    if (availableChapters.length > 0) {
      const exists = availableChapters.includes(selectedTopic);
      if (!exists) {
        setSelectedTopic(availableChapters[0]);
      }
    }
  }, [availableChapters, selectedTopic]);

  const activeSubjectDisplay = isCustomSubject ? (customSubjectText || 'Custom Subject') : selectedSubject;
  const activeTopicDisplay = selectedTopic === '__custom__' ? customTopicText : (selectedTopic || customTopicText);

  // Clean formatted context summary (e.g. "CBSE • Class 8 • Science • Friction")
  const cleanContextTag = useMemo(() => {
    const cleanSub = activeSubjectDisplay.replace(/\s*\(.*?\)\s*/g, '').trim();
    const cleanTop = activeTopicDisplay.replace(/^\d+\.\s*/, '').trim();
    return `${selectedBoard} • Class ${selectedGrade} • ${cleanSub}${cleanTop ? ` • ${cleanTop}` : ''}`;
  }, [selectedBoard, selectedGrade, activeSubjectDisplay, activeTopicDisplay]);

  const currentEngine = engines.find(e => e.key === currentEngineKey) || engines[0];
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleNewChat = () => {
    setMessages([]);
    setInput('');
    setSessionId('sess_' + Math.random().toString(36).substring(2, 9));
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const downloadFile = (content: string, extension: 'md' | 'txt') => {
    const filename = `NESA_${selectedBoard}_Class${selectedGrade}_${activeSubjectDisplay.replace(/[^a-zA-Z0-9]/g, '_')}_${Date.now()}.${extension}`;
    const blob = new Blob([content], { type: extension === 'md' ? 'text/markdown' : 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const speakText = (text: string, index: number) => {
    if (!('speechSynthesis' in window)) {
      alert('Text-to-speech is not supported in this browser.');
      return;
    }

    if (isSpeakingIndex === index) {
      window.speechSynthesis.cancel();
      setIsSpeakingIndex(null);
      return;
    }

    window.speechSynthesis.cancel();
    const cleanText = text.replace(/[*#_`~\[\]]/g, '').replace(/<[^>]*>/g, '').substring(0, 1500);
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 0.95;
    utterance.pitch = 1.0;
    utterance.lang = selectedLanguage === 'Tamil (தமிழ்)' ? 'ta-IN' : selectedLanguage === 'Hindi (हिंदी)' ? 'hi-IN' : 'en-IN';

    utterance.onend = () => setIsSpeakingIndex(null);
    utterance.onerror = () => setIsSpeakingIndex(null);

    setIsSpeakingIndex(index);
    window.speechSynthesis.speak(utterance);
  };

  const handleFeedback = (index: number, type: 'like' | 'dislike') => {
    setMessages(prev => {
      const updated = [...prev];
      if (updated[index]) {
        updated[index].feedback = type;
      }
      return updated;
    });
  };

  const extractHtmlSimulation = (content: string): string | null => {
    const match = content.match(/```html([\s\S]*?)```/i);
    if (match && match[1]) return match[1].trim();
    if (content.includes('<!DOCTYPE html>') || content.includes('<canvas') || content.includes('<svg')) {
      const start = content.indexOf('<');
      const end = content.lastIndexOf('>') + 1;
      if (start >= 0 && end > start) return content.substring(start, end);
    }
    return null;
  };

  const printDocument = (content: string) => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>NESA EDU Document - ${cleanContextTag}</title>
            <style>
              body { font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.6; padding: 40px; color: #111; }
              h1, h2, h3 { color: #0f172a; }
              table { width: 100%; border-collapse: collapse; margin: 16px 0; }
              th, td { border: 1px solid #cbd5e1; padding: 8px 12px; text-align: left; }
              th { background: #f1f5f9; font-weight: bold; }
              img { max-width: 100%; border-radius: 8px; margin: 12px 0; }
              pre, code { background: #f8fafc; padding: 4px 8px; border-radius: 4px; font-family: monospace; }
              @media print { button { display: none; } }
            </style>
          </head>
          <body>
            <div style="border-bottom: 2px solid #0f172a; padding-bottom: 12px; margin-bottom: 20px;">
              <h2>🏫 NESA EDU AI — Official Teaching Document</h2>
              <p><strong>${cleanContextTag}</strong></p>
              <p style="font-size:12px; color:#64748b;">${currentStage} · Language: ${selectedLanguage} · Powered by Google Gemini 3.5</p>
            </div>
            <div>${content.replace(/\n/g, '<br/>')}</div>
            <script>window.print();</script>
          </body>
        </html>
      `);
      printWindow.document.close();
    }
  };

  const toggleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Voice dictation is supported in Google Chrome & Microsoft Edge browsers.');
      return;
    }
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = selectedLanguage === 'Tamil (தமிழ்)' ? 'ta-IN' : selectedLanguage === 'Hindi (हिंदी)' ? 'hi-IN' : 'en-IN';

    if (!isListening) {
      recognition.start();
      setIsListening(true);
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(prev => prev ? `${prev} ${transcript}` : transcript);
        setIsListening(false);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);
    } else {
      recognition.stop();
      setIsListening(false);
    }
  };

  const handleSend = async (customMessage?: string, forceEngineKey?: string) => {
    const activeEngineKey = forceEngineKey || currentEngineKey;
    let textToSend = (customMessage || input).trim();
    
    if (!textToSend) {
      const activeEngineObj = engines.find(e => e.key === activeEngineKey) || currentEngine;
      textToSend = `Generate ${activeEngineObj.name} for ${cleanContextTag} in ${selectedLanguage}`;
    }

    if (isLoading) return;

    const currentHistory = [...messages];
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: textToSend, engineUsed: activeEngineKey }]);
    setIsLoading(true);

    try {
      setMessages(prev => [...prev, { role: 'agent', content: '', engineUsed: activeEngineKey }]);

      const response = await fetch(`${API_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          engine_key: activeEngineKey,
          message: textToSend,
          context: {
            board: selectedBoard,
            class: selectedGrade,
            subject: activeSubjectDisplay,
            chapter: activeTopicDisplay,
            language: selectedLanguage,
            role_mode: userRole,
            stage: currentStage
          },
          history: currentHistory.map(m => ({ role: m.role, content: m.content })),
          web_search_enabled: true,
          session_id: sessionId
        })
      });

      if (!response.ok) throw new Error(`HTTP Error ${response.status}`);
      if (!response.body) throw new Error('No streaming body');

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          const trimmed = line.trim();
          if (trimmed.startsWith('data: ')) {
            const jsonStr = trimmed.substring(6);
            try {
              const parsed = JSON.parse(jsonStr);
              if (parsed.chunk) {
                setMessages(prev => {
                  const updated = [...prev];
                  const lastIdx = updated.length - 1;
                  if (lastIdx >= 0 && updated[lastIdx].role === 'agent') {
                    updated[lastIdx] = {
                      ...updated[lastIdx],
                      content: updated[lastIdx].content + parsed.chunk
                    };
                  }
                  return updated;
                });
              }
            } catch (e) {}
          }
        }
      }
    } catch (error: any) {
      console.error('Chat error:', error);
      setMessages(prev => {
        const updated = [...prev];
        const lastIdx = updated.length - 1;
        if (lastIdx >= 0 && updated[lastIdx].role === 'agent') {
          updated[lastIdx] = {
            ...updated[lastIdx],
            content: `⚠️ **Notice**: Please check backend connection (${API_URL}).`
          };
        }
        return updated;
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div data-theme={theme} className="app-viewport" style={{ fontSize: fontSize === 'large' ? '15.5px' : '14px' }}>
      {/* Simulation Live Player Modal Overlay */}
      {simulationCode && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.85)',
          zIndex: 9999,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}>
          <div style={{
            background: '#FFFFFF',
            borderRadius: '16px',
            width: '100%',
            maxWidth: '1050px',
            height: '85vh',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            boxShadow: '0 25px 60px rgba(0,0,0,0.6)'
          }}>
            <div style={{
              background: '#0F766E',
              color: '#FFFFFF',
              padding: '14px 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div style={{ fontWeight: 800, fontSize: '16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span>🎮</span>
                <span>Live Interactive Simulation & Lab Player</span>
              </div>
              <button
                onClick={() => setSimulationCode(null)}
                style={{
                  background: 'rgba(255,255,255,0.2)',
                  border: 'none',
                  color: '#FFFFFF',
                  padding: '6px 14px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  fontSize: '13px'
                }}
              >
                ✕ Close Player
              </button>
            </div>
            <iframe
              srcDoc={simulationCode}
              title="Simulation Player"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              style={{
                width: '100%',
                height: '100%',
                border: 'none',
                background: '#FFFFFF'
              }}
            />
          </div>
        </div>
      )}

      {/* Row 1: Master Header */}
      <header className="master-header">
        <div className="brand-section">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="action-btn-sm"
            style={{ padding: '6px 10px', fontSize: '13px' }}
            title="Toggle Engines Menu"
          >
            {sidebarOpen ? '◀ 30 Tools' : '▶ 30 Tools'}
          </button>

          <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div className="brand-icon-box">🏫</div>
            <div>
              <div className="brand-name">NESA EDU</div>
              <div className="brand-tag">AI AGENT</div>
            </div>
          </Link>

          {/* Teacher Mode vs Student Mode Switcher */}
          <div className="segmented-pill">
            <button
              onClick={() => setUserRole('teacher')}
              className={`segmented-btn ${userRole === 'teacher' ? 'active-teacher' : ''}`}
            >
              <span>🍎</span>
              <span>Teacher Mode</span>
            </button>
            <button
              onClick={() => setUserRole('student')}
              className={`segmented-btn ${userRole === 'student' ? 'active-student' : ''}`}
            >
              <span>🎒</span>
              <span>Student Mode</span>
            </button>
          </div>
        </div>

        {/* Hackathon Badge */}
        <div className="hackathon-pill">
          <span>⚡</span>
          <span>Google Gemini 3.5 · ADK</span>
        </div>

        {/* Right Action Tools */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            onClick={() => setFontSize(fontSize === 'normal' ? 'large' : 'normal')}
            className="action-btn-sm"
            title="Toggle Font Size"
          >
            {fontSize === 'normal' ? 'A+' : 'A-'}
          </button>

          <button
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            className="action-btn-sm"
            title="Toggle Theme"
          >
            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </button>

          <button
            onClick={handleNewChat}
            className="action-btn-sm"
            style={{ background: 'var(--primary-teal)', color: '#fff', borderColor: 'var(--primary-teal)' }}
            title="Start a fresh chat"
          >
            + New Chat
          </button>
        </div>
      </header>

      {/* Row 2: Slim Context Ribbon (Board, Grade, Subject, Topic, Language) */}
      <div className="context-ribbon">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', overflowX: 'auto' }}>
          <div className="ribbon-group">
            <span className="ribbon-label">Board:</span>
            <select
              value={selectedBoard}
              onChange={e => {
                setSelectedBoard(e.target.value);
                setIsCustomSubject(false);
              }}
              className="ribbon-select"
            >
              {indianBoards.map(b => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>

          <div className="ribbon-group">
            <span className="ribbon-label">Class:</span>
            <select
              value={selectedGrade}
              onChange={e => {
                setSelectedGrade(e.target.value);
                setIsCustomSubject(false);
              }}
              className="ribbon-select"
            >
              {[1,2,3,4,5,6,7,8,9,10,11,12].map(c => (
                <option key={c} value={c.toString()}>Class {c}</option>
              ))}
            </select>
          </div>

          <div className="ribbon-group">
            <span className="ribbon-label">Subject:</span>
            {!isCustomSubject ? (
              <select
                value={selectedSubject}
                onChange={e => {
                  if (e.target.value === '__custom__') {
                    setIsCustomSubject(true);
                  } else {
                    setSelectedSubject(e.target.value);
                  }
                }}
                className="ribbon-select"
                style={{ maxWidth: '240px' }}
              >
                <optgroup label={`Official ${selectedBoard} Subjects`}>
                  {availableSubjects.map(s => (
                    <option key={s.name} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Custom">
                  <option value="__custom__">✍️ + Type Custom Subject...</option>
                </optgroup>
              </select>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <input
                  type="text"
                  value={customSubjectText}
                  onChange={e => setCustomSubjectText(e.target.value)}
                  placeholder="Enter custom subject..."
                  className="ribbon-select"
                  style={{ width: '150px' }}
                  autoFocus
                />
                <button
                  onClick={() => setIsCustomSubject(false)}
                  className="action-btn-sm"
                  style={{ padding: '3px 6px', fontSize: '10px' }}
                >
                  ↺
                </button>
              </div>
            )}
          </div>

          <div className="ribbon-group">
            <span className="ribbon-label">Topic:</span>
            {!isCustomSubject && availableChapters.length > 0 ? (
              <select
                value={selectedTopic}
                onChange={e => setSelectedTopic(e.target.value)}
                className="ribbon-select"
                style={{ maxWidth: '220px' }}
              >
                {availableChapters.map(ch => (
                  <option key={ch} value={ch}>{ch}</option>
                ))}
                <option value="__custom__">✍️ + Type Custom Topic...</option>
              </select>
            ) : (
              <input
                type="text"
                value={customTopicText}
                onChange={e => setCustomTopicText(e.target.value)}
                placeholder="Enter topic..."
                className="ribbon-select"
                style={{ width: '150px' }}
              />
            )}
          </div>

          <div className="ribbon-group">
            <span className="ribbon-label">Lang:</span>
            <select
              value={selectedLanguage}
              onChange={e => setSelectedLanguage(e.target.value)}
              className="ribbon-select"
            >
              {indianLanguages.map(l => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--accent-saffron)' }}>
            ✨ {currentStage}
          </span>
        </div>
      </div>

      {/* Row 3: Main Workspace (Sidebar + Chat Area) */}
      <div className="workspace-body">
        {/* Left Sidebar */}
        {sidebarOpen && (
          <aside className="workspace-sidebar">
            <div className="sidebar-header-box">
              {/* Daily Streak Card */}
              <div style={{
                background: 'linear-gradient(135deg, rgba(234, 88, 12, 0.1) 0%, rgba(249, 115, 22, 0.05) 100%)',
                border: '1px solid rgba(234, 88, 12, 0.2)',
                borderRadius: '8px',
                padding: '8px 10px',
                marginBottom: '10px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <span style={{ fontSize: '18px' }}>🔥</span>
                <div>
                  <div style={{ fontSize: '11.5px', fontWeight: 800, color: 'var(--accent-saffron)' }}>5-Day Daily Streak</div>
                  <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>14.2 hrs saved • 420 students</div>
                </div>
              </div>

              {/* General Co-Pilot Card */}
              <button
                onClick={() => setCurrentEngineKey('general')}
                className={`sidebar-engine-btn ${currentEngineKey === 'general' ? 'active' : ''}`}
                style={{ background: currentEngineKey === 'general' ? 'var(--primary-teal)' : 'var(--bg-subtle)', color: currentEngineKey === 'general' ? '#fff' : 'var(--text-main)', marginBottom: '8px', padding: '9px 12px' }}
              >
                <span className="sidebar-engine-icon">💬</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '13px' }}>General AI Co-Pilot</div>
                  <div style={{ fontSize: '10.5px', opacity: 0.8 }}>Conversational Assistant</div>
                </div>
              </button>
            </div>

            <div className="sidebar-nav-scroll">
              {categories.map(cat => (
                <div key={cat} style={{ marginBottom: '8px' }}>
                  <div className="sidebar-cat-label">{cat}</div>
                  {engines
                    .filter(e => e.category === cat)
                    .map(eng => {
                      const isActive = eng.key === currentEngineKey;
                      return (
                        <button
                          key={eng.key}
                          onClick={() => setCurrentEngineKey(eng.key)}
                          className={`sidebar-engine-btn ${isActive ? 'active' : ''}`}
                        >
                          <span className="sidebar-engine-icon">{eng.icon}</span>
                          <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{eng.name}</span>
                        </button>
                      );
                    })}
                </div>
              ))}
            </div>
          </aside>
        )}

        {/* Right Chat Column */}
        <main className="chat-workspace">
          {/* Messages Scroll Area */}
          <div className="messages-scroll-area">
            {messages.length === 0 ? (
              <div className="welcome-hero-centered">
                <div className="hero-glass-card">
                  <div className="hero-top-row">
                    <div>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'var(--primary-teal-light)', color: 'var(--primary-teal-dark)', padding: '4px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 800, marginBottom: '8px' }}>
                        <span>{userRole === 'teacher' ? '🍎 TEACHER STUDIO' : '🎒 STUDENT COMPANION'}</span>
                      </div>
                      <h1 className="hero-h1">
                        What would you like to {userRole === 'teacher' ? 'create for your classroom' : 'explore and master'} today?
                      </h1>
                      <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                        <strong>{cleanContextTag}</strong>
                      </div>
                    </div>

                    <svg className="hero-mascot-sm" viewBox="0 0 200 220" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="100" cy="24" r="8" fill="#10B981" />
                      <line x1="100" y1="32" x2="100" y2="48" stroke="#94A3B8" strokeWidth="4" />
                      <rect x="55" y="48" width="90" height="70" rx="30" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="4" />
                      <rect x="65" y="58" width="70" height="50" rx="16" fill="#064E3B" />
                      <ellipse cx="82" cy="80" rx="7" ry="9" fill="#2DD4BF" />
                      <ellipse cx="118" cy="80" rx="7" ry="9" fill="#2DD4BF" />
                      <path d="M90 94 Q100 102 110 94" stroke="#2DD4BF" strokeWidth="3" strokeLinecap="round" />
                      <rect x="60" y="125" width="80" height="75" rx="24" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="4" />
                      <circle cx="100" cy="155" r="14" fill="#0D9488" />
                      <path d="M95 155 L100 150 L105 155 L100 160 Z" fill="#FFFFFF" />
                      <path d="M50 140 Q35 130 30 115" stroke="#CBD5E1" strokeWidth="8" strokeLinecap="round" />
                      <circle cx="30" cy="115" r="8" fill="#0D9488" />
                      <path d="M150 140 Q165 150 170 165" stroke="#CBD5E1" strokeWidth="8" strokeLinecap="round" />
                      <circle cx="170" cy="165" r="8" fill="#0D9488" />
                    </svg>
                  </div>

                  <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginBottom: '18px' }}>
                    {userRole === 'teacher'
                      ? 'Pick a quick starter below to generate instant lesson materials, or type any request:'
                      : 'Pick a study activity below to begin guided learning:'}
                  </p>

                  {/* 4 Instant Action Starter Cards */}
                  <div className="hero-chips-grid">
                    {userRole === 'teacher' ? (
                      <>
                        <div className="starter-action-card" onClick={() => handleSend(`Create a 45-minute 5E Lesson Plan for ${cleanContextTag} with NCF 2023 Panchpadi activities and Bloom's mapping`, 'lesson')}>
                          <div className="starter-card-title"><span>📘</span> 5E Lesson Plan</div>
                          <div className="starter-card-desc">Panchpadi 5-stage plan with Bloom's mapping & UDL</div>
                        </div>

                        <div className="starter-action-card" onClick={() => handleSend(`Create a 3-tier differentiated worksheet (Foundational, Standard, Advanced) for ${cleanContextTag}`, 'worksheet')}>
                          <div className="starter-card-title"><span>📝</span> 3-Tier Worksheet</div>
                          <div className="starter-card-desc">Differentiated for Emerging & Accelerated learners</div>
                        </div>

                        <div className="starter-action-card" onClick={() => handleSend(`Generate 15 Bloom Higher Order Thinking (HOTS) questions with complete marking rubrics for ${cleanContextTag}`, 'hots')}>
                          <div className="starter-card-title"><span>🧠</span> HOTS Question Paper</div>
                          <div className="starter-card-desc">Competency & case-based questions with answers</div>
                        </div>

                        <div className="starter-action-card" onClick={() => handleSend(`Generate a labeled educational SVG vector diagram and Google Imagen 3 prompts for ${cleanContextTag}`, 'image')}>
                          <div className="starter-card-title"><span>🎨</span> Diagram & Photo Studio</div>
                          <div className="starter-card-desc">Scalable vector illustrations & photo generation</div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="starter-action-card" onClick={() => handleSend(`Quiz me on ${cleanContextTag} Socratic style: ask me one question at a time and guide me with hints`, 'tutor')}>
                          <div className="starter-card-title"><span>🎓</span> Socratic Quiz Practice</div>
                          <div className="starter-card-desc">Step-by-step interactive tutor with hints</div>
                        </div>

                        <div className="starter-action-card" onClick={() => handleSend(`Explain ${cleanContextTag} using a fun, relatable real-world story hook and interactive analogies`, 'story')}>
                          <div className="starter-card-title"><span>📖</span> Story Hook & Analogy</div>
                          <div className="starter-card-desc">Relatable daily life analogies and understanding</div>
                        </div>

                        <div className="starter-action-card" onClick={() => handleSend(`Create a 7-day smart revision study timetable with high-yield topics for ${cleanContextTag}`, 'studyplan')}>
                          <div className="starter-card-title"><span>📆</span> 7-Day Revision Timetable</div>
                          <div className="starter-card-desc">Spaced repetition schedule with key formulas</div>
                        </div>

                        <div className="starter-action-card" onClick={() => handleSend(`Generate a single-file interactive HTML5 simulation game for ${cleanContextTag}`, 'canvas')}>
                          <div className="starter-card-title"><span>🎮</span> Playable Science Lab</div>
                          <div className="starter-card-desc">Hands-on browser experiment with live controls</div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              messages.map((msg, idx) => {
                const simHtml = msg.role === 'agent' ? extractHtmlSimulation(msg.content) : null;
                return (
                  <div key={idx} className={`msg-row ${msg.role === 'user' ? 'user' : ''}`}>
                    <div className={`msg-avatar ${msg.role === 'user' ? 'user-avatar-icon' : 'agent-avatar-icon'}`}>
                      {msg.role === 'user' ? '👤' : (engines.find(e => e.key === msg.engineUsed)?.icon || '🤖')}
                    </div>
                    <div className={`msg-bubble ${msg.role === 'user' ? 'user-bubble' : 'agent-bubble'}`}>
                      {msg.role === 'user' ? (
                        <div>{msg.content}</div>
                      ) : (
                        <div>
                          <div className="agent-markdown">
                            <ReactMarkdown remarkPlugins={[remarkGfm]}>
                              {msg.content || (isLoading && idx === messages.length - 1 ? '...' : '')}
                            </ReactMarkdown>
                          </div>

                          {msg.content && (
                            <div className="msg-action-dock">
                              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                                {simHtml && (
                                  <button
                                    onClick={() => setSimulationCode(simHtml)}
                                    className="action-btn-sm"
                                    style={{ background: '#0F766E', color: '#FFFFFF', fontWeight: 'bold' }}
                                  >
                                    ▶️ Launch Simulation
                                  </button>
                                )}

                                <button
                                  onClick={() => printDocument(msg.content)}
                                  className="action-btn-sm"
                                  title="Print or Save as PDF"
                                >
                                  🖨️ Print / PDF
                                </button>

                                <button
                                  onClick={() => downloadFile(msg.content, 'md')}
                                  className="action-btn-sm"
                                  title="Download as Markdown"
                                >
                                  📥 Download .MD
                                </button>

                                <button
                                  onClick={() => downloadFile(msg.content, 'txt')}
                                  className="action-btn-sm"
                                  title="Download as Plain Text Document"
                                >
                                  📄 Download .TXT
                                </button>

                                <button
                                  onClick={() => speakText(msg.content, idx)}
                                  className="action-btn-sm"
                                  style={{ color: isSpeakingIndex === idx ? '#EF4444' : 'var(--text-secondary)' }}
                                  title="Listen via Voice Speech Synthesis"
                                >
                                  {isSpeakingIndex === idx ? '⏹️ Stop' : '🔊 Listen'}
                                </button>
                              </div>

                              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <button
                                  onClick={() => handleFeedback(idx, 'like')}
                                  style={{
                                    background: msg.feedback === 'like' ? 'rgba(16, 185, 129, 0.2)' : 'transparent',
                                    border: 'none',
                                    cursor: 'pointer',
                                    padding: '4px',
                                    borderRadius: '4px',
                                    fontSize: '14px'
                                  }}
                                  title="Thumbs Up (Helpful)"
                                >
                                  👍
                                </button>
                                <button
                                  onClick={() => handleFeedback(idx, 'dislike')}
                                  style={{
                                    background: msg.feedback === 'dislike' ? 'rgba(239, 68, 68, 0.2)' : 'transparent',
                                    border: 'none',
                                    cursor: 'pointer',
                                    padding: '4px',
                                    borderRadius: '4px',
                                    fontSize: '14px'
                                  }}
                                  title="Needs Improvement"
                                >
                                  👎
                                </button>

                                <button
                                  onClick={() => copyToClipboard(msg.content, idx)}
                                  className="action-btn-sm"
                                >
                                  {copiedIndex === idx ? '✓ Copied!' : '📋 Copy'}
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Floating Bottom Input Dock (Always visible & elevated) */}
          <div className="floating-input-container">
            <form
              onSubmit={e => {
                e.preventDefault();
                handleSend();
              }}
              className="floating-input-box"
            >
              <button
                type="button"
                onClick={toggleVoiceInput}
                style={{
                  background: isListening ? 'rgba(239, 68, 68, 0.2)' : 'transparent',
                  border: 'none',
                  padding: '6px',
                  borderRadius: '50%',
                  color: isListening ? '#EF4444' : 'var(--text-muted)',
                  fontSize: '17px',
                  cursor: 'pointer'
                }}
                title={isListening ? 'Listening... Speak now' : 'Voice Input (Click to Speak)'}
              >
                {isListening ? '🔴' : '🎙️'}
              </button>

              <textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder={userRole === 'teacher' ? `Ask anything about teaching ${cleanContextTag}, lesson plans, NCF 2023, or classroom advice...` : `Ask a question or get step-by-step guidance in ${cleanContextTag}...`}
                rows={1}
                className="chat-input-field"
              />

              <button
                type="submit"
                disabled={isLoading}
                className="circle-send-btn"
                title="Send Message"
              >
                ➤
              </button>
            </form>

            <div className="under-input-chips">
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span>Quick:</span>
                <button
                  type="button"
                  onClick={() => handleSend(`Generate 5E Lesson Plan for ${cleanContextTag}`, 'lesson')}
                  className="action-btn-sm"
                >
                  📘 5E Plan
                </button>
                <button
                  type="button"
                  onClick={() => handleSend(`Generate 3-Tier Worksheet for ${cleanContextTag}`, 'worksheet')}
                  className="action-btn-sm"
                >
                  📝 Worksheet
                </button>
                <button
                  type="button"
                  onClick={() => handleSend(`Generate HOTS Question Bank for ${cleanContextTag}`, 'hots')}
                  className="action-btn-sm"
                >
                  🧠 HOTS
                </button>
                <button
                  type="button"
                  onClick={() => handleSend(`Generate Visual Diagram & Photo for ${cleanContextTag}`, 'image')}
                  className="action-btn-sm"
                >
                  🎨 Diagram
                </button>
              </div>

              <div>
                <span>Powered by Google Gemini 3.5 & ADK</span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
