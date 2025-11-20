"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";

interface Scene {
  id: number;
  title: string;
  timestamp: string;
  description: string;
  visualPrompt: string;
  colors: string[];
  gradient: string;
}

const scenes: Scene[] = [
  {
    id: 1,
    title: "THE DREAM SUBURB",
    timestamp: "0:00",
    description: "A cinematic, high-definition 1960s home-movie style shot of a pristine suburban street at golden hour.",
    visualPrompt: "A bright red vintage station wagon drives slowly down a tree-lined street past manicured green lawns and white picket fences. Children are running on the grass in the background. The lighting is warm and nostalgic with a vibrant retro color palette.",
    colors: ["#FF4444", "#FFD700", "#90EE90", "#87CEEB"],
    gradient: "linear-gradient(135deg, #FF6B6B 0%, #FFE66D 50%, #4ECDC4 100%)"
  },
  {
    id: 2,
    title: "THE BOOMING METROPOLIS",
    timestamp: "0:15",
    description: "Low-angle establishing shot looking up at a gleaming, brand-new glass skyscraper in 1960s New York City, reflecting a clear blue sky.",
    visualPrompt: "The camera slowly tilts down to street level to reveal a bustling, energetic scene of vintage yellow taxis driving fast and businessmen in grey suits walking with purpose. The atmosphere is energetic. Technicolor aesthetic, sharp focus, heavy traffic motion, vintage urban energy.",
    colors: ["#FFD700", "#4169E1", "#808080", "#000000"],
    gradient: "linear-gradient(135deg, #1E3A8A 0%, #3B82F6 30%, #FCD34D 70%, #DC2626 100%)"
  },
  {
    id: 3,
    title: "THE ASSEMBLY LINE",
    timestamp: "0:30",
    description: "Wide interior shot of a massive 1960s automotive factory floor bathed in industrial fluorescent lighting.",
    visualPrompt: "Rows of gleaming chrome cars move along automated assembly lines. Workers in uniform move in synchronized rhythm. Sparks fly from welding stations. The camera tracks laterally along the production line, capturing the hypnotic mechanical precision and post-war industrial optimism.",
    colors: ["#C0C0C0", "#FF6600", "#1E90FF", "#F5F5F5"],
    gradient: "linear-gradient(135deg, #434343 0%, #E94057 30%, #F27121 70%, #FFFFFF 100%)"
  }
];

function Scene({ scene, index }: { scene: Scene; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.8, 1, 1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [100, 0, 0, -100]);

  return (
    <motion.div
      ref={ref}
      style={{ opacity, scale, y }}
      className="min-h-screen flex items-center justify-center px-8 py-20"
    >
      <div className="max-w-6xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: false }}
          className="mb-8"
        >
          <div className="text-sm text-gray-400 mb-2 tracking-widest">{scene.timestamp}</div>
          <h2 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight" style={{
            background: scene.gradient,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text"
          }}>
            {scene.title}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          viewport={{ once: false }}
          className="relative rounded-3xl overflow-hidden mb-8"
          style={{
            background: scene.gradient,
            aspectRatio: "16/9"
          }}
        >
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center">
            <div className="text-center p-12">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                viewport={{ once: false }}
                className="text-2xl md:text-3xl font-light leading-relaxed text-white/90"
              >
                {scene.description}
              </motion.div>
            </div>
          </div>

          {/* Film grain effect */}
          <div className="absolute inset-0 opacity-10 mix-blend-overlay pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='4' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
              backgroundSize: "cover"
            }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: false }}
          className="space-y-4"
        >
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
            {scene.visualPrompt}
          </p>
          <div className="flex gap-3 flex-wrap">
            {scene.colors.map((color, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.3, delay: 1 + i * 0.1 }}
                viewport={{ once: false }}
                className="w-16 h-16 rounded-full border-2 border-white/20"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="relative">
      {/* Hero Section */}
      <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="text-center z-10 px-8"
        >
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-7xl md:text-9xl font-bold mb-6 tracking-tighter"
            style={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text"
            }}
          >
            CINEMATIC
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-2xl md:text-4xl text-gray-400 mb-12 tracking-wide"
          >
            A Journey Through Time
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
          >
            <div className="text-sm text-gray-500 mb-4">SCROLL TO BEGIN</div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="text-4xl"
            >
              ↓
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Animated background */}
        <div className="absolute inset-0 -z-10">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full mix-blend-screen"
              style={{
                width: Math.random() * 300 + 50,
                height: Math.random() * 300 + 50,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                background: `radial-gradient(circle, ${scenes[i % scenes.length].colors[i % 4]}40 0%, transparent 70%)`
              }}
              animate={{
                x: [0, Math.random() * 100 - 50],
                y: [0, Math.random() * 100 - 50],
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                repeatType: "reverse"
              }}
            />
          ))}
        </div>
      </div>

      {/* Scenes */}
      {scenes.map((scene, index) => (
        <Scene key={scene.id} scene={scene} index={index} />
      ))}

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: false }}
        className="min-h-screen flex items-center justify-center"
      >
        <div className="text-center">
          <h2 className="text-5xl md:text-7xl font-bold mb-6 text-gray-200">
            THE JOURNEY CONTINUES
          </h2>
          <p className="text-xl text-gray-500">—ar 16:9</p>
        </div>
      </motion.div>
    </main>
  );
}
