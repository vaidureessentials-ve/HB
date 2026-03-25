import React, { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';

const MoneyAnimation = ({ onClose }) => {
  const canvasRef = useRef(null);
  const animationFrameRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 80;
    const colors = ['#FFD700', '#F0E68C', '#B8860B'];

    // Load images
    const assets = [
      '/birthday_1.jpg',
      '/birthday_2.jpg',
      '/flow_1.jpg',
      '/flow_2.jpg',
      '/flow_3.jpg',
      '/flow_4.jpg',
      '/flow_5.jpg',
      '/flow_6.jpg'
    ];
    
    const photoImages = assets.map(src => {
      const img = new Image();
      img.src = src;
      return img;
    });

    const photoCount = 8;
    const isMobile = canvas.width < 768;

    class Particle {
      constructor(isSpecialPhoto = false, index = 0) {
        this.isSpecialPhoto = isSpecialPhoto;
        this.index = index;
        this.reset();
      }

      reset() {
        if (this.isSpecialPhoto) {
          this.type = 'photo';
          this.width = isMobile ? 140 : 180;
          this.height = isMobile ? 180 : 240;
          this.img = photoImages[this.index % photoImages.length];
          
          // Spread photos across the screen
          const spacing = canvas.width / (photoCount + 1);
          this.x = spacing * (this.index + 1);
          const staggerY = isMobile ? 250 : 200;
          this.y = canvas.height + (this.index * staggerY); 
          
          this.vx = 0;
          this.vy = isMobile ? -2.5 : -3.5; 
          this.gravity = 0;
          this.r = 0; // Perfectly straight
          this.vr = 0;
          this.opacity = 1;
        } else {
          this.type = Math.random() > 0.4 ? 'coin' : 'note';
          this.x = canvas.width / 2;
          this.y = canvas.height / 2;
          this.vx = (Math.random() - 0.5) * 20;
          this.vy = (Math.random() - 0.8) * 25;
          this.width = this.type === 'coin' ? 15 : 45;
          this.height = this.type === 'coin' ? 15 : 20;
          this.r = Math.random() * 2 * Math.PI;
          this.vr = (Math.random() - 0.5) * 0.1;
          this.gravity = 0.25;
          this.color = colors[Math.floor(Math.random() * colors.length)];
          this.opacity = 1;
        }

        this.noteValue = ['₹500', '₹2000', '₹200'][Math.floor(Math.random() * 3)];
        this.noteColor = this.noteValue === '₹2000' ? '#e1bee7' : (this.noteValue === '₹500' ? '#dcedc8' : '#fff9c4');
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += this.gravity;
        this.r += this.vr;
        
        if (this.isSpecialPhoto) {
          // Keep photos visible longer
          if (this.y < 100) this.opacity -= 0.005;
        } else {
          this.opacity -= 0.005;
        }
      }

      draw() {
        if (this.opacity <= 0) return;
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.r);
        ctx.globalAlpha = Math.max(0, this.opacity);

        if (this.type === 'photo') {
          ctx.shadowBlur = 20;
          ctx.shadowColor = 'rgba(16, 185, 129, 0.4)';
          ctx.fillStyle = 'white';
          ctx.fillRect(-this.width/2 - 6, -this.height/2 - 6, this.width + 12, this.height + 12);
          
          if (this.img && this.img.complete) {
            ctx.drawImage(this.img, -this.width/2, -this.height/2, this.width, this.height);
          }
        } else if (this.type === 'coin') {
          const gradient = ctx.createRadialGradient(-this.width/4, -this.width/4, 0, 0, 0, this.width/2);
          gradient.addColorStop(0, '#FFFACD');
          gradient.addColorStop(0.4, '#FFD700');
          gradient.addColorStop(1, '#B8860B');
          
          ctx.beginPath();
          ctx.arc(0, 0, this.width / 2, 0, Math.PI * 2);
          ctx.fillStyle = gradient;
          ctx.fill();
          ctx.strokeStyle = '#8B4513';
          ctx.lineWidth = 1;
          ctx.stroke();
        } else {
          ctx.fillStyle = this.noteColor;
          ctx.fillRect(-this.width / 2, -this.height / 2, this.width, this.height);
          ctx.fillStyle = 'rgba(16, 185, 129, 0.05)';
          ctx.fillRect(-this.width / 2, -this.height / 2, this.width, this.height);
          ctx.strokeStyle = 'rgba(0,0,0,0.1)';
          ctx.strokeRect(-this.width / 2, -this.height / 2, this.width, this.height);
          ctx.fillStyle = 'rgba(0,0,0,0.7)';
          ctx.font = 'bold 8px Arial';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(this.noteValue, 0, 0);
        }

        ctx.restore();
      }
    }

    // Only create 8 special vertical photos (removed random coins/notes)
    for (let i = 0; i < photoCount; i++) {
      particles.push(new Particle(true, i));
    }

    const frame = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      let allGone = true;
      particles.forEach(p => {
        if (p.opacity > 0) {
          p.update();
          p.draw();
          allGone = false;
        }
      });

      if (!allGone) {
        animationFrameRef.current = requestAnimationFrame(frame);
      }
    };

    frame();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[100] pointer-events-none">
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
};

export default MoneyAnimation;
