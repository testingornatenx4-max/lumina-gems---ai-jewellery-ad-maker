
import React, { useState } from 'react';
import { 
  Sparkles, 
  Image as ImageIcon, 
  Download, 
  RefreshCw,
  CheckCircle2,
  Gem,
  Camera,
  Settings2,
  Trash2,
  Maximize2,
  ChevronDown,
  Hash,
  Eye,
  X,
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  MoreHorizontal,
  ThumbsUp,
  Share2,
  Globe,
  MoreVertical,
  Instagram,
  Facebook
} from 'lucide-react';
import { AdAngle, AdConfiguration, AspectRatio, GeneratedAd } from './types';
import { generateJewelleryAd } from './services/geminiService';

type PreviewPlatform = 'instagram' | 'facebook';
type PreviewFormat = 'post' | 'story';

const SocialPreviewModal: React.FC<{ ad: GeneratedAd; onClose: () => void }> = ({ ad, onClose }) => {
  const [platform, setPlatform] = useState<PreviewPlatform>('instagram');
  const [format, setFormat] = useState<PreviewFormat>('post');

  const renderInstagramPost = () => (
    <div className="w-full max-w-[380px] bg-black rounded-xl overflow-hidden shadow-2xl border border-white/5 animate-in zoom-in-95 duration-300">
      <div className="p-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-400 to-fuchsia-600 p-0.5">
            <div className="w-full h-full rounded-full bg-black border-2 border-black flex items-center justify-center overflow-hidden">
              <Gem className="w-4 h-4 text-[#E6BD37]" />
            </div>
          </div>
          <div>
            <p className="text-[11px] font-bold text-white leading-tight">lumina_gems</p>
            <p className="text-[9px] text-white/60 leading-tight">Sponsored</p>
          </div>
        </div>
        <MoreHorizontal className="w-4 h-4 text-white" />
      </div>
      <div className="aspect-square bg-white flex items-center justify-center overflow-hidden">
        <img src={ad.url} alt="Post Preview" className="w-full h-full object-cover" />
      </div>
      <div className="bg-[#E6BD37] px-4 py-2 flex items-center justify-between group cursor-pointer">
        <span className="text-[11px] font-bold text-black uppercase tracking-wider">Shop Now</span>
        <ChevronDown className="w-4 h-4 text-black -rotate-90" />
      </div>
      <div className="p-3 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Heart className="w-5 h-5 text-white" />
            <MessageCircle className="w-5 h-5 text-white" />
            <Send className="w-5 h-5 text-white" />
          </div>
          <Bookmark className="w-5 h-5 text-white" />
        </div>
        <div className="space-y-1">
          <p className="text-[11px] text-white"><span className="font-bold">lumina_gems</span> Unveil the brilliance of our latest collection. ✨</p>
          <p className="text-[9px] text-white/40 uppercase tracking-tighter">View all 24 comments</p>
        </div>
      </div>
    </div>
  );

  const renderInstagramStory = () => (
    <div className="h-[580px] w-[320px] bg-black rounded-[40px] overflow-hidden relative shadow-2xl border border-white/10 animate-in zoom-in-95 duration-300">
      <div className="absolute top-4 left-4 right-4 flex gap-1 z-10">
        <div className="h-0.5 flex-1 bg-white"></div>
        <div className="h-0.5 flex-1 bg-white/30"></div>
        <div className="h-0.5 flex-1 bg-white/30"></div>
      </div>
      <div className="absolute top-8 left-4 flex items-center gap-3 z-10">
        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center border border-white/20 overflow-hidden">
          <Gem className="w-4 h-4 text-[#E6BD37]" />
        </div>
        <div>
          <p className="text-[11px] font-bold text-white leading-tight">lumina_gems</p>
          <p className="text-[9px] text-white/60 leading-tight">Sponsored</p>
        </div>
      </div>
      <div className="h-full w-full">
        <img src={ad.url} alt="Story Preview" className="w-full h-full object-cover" />
      </div>
      <div className="absolute bottom-6 left-0 right-0 px-4 flex flex-col items-center gap-4 z-10">
        <div className="w-full bg-[#E6BD37] text-black py-3 rounded-xl flex items-center justify-center font-bold text-xs uppercase tracking-widest shadow-lg">
          Shop Now
        </div>
        <div className="w-full flex items-center gap-4">
          <div className="flex-1 h-11 border border-white/30 rounded-full px-4 flex items-center text-white/60 text-xs">
            Send message
          </div>
          <Send className="w-6 h-6 text-white" />
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 pointer-events-none"></div>
    </div>
  );

  const renderFacebookFeed = () => (
    <div className="w-full max-w-[420px] bg-[#242526] rounded-lg overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
      <div className="p-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center overflow-hidden border border-white/10">
            <Gem className="w-5 h-5 text-[#E6BD37]" />
          </div>
          <div>
            <p className="text-[13px] font-bold text-white leading-none">Lumina Gems</p>
            <div className="flex items-center gap-1 mt-1">
              <p className="text-[11px] text-white/60 leading-none">Sponsored</p>
              <span className="text-white/40 leading-none">·</span>
              <Globe className="w-2.5 h-2.5 text-white/60" />
            </div>
          </div>
        </div>
        <MoreHorizontal className="w-5 h-5 text-white/60" />
      </div>
      <div className="px-3 pb-3">
        <p className="text-[13px] text-white leading-snug">Elegance in every detail. Discover the craft of true luxury jewellery. #LuminaGems #LuxuryAds</p>
      </div>
      <div className="aspect-square bg-white flex items-center justify-center overflow-hidden">
        <img src={ad.url} alt="FB Feed Preview" className="w-full h-full object-cover" />
      </div>
      <div className="bg-[#3a3b3c] p-3 flex items-center justify-between">
        <div className="space-y-0.5">
          <p className="text-[11px] text-white/60 uppercase font-bold tracking-tighter">LUMINAGEMS.COM</p>
          <p className="text-[15px] text-white font-bold leading-tight">The 2024 Atelier Collection</p>
        </div>
        <button className="bg-[#4b4c4f] px-4 py-2 rounded-md text-[13px] font-bold text-white hover:bg-[#5a5b5e] transition-colors">
          Shop Now
        </button>
      </div>
      <div className="px-3 py-1 flex items-center gap-1 text-[12px] text-white/60 border-b border-white/5">
        <div className="flex -space-x-1">
          <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center z-10 border border-[#242526]"><ThumbsUp className="w-2 h-2 text-white fill-current" /></div>
          <div className="w-4 h-4 bg-red-500 rounded-full flex items-center justify-center border border-[#242526]"><Heart className="w-2 h-2 text-white fill-current" /></div>
        </div>
        <span>2.4K</span>
      </div>
      <div className="flex items-center justify-around py-1">
        <button className="flex items-center gap-2 py-2 px-6 rounded-md hover:bg-white/5 transition-colors text-[12px] font-bold text-white/60"><ThumbsUp className="w-4 h-4" /> Like</button>
        <button className="flex items-center gap-2 py-2 px-6 rounded-md hover:bg-white/5 transition-colors text-[12px] font-bold text-white/60"><MessageCircle className="w-4 h-4" /> Comment</button>
        <button className="flex items-center gap-2 py-2 px-6 rounded-md hover:bg-white/5 transition-colors text-[12px] font-bold text-white/60"><Share2 className="w-4 h-4" /> Share</button>
      </div>
    </div>
  );

  const renderFacebookStory = () => (
    <div className="h-[580px] w-[320px] bg-black rounded-[12px] overflow-hidden relative shadow-2xl border border-white/10 animate-in zoom-in-95 duration-300">
      <div className="absolute top-4 left-4 right-4 flex gap-1 z-10">
        <div className="h-0.5 flex-1 bg-white"></div>
        <div className="h-0.5 flex-1 bg-white/30"></div>
      </div>
      <div className="absolute top-8 left-4 flex items-center gap-3 z-10">
        <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20 overflow-hidden p-0.5">
          <div className="w-full h-full rounded-full bg-[#1877F2] flex items-center justify-center">
             <Gem className="w-5 h-5 text-white" />
          </div>
        </div>
        <div>
          <p className="text-[13px] font-bold text-white leading-tight drop-shadow-md">Lumina Gems</p>
          <div className="flex items-center gap-1 mt-0.5">
            <p className="text-[10px] text-white/80 leading-tight">Sponsored</p>
            <Globe className="w-2 h-2 text-white/80" />
          </div>
        </div>
        <div className="ml-auto flex items-center gap-2">
           <MoreVertical className="w-5 h-5 text-white drop-shadow-md" />
           <X onClick={onClose} className="w-5 h-5 text-white cursor-pointer drop-shadow-md" />
        </div>
      </div>
      <div className="h-full w-full">
        <img src={ad.url} alt="FB Story Preview" className="w-full h-full object-cover" />
      </div>
      <div className="absolute bottom-6 left-0 right-0 px-4 flex flex-col items-center gap-4 z-10">
        <button className="w-full bg-[#1877F2] text-white py-3 rounded-md flex items-center justify-center font-bold text-sm shadow-xl">
          Shop Now
        </button>
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 pointer-events-none"></div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-2xl bg-[#121212] rounded-[40px] overflow-hidden shadow-2xl border border-white/10 flex flex-col h-[85vh]">
        <div className="absolute top-6 right-6 z-10">
          <button onClick={onClose} className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-8 border-b border-white/10 flex flex-col gap-6">
          <div className="flex items-center justify-center gap-8">
            <button 
              onClick={() => setPlatform('instagram')}
              className={`flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] transition-all pb-2 border-b-2 ${platform === 'instagram' ? 'text-[#E6BD37] border-[#E6BD37]' : 'text-white/40 border-transparent hover:text-white'}`}
            >
              <Instagram className="w-4 h-4" /> Instagram
            </button>
            <button 
              onClick={() => setPlatform('facebook')}
              className={`flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] transition-all pb-2 border-b-2 ${platform === 'facebook' ? 'text-[#E6BD37] border-[#E6BD37]' : 'text-white/40 border-transparent hover:text-white'}`}
            >
              <Facebook className="w-4 h-4" /> Facebook
            </button>
          </div>

          <div className="flex justify-center gap-3">
            <button 
              onClick={() => setFormat('post')}
              className={`px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${format === 'post' ? 'bg-white text-black' : 'bg-white/5 text-white/40 hover:bg-white/10'}`}
            >
              {platform === 'instagram' ? 'Post Feed' : 'Facebook Feed'}
            </button>
            <button 
              onClick={() => setFormat('story')}
              className={`px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${format === 'story' ? 'bg-white text-black' : 'bg-white/5 text-white/40 hover:bg-white/10'}`}
            >
              {platform === 'instagram' ? 'Story' : 'Facebook Story'}
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-8 flex items-center justify-center bg-[#000]">
          {platform === 'instagram' && format === 'post' && renderInstagramPost()}
          {platform === 'instagram' && format === 'story' && renderInstagramStory()}
          {platform === 'facebook' && format === 'post' && renderFacebookFeed()}
          {platform === 'facebook' && format === 'story' && renderFacebookStory()}
        </div>

        <div className="p-6 bg-[#1A1A1A] text-center border-t border-white/5">
          <p className="text-[10px] text-white/40 font-bold uppercase tracking-[0.2em]">
            Visualization only • Ad design optimized for {platform}
          </p>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [sourceImage, setSourceImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedAds, setGeneratedAds] = useState<GeneratedAd[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [previewAd, setPreviewAd] = useState<GeneratedAd | null>(null);

  const [config, setConfig] = useState<AdConfiguration>({
    angles: [AdAngle.FRONT],
    withModel: false, // Defaulted to without model as per request
    platform: 'instagram',
    aspectRatio: AspectRatio.SQUARE,
    randomAspectRatio: false,
    quantity: 3,
    additionalPrompt: ''
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setSourceImage(reader.result as string);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleAngle = (angle: AdAngle) => {
    setConfig(prev => ({
      ...prev,
      angles: prev.angles.includes(angle)
        ? prev.angles.filter(a => a !== angle)
        : [...prev.angles, angle]
    }));
  };

  const downloadImage = (url: string, id: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = `Lumina_Ad_${id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleGenerate = async () => {
    if (!sourceImage || config.angles.length === 0) return;
    setIsGenerating(true);
    setError(null);
    const newAds: GeneratedAd[] = [];

    try {
      for (let i = 0; i < config.quantity; i++) {
        const angle = config.angles[i % config.angles.length];
        const resultUrl = await generateJewelleryAd(sourceImage, config, angle);
        newAds.push({
          id: Math.random().toString(36).substr(2, 9),
          url: resultUrl,
          angle: angle,
          timestamp: Date.now()
        });
      }
      setGeneratedAds(prev => [...newAds, ...prev]);
    } catch (err) {
      setError("AI Studio connection timed out. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const isBtnActive = sourceImage && !isGenerating && config.angles.length > 0;

  return (
    <div className="h-screen flex flex-col bg-[#FAF9F6] text-[#1A1A1A]">
      {previewAd && <SocialPreviewModal ad={previewAd} onClose={() => setPreviewAd(null)} />}

      <nav className="h-20 w-full flex items-center justify-between px-8 bg-white border-b border-gray-100 shrink-0 z-50">
        <div className="flex items-center gap-4">
          <div className="bg-[#E6BD37] p-2 rounded-lg shadow-sm">
            <Gem className="text-white w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-2xl font-serif font-bold tracking-tight leading-none text-[#1A1A1A]">Lumina Gems</h1>
            <span className="text-[10px] font-bold tracking-[0.3em] text-[#E6BD37] uppercase">Luxury Ad Creator</span>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-6">
          <span className="text-xs font-semibold text-gray-400 hover:text-[#E6BD37] cursor-pointer transition-colors">Documentation</span>
          <span className="text-xs font-semibold text-gray-400 hover:text-[#E6BD37] cursor-pointer transition-colors">Pricing</span>
          <div className="w-10 h-10 rounded-full bg-gray-100 border border-gray-200 overflow-hidden">
             <div className="w-full h-full bg-[#E6BD37]/10 flex items-center justify-center text-[#E6BD37] font-bold text-xs">LG</div>
          </div>
        </div>
      </nav>

      <div className="flex flex-1 overflow-hidden">
        {/* SIDEBAR WRAPPER: Fixed at bottom */}
        <aside className="w-[360px] h-full flex flex-col border-r border-gray-100 bg-white shadow-xl shrink-0">
          {/* Scrollable Content Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-7 custom-scrollbar">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-[12px] font-bold text-[#1A1A1A] uppercase tracking-wider">1. Upload Jewellery image</label>
                {sourceImage && (
                  <button onClick={() => setSourceImage(null)} className="text-[10px] font-bold text-red-500 hover:text-red-600 transition-colors uppercase">Clear</button>
                )}
              </div>
              <div className={`relative group border-2 border-dashed rounded-2xl p-1.5 transition-all cursor-pointer mx-auto w-full ${sourceImage ? 'border-[#E6BD37]/40 bg-[#E6BD37]/5' : 'border-gray-200 hover:border-[#E6BD37]/40'}`}>
                <input type="file" className="absolute inset-0 w-full h-full opacity-0 z-10 cursor-pointer" onChange={handleFileUpload} accept="image/*" />
                {sourceImage ? (
                  <div className="aspect-[16/9] rounded-xl overflow-hidden bg-white shadow-inner">
                    <img src={sourceImage} alt="Jewellery" className="w-full h-full object-contain" />
                    <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <RefreshCw className="text-white drop-shadow-md w-5 h-5" />
                    </div>
                  </div>
                ) : (
                  <div className="py-4 flex flex-col items-center justify-center text-center space-y-2">
                    <div className="w-8 h-8 rounded-full border border-[#E6BD37]/20 flex items-center justify-center">
                      <Camera className="w-4 h-4 text-[#E6BD37]/60" />
                    </div>
                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Select Photo</p>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[12px] font-bold text-[#1A1A1A] uppercase tracking-wider block">2. Select image angles</label>
              <div className="grid grid-cols-2 gap-2">
                {Object.values(AdAngle).map((angle) => (
                  <button
                    key={angle}
                    onClick={() => toggleAngle(angle)}
                    className={`text-[9px] py-2.5 rounded-lg border font-bold uppercase tracking-wider transition-all ${
                      config.angles.includes(angle)
                        ? 'bg-[#E6BD37] border-transparent text-white shadow-md'
                        : 'bg-white border-gray-100 text-[#777] hover:border-[#E6BD37]/40'
                    }`}
                  >
                    {angle}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[12px] font-bold text-[#1A1A1A] uppercase tracking-wider block">3. Images with / without model</label>
              <div className="flex bg-gray-50 p-1 rounded-xl border border-gray-100">
                <button 
                  onClick={() => setConfig({...config, withModel: true})}
                  className={`flex-1 py-2 rounded-lg text-[10px] font-bold uppercase transition-all ${config.withModel ? 'bg-white text-[#E6BD37] shadow-sm' : 'text-gray-400'}`}
                >
                  With Model
                </button>
                <button 
                  onClick={() => setConfig({...config, withModel: false})}
                  className={`flex-1 py-2 rounded-lg text-[10px] font-bold uppercase transition-all ${!config.withModel ? 'bg-white text-[#E6BD37] shadow-sm' : 'text-gray-400'}`}
                >
                  Without Model
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[12px] font-bold text-[#1A1A1A] uppercase tracking-wider block">4. Image aspect ratio</label>
              <div className="relative">
                <select 
                  disabled={config.randomAspectRatio}
                  className={`w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 text-[11px] font-bold text-[#4A4A4A] focus:ring-0 appearance-none outline-none ${config.randomAspectRatio ? 'opacity-50 cursor-not-allowed' : ''}`}
                  value={config.aspectRatio}
                  onChange={(e) => setConfig({...config, aspectRatio: e.target.value as AspectRatio})}
                >
                  {Object.values(AspectRatio).map(ratio => (
                    <option key={ratio} value={ratio}>{ratio}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 pointer-events-none" />
              </div>
              <div className="flex items-center gap-2 px-1">
                <input 
                  type="checkbox" 
                  id="randomAspect"
                  className="w-4 h-4 rounded border-gray-300 text-[#E6BD37] focus:ring-[#E6BD37] cursor-pointer transition-colors"
                  checked={config.randomAspectRatio}
                  onChange={(e) => setConfig({...config, randomAspectRatio: e.target.checked})}
                />
                <label htmlFor="randomAspect" className="text-[10px] font-bold text-gray-500 uppercase cursor-pointer select-none">Random aspect ratio</label>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[12px] font-bold text-[#1A1A1A] uppercase tracking-wider block">5. No of images (max 6)</label>
              <div className="flex items-center gap-3">
                <input 
                  type="range" 
                  min="1" 
                  max="6" 
                  step="1"
                  className="flex-1 accent-[#E6BD37] h-1.5 rounded-lg appearance-none bg-gray-200 cursor-pointer"
                  value={config.quantity}
                  onChange={(e) => setConfig({...config, quantity: parseInt(e.target.value)})}
                />
                <div className="w-10 h-10 rounded-xl border border-gray-100 bg-gray-50 flex items-center justify-center font-bold text-[#E6BD37] text-sm">
                  {config.quantity}
                </div>
              </div>
            </div>

            <div className="space-y-2 pb-4">
              <label className="text-[10px] font-bold text-[#777] uppercase tracking-wider flex items-center gap-2">
                <Settings2 className="w-3 h-3 text-[#E6BD37]" /> Optional Context
              </label>
              <textarea 
                className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2 text-xs focus:ring-1 focus:ring-[#E6BD37]/20 outline-none transition-all placeholder:text-gray-300 italic font-serif"
                rows={2}
                placeholder="e.g. Silk background, golden hour..."
                value={config.additionalPrompt}
                onChange={(e) => setConfig({...config, additionalPrompt: e.target.value})}
              />
            </div>
          </div>

          {/* FIXED BOTTOM ACTION AREA */}
          <div className="p-6 border-t border-gray-100 bg-gray-50/50">
            <button 
              onClick={handleGenerate}
              disabled={!isBtnActive}
              className={`w-full py-4 rounded-xl flex items-center justify-center gap-3 font-bold transition-all shadow-lg active:scale-[0.98] ${
                !isBtnActive
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
                  : 'bg-[#E6BD37] text-white shadow-[#E6BD37]/20 hover:brightness-105'
              }`}
            >
              {isGenerating ? (
                <RefreshCw className="w-5 h-5 animate-spin" />
              ) : (
                <Sparkles 
                  className={`w-5 h-5 transition-all duration-300 ${
                    isBtnActive 
                      ? 'fill-white text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] animate-icon-blink' 
                      : 'text-gray-400'
                  }`} 
                />
              )}
              <span className="uppercase tracking-[0.2em] text-[12px]">generate images</span>
            </button>
            {error && <p className="mt-4 text-[10px] text-red-500 font-bold uppercase tracking-widest text-center">{error}</p>}
          </div>
        </aside>

        {/* MAIN DISPLAY SECTION */}
        <main className="flex-1 overflow-y-auto p-8 lg:p-12 scroll-smooth">
          <header className="mb-10 flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-serif font-bold italic leading-none text-[#1A1A1A]">Campaign Gallery</h2>
              <div className="flex items-center gap-3 mt-3">
                <div className="h-px w-8 bg-[#E6BD37]"></div>
                <p className="text-[9px] font-bold tracking-[0.4em] uppercase text-[#E6BD37]">AI Precision Renders</p>
              </div>
            </div>
            {generatedAds.length > 0 && (
              <button 
                onClick={() => setGeneratedAds([])}
                className="text-[10px] font-bold text-gray-400 hover:text-red-500 transition-colors uppercase tracking-widest flex items-center gap-2"
              >
                <Trash2 className="w-4 h-4" /> Reset Gallery
              </button>
            )}
          </header>

          {generatedAds.length === 0 ? (
            <div className="h-[calc(100vh-250px)] flex flex-col items-center justify-center text-center opacity-25 select-none">
              <div className="w-20 h-20 rounded-full border border-[#E6BD37]/20 flex items-center justify-center mb-6">
                <ImageIcon className="w-8 h-8 text-[#E6BD37]" />
              </div>
              <h3 className="text-xl font-serif italic">The atelier is ready.</h3>
              <p className="max-w-xs text-[10px] font-bold uppercase tracking-[0.3em] mt-3">Upload your jewellery masterpiece to begin.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-6 lg:gap-8">
              {generatedAds.map((ad) => (
                <div key={ad.id} className="group flex flex-col space-y-4 animate-in fade-in zoom-in-95 duration-500">
                  <div className="relative aspect-[4/5] bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-[#E6BD37]/10 transition-all duration-500 border border-gray-100">
                    <img src={ad.url} alt={ad.angle} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                    <div className="absolute top-4 left-4">
                      <div className="bg-black/25 backdrop-blur-md border border-white/20 text-white px-3 py-1.5 rounded-full text-[8px] font-bold uppercase tracking-widest">
                        {ad.angle}
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center p-6 gap-3 backdrop-blur-[1px]">
                      <button 
                        onClick={() => setPreviewAd(ad)}
                        className="w-full bg-white text-black py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-[#E6BD37] hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0"
                      >
                        <Eye className="w-4 h-4" /> Live Preview
                      </button>
                      <button 
                        onClick={() => downloadImage(ad.url, ad.id)}
                        className="w-full border border-white/30 text-white py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-white hover:text-black transition-all transform translate-y-4 group-hover:translate-y-0 delay-75"
                      >
                        <Download className="w-4 h-4" /> Export Ad
                      </button>
                    </div>
                  </div>
                  <div className="px-1 flex items-center justify-between">
                    <div>
                      <p className="text-[8px] font-bold text-[#E6BD37] uppercase tracking-[0.2em] mb-0.5">Perspective</p>
                      <h4 className="font-serif italic text-base text-[#1A1A1A]">{ad.angle}</h4>
                    </div>
                    <div className="w-8 h-8 border border-[#E6BD37]/10 rounded-full flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#E6BD37]" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
