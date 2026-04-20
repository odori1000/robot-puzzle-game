import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, Loader2 } from 'lucide-react';

export default function ImageUploader({ onImageUpload }) {
  const [isProcessing, setIsProcessing] = useState(false);

  const optimizeImage = (file) => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target.result;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          const max_size = 1024; // 최대 1024px로 제한

          if (width > height) {
            if (width > max_size) {
              height *= max_size / width;
              width = max_size;
            }
          } else {
            if (height > max_size) {
              width *= max_size / height;
              height = max_size;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          
          // 품질 80%의 JPEG로 변환하여 용량 최소화 및 호환성 확보
          resolve(canvas.toDataURL('image/jpeg', 0.8));
        };
      };
    });
  };

  const onDrop = useCallback(async (acceptedFiles) => {
    if (acceptedFiles && acceptedFiles.length > 0) {
      setIsProcessing(true);
      try {
        const file = acceptedFiles[0];
        const optimizedImageUrl = await optimizeImage(file);
        onImageUpload(optimizedImageUrl);
      } catch (error) {
        console.error("Image optimization failed:", error);
        alert("이미지 처리 중 오류가 발생했습니다.");
      } finally {
        setIsProcessing(false);
      }
    }
  }, [onImageUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpeg', '.jpg', '.png', '.webp'] },
    multiple: false,
    disabled: isProcessing
  });

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-2xl mx-auto mt-4 px-4">
      {/* Option 1: Default Robot Image */}
      <div 
        onClick={() => !isProcessing && onImageUpload('/robot.png')}
        className={`flex flex-col items-center justify-center p-8 bg-white border-2 border-slate-200 rounded-2xl transition-all duration-300 
          ${isProcessing ? 'opacity-50 cursor-not-allowed' : 'hover:border-brand-500 cursor-pointer hover:shadow-xl hover:-translate-y-1 group'}`}
      >
        <div className="w-28 h-28 mb-5 rounded-2xl overflow-hidden shadow-md ring-4 ring-slate-50 group-hover:ring-brand-100 transition-all">
          <img src="/robot.png" alt="Robot Character" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">기본 로봇으로 시작</h3>
        <p className="text-sm text-slate-500 text-center">
          귀여운 로봇 캐릭터 이미지로 바로 시작합니다.
        </p>
      </div>

      {/* Option 2: Upload Custom Image */}
      <div 
        {...getRootProps()} 
        className={`flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-2xl transition-all duration-300 shadow-sm
          ${isProcessing ? 'bg-slate-50 border-slate-200 cursor-not-allowed' : 
            (isDragActive ? 'border-brand-500 bg-brand-50 shadow-brand-100/50' : 'border-slate-300 hover:border-brand-500 bg-white hover:shadow-xl hover:-translate-y-1 cursor-pointer')}`}
      >
        <input {...getInputProps()} />
        <div className={`p-5 rounded-full mb-5 transition-colors ${
          isProcessing ? 'bg-slate-200 text-slate-400 animate-pulse' :
          (isDragActive ? 'bg-brand-100 text-brand-600' : 'bg-slate-100 text-slate-500 group-hover:bg-brand-50 group-hover:text-brand-500')
        }`}>
          {isProcessing ? <Loader2 className="w-10 h-10 animate-spin" /> : <UploadCloud className="w-10 h-10" />}
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">
          {isProcessing ? "이미지 최적화 중..." : "내 이미지 업로드"}
        </h3>
        <p className="text-sm text-slate-500 text-center">
          {isProcessing ? "모바일에서도 잘보이게 다듬고 있어요." : (isDragActive ? "이미지를 여기에 놓아주세요!" : "클릭하거나 드래그하여 올리세요.")}
        </p>
      </div>
    </div>
  );
}
