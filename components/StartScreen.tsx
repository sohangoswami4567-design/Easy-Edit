/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { UploadIcon, MagicWandIcon, PaletteIcon, SunIcon } from './icons';

interface StartScreenProps {
  onFileSelect: (files: FileList | null) => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onFileSelect }) => {
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFileSelect(e.target.files);
  };

  return (
    <div 
      className={`w-full max-w-5xl mx-auto text-center p-12 transition-all duration-300 rounded-3xl border ${isDraggingOver ? 'bg-blue-500/10 border-dashed border-blue-400 scale-[1.02]' : 'bg-black/20 border-white/5 backdrop-blur-sm hover:border-white/10'}`}
      onDragOver={(e) => { e.preventDefault(); setIsDraggingOver(true); }}
      onDragLeave={() => setIsDraggingOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsDraggingOver(false);
        onFileSelect(e.dataTransfer.files);
      }}
    >
      <div className="flex flex-col items-center gap-8 animate-fade-in">
        <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl drop-shadow-2xl">
          Welcome to <br className="md:hidden" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400">Easy Edit</span>
        </h1>
        <p className="max-w-2xl text-lg text-gray-300 md:text-xl font-medium">
          The fastest way to transform your photos. Retouch, filter, and adjust with the power of AI.
        </p>

        <div className="mt-8 flex flex-col items-center gap-4">
            <label htmlFor="image-upload-start" className="relative inline-flex items-center justify-center px-12 py-6 text-xl font-bold text-white bg-gradient-to-r from-blue-600 to-violet-600 rounded-full cursor-pointer group hover:from-blue-500 hover:to-violet-500 transition-all duration-300 shadow-xl shadow-blue-600/20 hover:shadow-blue-600/40 hover:-translate-y-1">
                <UploadIcon className="w-7 h-7 mr-3 transition-transform duration-500 ease-in-out group-hover:rotate-[360deg] group-hover:scale-110" />
                Upload an Image
            </label>
            <input id="image-upload-start" type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
            <p className="text-sm text-gray-400">or drag and drop a file</p>
        </div>

        <div className="mt-20 w-full">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-b from-white/5 to-transparent p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors flex flex-col items-center text-center group">
                    <div className="flex items-center justify-center w-14 h-14 bg-gray-800/50 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300 ring-1 ring-white/10">
                       <MagicWandIcon className="w-7 h-7 text-pink-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white">Precise Retouching</h3>
                    <p className="mt-2 text-sm text-gray-400 leading-relaxed">Click any point to remove blemishes or change colors with pinpoint accuracy.</p>
                </div>
                <div className="bg-gradient-to-b from-white/5 to-transparent p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors flex flex-col items-center text-center group">
                    <div className="flex items-center justify-center w-14 h-14 bg-gray-800/50 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300 ring-1 ring-white/10">
                       <PaletteIcon className="w-7 h-7 text-cyan-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white">Creative Filters</h3>
                    <p className="mt-2 text-sm text-gray-400 leading-relaxed">Apply artistic styles instantly. From vintage looks to futuristic glows.</p>
                </div>
                <div className="bg-gradient-to-b from-white/5 to-transparent p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors flex flex-col items-center text-center group">
                    <div className="flex items-center justify-center w-14 h-14 bg-gray-800/50 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300 ring-1 ring-white/10">
                       <SunIcon className="w-7 h-7 text-violet-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white">Pro Adjustments</h3>
                    <p className="mt-2 text-sm text-gray-400 leading-relaxed">Enhance lighting, blur backgrounds, or change the mood effortlessly.</p>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};

export default StartScreen;