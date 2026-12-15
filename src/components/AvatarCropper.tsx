import { useState } from 'react';
import Cropper, { Area } from 'react-easy-crop';

export function AvatarCropper() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedArea, setCroppedArea] = useState<Area | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setImageSrc(reader.result as string);
      setSavedNotice(false);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
      <h2 className="text-lg font-semibold text-white mb-4">Завантаження та обрізання аватара</h2>
      <input
        type="file"
        accept="image/*"
        onChange={onFileChange}
        className="block text-sm text-slate-300 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-blue-600 file:text-white hover:file:bg-blue-500"
      />

      {imageSrc && (
        <div className="mt-4 space-y-3">
          <div className="relative h-56 w-full rounded-xl overflow-hidden bg-slate-950">
            <Cropper
              image={imageSrc}
              crop={crop}
              zoom={zoom}
              aspect={1}
              cropShape="round"
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropComplete={(_, areaPixels) => setCroppedArea(areaPixels)}
            />
          </div>
          <div className="flex items-center justify-between gap-4">
            <input
              type="range"
              min={1}
              max={3}
              step={0.1}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              className="w-40"
            />
            <button
              onClick={() => setSavedNotice(true)}
              className="px-4 py-1.5 text-sm rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white"
            >
              Зберегти область
            </button>
          </div>
          {savedNotice && croppedArea && (
            <p className="text-xs text-emerald-400">
              Область обрізання збережено: {Math.round(croppedArea.width)}×{Math.round(croppedArea.height)} px
            </p>
          )}
        </div>
      )}
    </div>
  );
}
