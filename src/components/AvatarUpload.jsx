import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Camera, Loader2 } from 'lucide-react';
import { useAvatar } from '../lib/useAvatar';

export default function AvatarUpload({ className = '', size = 'lg' }) {
  const { avatar, uploadAvatar, uploading } = useAvatar();
  const inputRef = useRef();

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (file) uploadAvatar(file);
  };

  const sizeClasses = size === 'lg' ? 'w-20 h-20' : 'w-8 h-8';

  return (
    <div className={`relative group cursor-pointer ${className}`} onClick={() => inputRef.current?.click()}>
      <img
        src={avatar}
        alt="Ashley"
        className={`${sizeClasses} rounded-full object-cover ring-4 ring-border shadow-lg transition-opacity duration-200 ${uploading ? 'opacity-50' : 'group-hover:opacity-75'}`} />
      
      <div className={`absolute inset-0 ${sizeClasses} rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30 rounded-full`}>
        {uploading ?
        <Loader2 className="w-5 h-5 text-white animate-spin drop-shadow" /> :
        <Camera className="w-5 h-5 text-white drop-shadow" />
        }
      </div>
      



      
      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
    </div>);

}