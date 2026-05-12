export interface MarketPrompt {
  id: string;
  title: string;
  description: string;
  prompt: string;
  category: 'Realistic' | 'Village' | 'Modern' | 'Artistic' | 'Cinematic' | 'Aerial' | '3D';
  image?: string;
}

export const MARKET_PROMPTS: MarketPrompt[] = [
  {
    id: 'realistic-bangladesh',
    title: 'Realistic Farmers Market',
    description: 'A busy rural market in Bangladesh with fresh produce and local farmers.',
    prompt: 'A busy rural farmers market in Bangladesh, fresh vegetables and fruits displayed on wooden stalls, local farmers wearing traditional clothes, colorful umbrellas, morning sunlight, realistic photography style, detailed faces, vibrant atmosphere, cinematic lighting, ultra HD',
    category: 'Realistic',
  },
  {
    id: 'village-roadside',
    title: 'Village Farmers Market',
    description: 'Traditional market beside a dirt road with a warm sunset glow.',
    prompt: 'Traditional village farmers market beside a dirt road, farmers selling tomatoes, cucumbers, bananas, rice, and spices, children walking around, green countryside background, warm sunset lighting, highly detailed, natural colors, realistic style',
    category: 'Village',
  },
  {
    id: 'modern-organic',
    title: 'Modern Organic Market',
    description: 'Eco-friendly stalls with fresh organic vegetables and a clean aesthetic.',
    prompt: 'Modern organic farmers market with eco-friendly stalls, fresh organic vegetables, smiling farmers, baskets full of fruits, customers shopping, green environment, sunny day, realistic DSLR photography, 4k quality',
    category: 'Modern',
  },
  {
    id: 'cartoon-style',
    title: 'Cartoon Style Market',
    description: 'A playful, Pixar-style illustration of a happy farmers market.',
    prompt: 'Cute cartoon farmers market scene, happy farmers selling vegetables and fruits, colorful stalls, animated style, bright cheerful colors, family-friendly illustration, Pixar-style artwork',
    category: 'Artistic',
  },
  {
    id: 'cinematic-rain',
    title: 'Cinematic Farmers Market',
    description: 'A dramatic scene after rain with wet ground reflections and golden hour light.',
    prompt: 'A cinematic farmers market scene after rain, wet ground reflections, farmers arranging fresh produce, dramatic clouds, golden hour sunlight, ultra realistic, depth of field, movie scene composition',
    category: 'Cinematic',
  },
  {
    id: 'night-market',
    title: 'Night Farmers Market',
    description: 'Cozy atmosphere with warm hanging lights and local street food.',
    prompt: 'Night farmers market with warm hanging lights, crowded vegetable stalls, local street food, farmers talking with customers, cozy atmosphere, realistic night photography, detailed textures',
    category: 'Realistic',
  },
  {
    id: 'drone-view',
    title: 'Drone View',
    description: 'An aerial perspective of a sprawling rural market layout.',
    prompt: 'Aerial drone view of a large farmers market in a rural area, colorful stalls arranged in rows, people shopping, green fields surrounding the market, realistic 8k photography',
    category: 'Aerial',
  },
  {
    id: '3d-render',
    title: '3D Render',
    description: 'Stylized 3D visualization with soft sunlight and wooden booths.',
    prompt: '3D render of a farmers market with wooden booths, vegetables, fruits, flowers, farmers and customers, realistic textures, soft sunlight, Blender/Cinema 4D style render',
    category: '3D',
  },
];
