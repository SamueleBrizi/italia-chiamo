import { BUSINESS_CONFIG } from '@/config/business';

/**
 * Ridimensiona una foto caricata (lato lungo max 640px) e la converte in JPEG.
 * Così le immagini restano leggere sul telefono e in archivio.
 * In Fase 2 il file viene caricato su Supabase Storage invece che salvato come testo.
 */
export function resizeImage(file: File, maxSide = BUSINESS_CONFIG.maxImageSide): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) return reject(new Error('Il file non è un’immagine.'));
    if (file.size > 12 * 1024 * 1024) return reject(new Error('Immagine troppo grande (massimo 12 MB).'));
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, maxSide / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * k);
      canvas.height = Math.round(img.height * k);
      const ctx = canvas.getContext('2d');
      if (!ctx) return reject(new Error('Impossibile elaborare l’immagine.'));
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL('image/jpeg', 0.82));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Immagine non leggibile.'));
    };
    img.src = url;
  });
}
