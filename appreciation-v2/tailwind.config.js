/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display:  ['"Cinzel Decorative"','serif'],
        serif:    ['"Cormorant Garamond"','serif'],
        body:     ['"Jost"','sans-serif'],
        script:   ['"Dancing Script"','cursive'],
      },
      colors: {
        gold:  { 100:'#FDF6E3',200:'#F5E6BE',300:'#E8C97A',400:'#D4AF6A',500:'#B8860B',600:'#9A6F0A',700:'#7A5508' },
        ink:   { 900:'#060606',800:'#101010',700:'#1A1A1A',600:'#252525',500:'#333333' },
        cream: '#F9F4EB',
        parchment: '#EDE0C4',
        ember: '#8B1A1A',
      },
      keyframes: {
        flicker: {
          '0%,100%':{ opacity:'1', transform:'scaleY(1) scaleX(1)' },
          '25%':     { opacity:'.9',transform:'scaleY(1.04) scaleX(.97)' },
          '50%':     { opacity:'.95',transform:'scaleY(.98) scaleX(1.02)' },
          '75%':     { opacity:'1', transform:'scaleY(1.02) scaleX(.98)' },
        },
        candleGlow: {
          '0%,100%':{ boxShadow:'0 0 60px 20px rgba(255,160,30,0.12), 0 0 120px 60px rgba(255,100,10,0.06)' },
          '50%':    { boxShadow:'0 0 80px 30px rgba(255,180,50,0.18), 0 0 160px 80px rgba(255,120,20,0.09)' },
        },
        petalFall: {
          '0%':   { transform:'translateY(-60px) translateX(0px) rotate(0deg)', opacity:'0' },
          '10%':  { opacity:'0.7' },
          '90%':  { opacity:'0.5' },
          '100%': { transform:'translateY(110vh) translateX(80px) rotate(720deg)', opacity:'0' },
        },
        envelopeFlap: {
          '0%':  { transform:'rotateX(0deg)' },
          '100%':{ transform:'rotateX(-180deg)' },
        },
        scrollUnroll: {
          '0%':  { clipPath:'inset(0 0 100% 0)', opacity:'0' },
          '100%':{ clipPath:'inset(0 0 0% 0)',   opacity:'1' },
        },
        scrollTop: {
          '0%':  { transform:'translateY(0px) scaleY(1)' },
          '100%':{ transform:'translateY(-32px) scaleY(0.3)' },
        },
        scrollBottom: {
          '0%':  { transform:'translateY(0px) scaleY(1)' },
          '100%':{ transform:'translateY(32px) scaleY(0.3)' },
        },
        shimmerSweep: {
          '0%':  { backgroundPosition:'-200% center' },
          '100%':{ backgroundPosition:'200% center' },
        },
        floatUp: {
          '0%,100%':{ transform:'translateY(0px)' },
          '50%':    { transform:'translateY(-10px)' },
        },
        inkWrite: {
          '0%':  { strokeDashoffset:'800' },
          '100%':{ strokeDashoffset:'0' },
        },
        sealDrop: {
          '0%':  { transform:'scale(0) rotate(-200deg)', opacity:'0' },
          '70%': { transform:'scale(1.15) rotate(10deg)', opacity:'1' },
          '100%':{ transform:'scale(1) rotate(0deg)',     opacity:'1' },
        },
        fadeSlideUp: {
          '0%':  { opacity:'0', transform:'translateY(20px)' },
          '100%':{ opacity:'1', transform:'translateY(0)' },
        },
        pulseRing: {
          '0%':  { transform:'scale(1)',   opacity:'0.4' },
          '100%':{ transform:'scale(1.6)', opacity:'0' },
        },
      },
      animation: {
        flicker:     'flicker 3s ease-in-out infinite',
        candleGlow:  'candleGlow 3s ease-in-out infinite',
        petalFall:   'petalFall linear infinite',
        shimmerSweep:'shimmerSweep 4s linear infinite',
        floatUp:     'floatUp 5s ease-in-out infinite',
        sealDrop:    'sealDrop 0.8s cubic-bezier(0.34,1.56,0.64,1) forwards',
        fadeSlideUp: 'fadeSlideUp 0.7s ease forwards',
        pulseRing:   'pulseRing 2s ease-out infinite',
        inkWrite:    'inkWrite 2s ease forwards',
        scrollUnroll:'scrollUnroll 1.2s cubic-bezier(0.16,1,0.3,1) forwards',
        scrollTop:   'scrollTop 0.9s cubic-bezier(0.16,1,0.3,1) forwards',
        scrollBottom:'scrollBottom 0.9s cubic-bezier(0.16,1,0.3,1) forwards',
      },
    },
  },
  plugins: [],
}
