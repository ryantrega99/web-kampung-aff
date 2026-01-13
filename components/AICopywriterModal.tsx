import React, { useState } from 'react';
import { Product, CopywritingRequest } from '../types';
import { generateCopywriting } from '../services/geminiService';
import { Button } from './Button';
import { X, Copy, Check, Sparkles, MessageCircle, Instagram, Facebook } from 'lucide-react';

interface AICopywriterModalProps {
  product: Product;
  onClose: () => void;
}

export const AICopywriterModal: React.FC<AICopywriterModalProps> = ({ product, onClose }) => {
  const [platform, setPlatform] = useState<CopywritingRequest['platform']>('whatsapp');
  const [tone, setTone] = useState<CopywritingRequest['tone']>('persuasive');
  const [generatedText, setGeneratedText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    setGeneratedText('');
    const result = await generateCopywriting({
      productName: product.name,
      productDescription: product.description,
      platform,
      tone,
    });
    setGeneratedText(result);
    setIsLoading(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedText);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity" onClick={onClose}></div>

        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        <div className="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full">
          <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center">
                <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-emerald-100 sm:mx-0">
                  <Sparkles className="h-6 w-6 text-emerald-600" />
                </div>
                <div className="ml-3">
                   <h3 className="text-xl leading-6 font-bold text-gray-900" id="modal-title">
                    AI Copywriter
                  </h3>
                   <p className="text-sm text-gray-500">{product.name}</p>
                </div>
              </div>
              <button onClick={onClose} className="bg-gray-100 hover:bg-gray-200 text-gray-500 rounded-full p-2 transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Platform Target</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setPlatform('whatsapp')}
                      className={`flex items-center justify-center p-3 rounded-xl border-2 font-medium transition-all active:scale-95 ${platform === 'whatsapp' ? 'bg-emerald-50 border-emerald-500 text-emerald-700' : 'border-gray-100 hover:border-gray-300 hover:bg-gray-50 text-gray-600'}`}
                    >
                      <MessageCircle className="w-5 h-5 mr-2" /> WhatsApp
                    </button>
                    <button
                      onClick={() => setPlatform('tiktok')}
                      className={`flex items-center justify-center p-3 rounded-xl border-2 font-medium transition-all active:scale-95 ${platform === 'tiktok' ? 'bg-gray-900 text-white border-gray-900' : 'border-gray-100 hover:border-gray-300 hover:bg-gray-50 text-gray-600'}`}
                    >
                      <span className="font-bold mr-2">TT</span> TikTok
                    </button>
                    <button
                      onClick={() => setPlatform('instagram')}
                      className={`flex items-center justify-center p-3 rounded-xl border-2 font-medium transition-all active:scale-95 ${platform === 'instagram' ? 'bg-pink-50 border-pink-500 text-pink-700' : 'border-gray-100 hover:border-gray-300 hover:bg-gray-50 text-gray-600'}`}
                    >
                      <Instagram className="w-5 h-5 mr-2" /> Instagram
                    </button>
                    <button
                      onClick={() => setPlatform('facebook')}
                      className={`flex items-center justify-center p-3 rounded-xl border-2 font-medium transition-all active:scale-95 ${platform === 'facebook' ? 'bg-blue-50 border-blue-500 text-blue-700' : 'border-gray-100 hover:border-gray-300 hover:bg-gray-50 text-gray-600'}`}
                    >
                      <Facebook className="w-5 h-5 mr-2" /> Facebook
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Gaya Bahasa (Tone)</label>
                  <div className="relative">
                    <select 
                      value={tone} 
                      onChange={(e) => setTone(e.target.value as any)}
                      className="block w-full border-gray-300 rounded-xl shadow-sm focus:ring-emerald-500 focus:border-emerald-500 border-2 p-3 appearance-none font-medium text-gray-700"
                    >
                      <option value="persuasive">🔥 Persuasif (Jualan Keras)</option>
                      <option value="casual">😊 Santai (Soft Selling)</option>
                      <option value="professional">💼 Profesional</option>
                      <option value="humorous">🤣 Humoris & Viral</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                  </div>
                </div>

                <Button 
                  onClick={handleGenerate} 
                  isLoading={isLoading} 
                  className="w-full mt-2"
                  variant="primary"
                  size="lg"
                >
                  {isLoading ? 'Sedang Berpikir...' : 'Buat Copywriting ✨'}
                </Button>
              </div>

              <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200 flex flex-col h-full min-h-[350px] shadow-inner">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Hasil AI</span>
                  {generatedText && (
                    <button 
                      onClick={handleCopy} 
                      className="text-gray-500 hover:text-emerald-600 flex items-center text-sm font-medium transition-colors bg-white px-3 py-1 rounded-full shadow-sm border border-gray-100"
                    >
                      {isCopied ? <Check className="w-4 h-4 mr-1 text-emerald-600" /> : <Copy className="w-4 h-4 mr-1" />}
                      {isCopied ? 'Tersalin' : 'Salin Teks'}
                    </button>
                  )}
                </div>
                <div className="flex-1 overflow-y-auto whitespace-pre-wrap text-sm text-gray-700 font-medium leading-relaxed bg-white rounded-xl p-4 border border-gray-100">
                  {generatedText ? generatedText : <div className="h-full flex flex-col items-center justify-center text-gray-400 opacity-60"><Sparkles className="w-8 h-8 mb-2"/><span>Hasil copywriting akan muncul di sini...</span></div>}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};