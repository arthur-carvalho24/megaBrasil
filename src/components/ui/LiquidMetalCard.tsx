import { liquidMetalFragmentShader, ShaderMount } from '@paper-design/shaders';
import type React from 'react';
import { useEffect, useRef, useState } from 'react';

interface LiquidMetalCardProps {
  children: React.ReactNode;
  className?: string;
  wrapperClassName?: string;
  borderRadius?: string;
}

// Instância única compartilhada de WebGL para não derrubar o fundo <MoltenMetal />
let sharedHost: HTMLDivElement | null = null;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let sharedMount: any = null;

function getSharedShaderCanvas(): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null;

  if (!sharedHost) {
    sharedHost = document.createElement('div');
    sharedHost.style.position = 'fixed';
    sharedHost.style.top = '-9999px';
    sharedHost.style.left = '-9999px';
    sharedHost.style.width = '512px';
    sharedHost.style.height = '256px';
    sharedHost.style.pointerEvents = 'none';
    sharedHost.style.opacity = '0';
    document.body.appendChild(sharedHost);

    try {
      sharedMount = new ShaderMount(
        sharedHost,
        liquidMetalFragmentShader,
        {
          u_repetition: 4,
          u_softness: 0.45,
          u_shiftRed: 0.35,
          u_shiftBlue: 0.0,
          u_distortion: 0.06,
          u_contour: 0,
          u_angle: 45,
          u_scale: 4,
          u_shape: 0,
          u_offsetX: 0.1,
          u_offsetY: -0.1,
        },
        undefined,
        1.15
      );
    } catch (error) {
      console.error('Erro ao iniciar ShaderMount compartilhado:', error);
    }
  }

  return sharedHost.querySelector('canvas');
}

export function LiquidMetalCard({
  children,
  className = '',
  wrapperClassName = '',
  borderRadius = '1rem',
}: LiquidMetalCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!isHovered) return;

    const sourceCanvas = getSharedShaderCanvas();
    const targetCanvas = canvasRef.current;
    if (!sourceCanvas || !targetCanvas) return;

    const ctx = targetCanvas.getContext('2d');
    if (!ctx) return;

    sharedMount?.setSpeed?.(1.35);

    let rafId = 0;
    const render = () => {
      const w = Math.max(1, targetCanvas.clientWidth);
      const h = Math.max(1, targetCanvas.clientHeight);

      if (targetCanvas.width !== w || targetCanvas.height !== h) {
        targetCanvas.width = w;
        targetCanvas.height = h;
      }

      if (sourceCanvas.width > 0 && sourceCanvas.height > 0) {
        ctx.globalCompositeOperation = 'source-over';
        ctx.drawImage(sourceCanvas, 0, 0, w, h);

        // Converte o metal líquido prateado em Ouro 24k metálico
        ctx.globalCompositeOperation = 'multiply';
        ctx.fillStyle = '#F7C948';
        ctx.fillRect(0, 0, w, h);

        ctx.globalCompositeOperation = 'screen';
        ctx.fillStyle = 'rgba(212, 160, 23, 0.28)';
        ctx.fillRect(0, 0, w, h);

        ctx.globalCompositeOperation = 'source-over';
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, [isHovered]);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        borderRadius,
        padding: '3px',
      }}
      className={`relative transition-all duration-300 ${
        isHovered
          ? '-translate-y-0.5 shadow-[0_0_32px_rgba(234,179,8,0.45)]'
          : 'bg-gradient-to-br from-[#FDE047]/65 via-[#9A6B16]/35 to-[#D4AF37]/65'
      } ${wrapperClassName}`}
    >
      {/* Camada 1 (z-10): Borda em Ouro Líquido ativada no hover */}
      <canvas
        ref={canvasRef}
        style={{
          borderRadius,
          opacity: isHovered ? 1 : 0,
          transition: 'opacity 0.25s ease',
        }}
        className="pointer-events-none absolute inset-0 z-10 h-full w-full block"
      />

      {/* Camada 2 (z-20): Placa interna escura que deixa apenas a borda dourada exposta */}
      <div
        style={{
          borderRadius: `calc(${borderRadius} - 3px)`,
        }}
        className={`relative z-20 h-full w-full bg-gradient-to-b from-[#112244] to-[#0A1428] ${className}`}
      >
        {children}
      </div>
    </div>
  );
}