async function sha1(message: string) {
  const encoder = new TextEncoder();
  const data = encoder.encode(message);
  const hashBuffer = await crypto.subtle.digest("SHA-1", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

export async function uploadToCloudinary(file: File): Promise<string> {
  // If VITE_USE_LOCAL_UPLOAD=true, POST to local upload server instead of Cloudinary
  const useLocal = import.meta.env.VITE_USE_LOCAL_UPLOAD === 'true';
  const localUrl = import.meta.env.VITE_LOCAL_UPLOAD_URL || 'http://localhost:9000/upload';

  if (useLocal) {
    const form = new FormData();
    form.append('file', file);
    const res = await fetch(localUrl, { method: 'POST', body: form });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Local upload failed');
    return data.url;
  }

  // Read env vars from Vite. Make sure to prefix your .env keys with VITE_ when using Vite.
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME as string | undefined;
  const apiKey = import.meta.env.VITE_CLOUDINARY_API_KEY as string | undefined;
  const apiSecret = import.meta.env.VITE_CLOUDINARY_API_SECRET as string | undefined;
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET as string | undefined;

  if (!cloudName) throw new Error('CLOUDINARY_CLOUD_NAME is not set');

  const url = `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`;

  const form = new FormData();
  form.append('file', file);

  if (uploadPreset) {
    // Unsigned upload using upload preset (recommended for client-side uploads)
    form.append('upload_preset', uploadPreset);
    const res = await fetch(url, { method: 'POST', body: form });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error?.message || 'Cloudinary upload failed');
    return data.secure_url || data.url;
  }

  // If no unsigned preset provided, fall back to signed upload using api key/secret.
  // NOTE: embedding API secret in client-side code is insecure. Prefer server-side signing.
  if (!apiKey || !apiSecret) throw new Error('Cloudinary credentials are not set');

  const timestamp = Math.floor(Date.now() / 1000).toString();
  const signatureString = `timestamp=${timestamp}${apiSecret}`;
  const signature = await sha1(signatureString);

  form.append('api_key', apiKey);
  form.append('timestamp', timestamp);
  form.append('signature', signature);

  const res = await fetch(url, { method: 'POST', body: form });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error?.message || 'Cloudinary upload failed');
  return data.secure_url || data.url;
}
