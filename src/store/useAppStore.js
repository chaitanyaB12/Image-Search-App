import { create } from 'zustand';

export const useAppStore = create((set) => ({
  selectedImage: null,
  images: [],
  
  setSelectedImage: (image) => set({ selectedImage: image }),
  closeImageModal: () => set({ selectedImage: null }),
  setImages: (images) => set({ images }),
}));
