import React, { useEffect, useRef, useMemo } from 'react';

const FloatingImagesBackground = () => {
  const canvasRef = useRef(null);
  const animationFrameRef = useRef(null);

  const images = useMemo(() => {
    const assets = [
      '/flow_1.jpg',
      '/flow_2.jpg',
      '/flow_3.jpg',
      '/flow_4.jpg',
      '/flow_5.jpg',
      '/flow_6.jpg'
    ];
    return assets.map(src => {
      const img = new Image();
      img.src = src;
      return img;
    });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let nextXIndex = 0;
    const xPositions = [0.15, 0.85, 0.50]; // Left, Right, Center
    
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);
    handleResize();

    const particles = [];
    const isMobile = canvas.width < 768;
    const particleCount = isMobile ? 12 : 20; 

    class BackgroundParticle {
      constructor(index) {
        this.reset(true, index);
      }

      reset(initial = false, index = 0) {
        const posIndex = initial ? index : nextXIndex;
        const xPercent = xPositions[posIndex % xPositions.length];
        
        if (!initial) {
          nextXIndex = (nextXIndex + 1) % xPositions.length;
        }
        
        this.x = xPercent * canvas.width;
        // Stagger y position to create the "one by one" vertical spacing
        const staggerY = isMobile ? 300 : 400;
        this.y = initial 
          ? canvas.height + (index * staggerY) 
          : canvas.height + 200;
        
        this.vx = 0; // Properly vertical (no horizontal drift)
        this.vy = -1.2; // Consistent upward flow
        this.r = 0; // Perfectly straight (no tilt)
        this.vr = 0; // No spinning
        
        const isPhoto = Math.random() > 0.2;
        this.type = isPhoto ? 'photo' : 'symbol';
        
        if (this.type === 'photo') {
          this.img = images[Math.floor(Math.random() * images.length)];
          this.width = isMobile ? 120 : 180; 
          this.height = this.width * 1.33;
        } else {
          this.symbol = ['$', '₹', '↑', '₿', '📈'][Math.floor(Math.random() * 5)];
          this.fontSize = isMobile ? 18 : 24;
        }
        
        this.opacity = 0.25; 
      }

      update() {
        this.y += this.vy;

        if (this.y < -400) {
          this.reset();
        }
      }

      draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.r);
        ctx.globalAlpha = this.opacity;

        if (this.type === 'photo') {
          // Photo frame
          ctx.fillStyle = 'white';
          ctx.fillRect(-this.width/2 - 4, -this.height/2 - 4, this.width + 8, this.height + 8);
          
          if (this.img.complete) {
            ctx.drawImage(this.img, -this.width/2, -this.height/2, this.width, this.height);
          }
        } else {
          ctx.fillStyle = '#10b981';
          ctx.font = `bold ${this.fontSize}px Arial`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(this.symbol, 0, 0);
        }

        ctx.restore();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new BackgroundParticle(i));
    }
    // Initialize nextXIndex after initial generation
    nextXIndex = particleCount % xPositions.length;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      animationFrameRef.current = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [images]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
};

export default FloatingImagesBackground;
