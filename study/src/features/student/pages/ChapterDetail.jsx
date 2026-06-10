

import React, { useEffect, useState } from 'react';

import { 
  PlayCircle, 
  FileText, 
  CheckCircle2, 
  ExternalLink, 
  BookOpen,
  User,
  Sparkles
} from 'lucide-react';
import { useParams } from 'react-router-dom';
import api from '../../../services/api';
import AIChatPanel from './AIChatPanel'; // <-- IMPORT THE AI CHILD COMPONENT HERE
import { useGoBack } from './utils/Goback';

export default function ChapterDetail() {
  const goBack = useGoBack()
  const [chapterData, setChapterData] = useState({
    topics: [],
  });

  // State to check which topic is linked to the active chatbot drawer window
  const [activeChatTopic, setActiveChatTopic] = useState(null);

  const { ch_id } = useParams();

  useEffect(() => {
    const fatchchapterData = async () => {
      const res = await api.get(`/study/chapter/${ch_id}/topics`);
      setChapterData(res.data);
    };
    if (ch_id) {
      fatchchapterData();
    }
  }, [ch_id]);
  
  const firstVideo = chapterData.topics[0]?.files.find(f => f.file_type === 'VIDEO')?.file;
  const [activeVideo, setActiveVideo] = useState(firstVideo || null);
  const [activeTopicId, setActiveTopicId] = useState(chapterData.topics[0]?.id);

  const handleFileClick = (fileObj) => {
    if (fileObj.file_type === 'VIDEO') {
      setActiveVideo(fileObj.file);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (fileObj.file_type === 'PDF') {
      window.open(fileObj.file, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased relative overflow-x-hidden">
      <button className='py-2.5  m-15 px-4 text-sm font-medium text-white bg-purple-600 rounded-lg hover:bg-purple-700 transition shadow-lg shadow-purple-600/10' onClick={goBack}>Go back</button>
      {/* Top Header Banner */}
      <div className="relative border-b border-slate-800 bg-slate-900/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-6">
          <img 
            src={chapterData.ch_image} 
            alt={chapterData.name} 
            className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl object-cover border-2 border-indigo-500/30 shadow-lg shadow-indigo-500/10"
          />
          <div className="flex-1 text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-3">
              <BookOpen className="w-3.5 h-3.5" /> Course Chapter
            </span>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mb-2">{chapterData.name}</h1>
            <p className="text-slate-400 text-sm sm:text-base max-w-3xl">{chapterData.desc}</p>
          </div>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left/Middle Column: Video Player & Info */}
        <div className="lg:col-span-2 space-y-6">
          {activeVideo ? (
            <div className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
              <div className="aspect-video w-full bg-black relative">
                <video 
                  key={activeVideo} 
                  controls 
                  className="w-full h-full object-contain"
                  autoPlay
                >
                  <source src={activeVideo} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
              <div className="p-4 sm:p-6 border-t border-slate-800/60 bg-slate-900/40">
                <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider mb-1">Now Playing</h3>
                <p className="text-slate-200 text-sm truncate font-medium">{activeVideo.split('/').pop()}</p>
              </div>
            </div>
          ) : (
            <div className="aspect-video w-full rounded-2xl bg-slate-900 border border-dashed border-slate-800 flex flex-col items-center justify-center text-slate-500 p-6">
              <PlayCircle className="w-16 h-16 text-slate-700 mb-3" />
              <p className="text-sm">Select any video from the topics to start watching</p>
            </div>
          )}
        </div>

        {/* Right Column: Topics List & Resource Items */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-white tracking-wide flex items-center gap-2">
            <span>Chapter Syllabus</span>
            <span className="text-xs bg-slate-800 text-slate-400 px-2 py-0.5 rounded-full font-normal">
              {chapterData.topics.length} Topics
            </span>
          </h2>

          <div className="space-y-4 max-h-[calc(100vh-250px)] overflow-y-auto pr-2 custom-scrollbar">
            {chapterData.topics.map((topic, index) => {
              const isSelected = activeTopicId === topic.id;
              const videos = topic.files.filter(f => f.file_type === 'VIDEO');
              const pdfs = topic.files.filter(f => f.file_type === 'PDF');

              return (
                <div 
                  key={topic.id} 
                  className={`rounded-xl border transition-all duration-200 cursor-pointer ${
                    isSelected 
                      ? 'bg-slate-900/90 border-indigo-500/40 shadow-md shadow-indigo-500/5' 
                      : 'bg-slate-900/40 border-slate-800/80 hover:border-slate-700'
                  }`}
                  onClick={() => setActiveTopicId(topic.id)}
                >
                  {/* Topic Header Summary */}
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="font-semibold text-sm sm:text-base text-slate-200 leading-snug">
                        {index + 1}. {topic.name}
                      </h3>
                      {topic.checked && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      )}
                    </div>
                    <p className="text-xs text-slate-400 line-clamp-2 mb-3 leading-relaxed">{topic.desc}</p>
                    
                    {/* Meta Row: Features the New Clean AI Toggle Button Placement */}
                    <div className="flex items-center justify-between text-xs text-slate-500 font-medium pt-1">
                      <span className="flex items-center gap-1">
                        <User className="w-3.5 h-3.5" /> {topic.creater.replace('teacher_', '')}
                      </span>
                      
                      {/* THE AI TUTOR CHAT TRIGGER BUTTON */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation(); // Blocks the card switch activation logic
                          setActiveChatTopic(topic);
                        }}
                        className="flex items-center gap-1 px-2.5 py-1 bg-indigo-500/10 hover:bg-indigo-600 text-indigo-400 hover:text-white rounded border border-indigo-500/20 text-[10px] transition font-semibold"
                      >
                        <Sparkles className="w-3 h-3" />
                        Chat with AI
                      </button>
                    </div>
                  </div>

                  {/* Dynamic Files/Resources Container */}
                  <div className="border-t border-slate-800/60 bg-slate-950/40 p-3 space-y-2 rounded-b-xl">
                    {/* Dynamic Videos Loop */}
                    {videos.map((vid) => (
                      <button
                        key={vid.id}
                        onClick={(e) => { e.stopPropagation(); handleFileClick(vid); }}
                        className={`w-full flex items-center justify-between p-2.5 rounded-lg text-left text-xs transition-colors ${
                          activeVideo === vid.file 
                            ? 'bg-indigo-600/15 text-indigo-300 font-medium border border-indigo-500/20' 
                            : 'bg-slate-900/60 text-slate-300 hover:bg-slate-800 border border-transparent'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <PlayCircle className={`w-4 h-4 shrink-0 ${activeVideo === vid.file ? 'text-indigo-400' : 'text-slate-400'}`} />
                          <span className="truncate">Watch: Lesson video #{vid.id}</span>
                        </div>
                        <span className="text-[10px] text-slate-500 bg-slate-800 px-2 py-0.5 rounded">Video</span>
                      </button>
                    ))}

                    {/* Dynamic PDFs Loop */}
                    {pdfs.map((pdf) => (
                      <button
                        key={pdf.id}
                        onClick={(e) => { e.stopPropagation(); handleFileClick(pdf); }}
                        className="w-full flex items-center justify-between p-2.5 rounded-lg text-left text-xs bg-slate-900/60 text-slate-300 hover:bg-slate-800 border border-transparent transition-colors group"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <FileText className="w-4 h-4 text-slate-400 shrink-0 group-hover:text-amber-400" />
                          <span className="truncate">Read: Study Guide #{pdf.id}</span>
                        </div>
                        <div className="flex items-center gap-1 text-[10px] text-slate-500">
                          <span className="bg-slate-800 px-2 py-0.5 rounded">PDF</span>
                          <ExternalLink className="w-3 h-3 text-slate-600 group-hover:text-slate-400" />
                        </div>
                      </button>
                    ))}
                  </div>

                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* RENDER FLOATING AI SIDE DRAWER CHILD OVERLAY CONTROL LINK */}
      {activeChatTopic && (
        <AIChatPanel 
          topic={activeChatTopic} 
          onClose={() => setActiveChatTopic(null)} 
        />
      )}

    </div>
  );
}

