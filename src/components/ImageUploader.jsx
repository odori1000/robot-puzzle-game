import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, Image as ImageIcon } from 'lucide-react';

export default function ImageUploader({ onImageUpload }) {
  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles && acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      const imageUrl = URL.createObjectURL(file);
      onImageUpload(imageUrl);
    }
  }, [onImageUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    multiple: false
  });

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-2xl mx-auto mt-4 px-4">
      {/* Option 1: Default Robot Image */}
      <div 
        onClick={() => onImageUpload('/robot.png')}
        className="flex flex-col items-center justify-center p-8 bg-white border-2 border-slate-200 hover:border-brand-500 rounded-2xl cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group"
      >
        <div className="w-28 h-28 mb-5 rounded-2xl overflow-hidden shadow-md ring-4 ring-slate-50 group-hover:ring-brand-100 transition-all">
          <img src="/robot.png" alt="Robot Character" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">기본 로봇으로 시작</h3>
        <p className="text-sm text-slate-500 text-center">
          방금 만든 귀여운 로봇 캐릭터 이미지로 게임을 바로 시작합니다.
        </p>
      </div>

      {/* Option 2: Upload Custom Image */}
      <div 
        {...getRootProps()} 
        className={`flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-2xl cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 
          ${isDragActive ? 'border-brand-500 bg-brand-50' : 'border-slate-300 hover:border-brand-500 bg-white'}`}
      >
        <input {...getInputProps()} />
        <div className={`p-5 rounded-full mb-5 ${isDragActive ? 'bg-brand-100 text-brand-600' : 'bg-slate-100 text-slate-500 group-hover:bg-brand-50 group-hover:text-brand-500'} transition-colors`}>
          <UploadCloud className="w-10 h-10" />
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">내 이미지 업로드</h3>
        <p className="text-sm text-slate-500 text-center">
          {isDragActive ? "이미지를 여기에 놓아주세요!" : "원하는 이미지를 드래그 앤 드롭 하거나 클릭하여 올리세요."}
        </p>
      </div>
    </div>
  );
}
