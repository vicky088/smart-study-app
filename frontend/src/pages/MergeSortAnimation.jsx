import React, { useState, useEffect, useRef } from 'react';

const MergeSortCode = () => {
  const [currentText, setCurrentText] = useState('');
  const charIndexRef = useRef(0);
  const intervalRef = useRef(null);
  const restartTimeoutRef = useRef(null);

  const fullText = `   def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) / 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    return merge(left, right)`;

  const typingSpeed = 30;    
  const restartDelay = 1000; 

  useEffect(() => {
    function startTyping() {
      if (intervalRef.current) clearInterval(intervalRef.current);

      intervalRef.current = setInterval(() => {
        if (charIndexRef.current < fullText.length) {
          setCurrentText(prev => prev + fullText.charAt(charIndexRef.current));
          charIndexRef.current += 1;
        } else {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
          
          restartTimeoutRef.current = setTimeout(() => {
            setCurrentText('');
            charIndexRef.current = 0;
            startTyping();
          }, restartDelay);
        }
      }, typingSpeed);
    }

    startTyping();

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (restartTimeoutRef.current) clearTimeout(restartTimeoutRef.current);
    };
  }, []);

  return (
    <div className="w-full h-full bg-gray-900 rounded-xl overflow-hidden border border-gray-800 flex flex-col relative group">
      {/* Editor Header */}
      <div className="flex items-center bg-gray-800 px-3 py-1.5 border-b border-gray-700">
        <div className="flex space-x-1.5 mr-3">
          <div className="w-2.5 h-2.5 bg-red-500 rounded-full"></div>
          <div className="w-2.5 h-2.5 bg-yellow-500 rounded-full"></div>
          <div className="w-2.5 h-2.5 bg-green-500 rounded-full"></div>
        </div>
        <div className="text-green-400 font-mono text-xs flex items-center">
          <span className="mr-1.5 animate-pulse">●</span>
          merge_sort.py
        </div>
      </div>

      {/* Editor Body */}
      <div className="p-3 overflow-hidden font-mono text-xs text-green-300 leading-relaxed">
        <pre className="whitespace-pre-wrap">
          <code>
            {currentText}
            <span className="inline-block ml-0.5 animate-blink border-r-2 border-green-400 h-3 align-middle"></span>
          </code>
        </pre>
      </div>
      
      {/* Glow Effect */}
      <div className="pointer-events-none absolute inset-0 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"
           style={{ background: 'linear-gradient(135deg, rgba(72,187,120,0.2), rgba(59,130,246,0.1))' }} />

      <style jsx>{`
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
        .animate-blink {
          animation: blink 1s step-start infinite;
        }
      `}</style>
    </div>
  );
};

export default MergeSortCode;