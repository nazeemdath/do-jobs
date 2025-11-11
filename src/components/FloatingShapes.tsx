export default function FloatingShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Large gradient orbs */}
      <div className="absolute top-[15%] left-[8%] w-96 h-96 rounded-full bg-gradient-to-br from-primary/20 to-transparent blur-3xl animate-float" 
           style={{ animationDelay: '0s', animationDuration: '25s' }} />
      <div className="absolute top-[50%] right-[10%] w-[32rem] h-[32rem] rounded-full bg-gradient-to-bl from-accent/15 to-transparent blur-3xl animate-float" 
           style={{ animationDelay: '3s', animationDuration: '30s' }} />
      <div className="absolute bottom-[10%] left-[20%] w-80 h-80 rounded-full bg-gradient-to-tr from-primary/15 to-transparent blur-3xl animate-float" 
           style={{ animationDelay: '6s', animationDuration: '28s' }} />
      
      {/* Geometric shapes with glow */}
      <div className="absolute top-[25%] right-[15%] w-32 h-32 rotate-45 border-2 border-primary/30 shadow-[0_0_30px_rgba(var(--primary),0.2)] animate-float-slow" 
           style={{ animationDelay: '1s' }} />
      <div className="absolute bottom-[35%] left-[18%] w-28 h-28 rotate-12 border-2 border-accent/25 shadow-[0_0_25px_rgba(var(--accent),0.15)] animate-float-slow" 
           style={{ animationDelay: '4s' }} />
      <div className="absolute top-[60%] right-[30%] w-24 h-24 rounded-full border-2 border-primary/25 shadow-[0_0_20px_rgba(var(--primary),0.15)] animate-float-slow" 
           style={{ animationDelay: '7s' }} />
      
      {/* Medium floating circles */}
      <div className="absolute top-[40%] left-[12%] w-16 h-16 rounded-full bg-primary/10 blur-xl animate-float" 
           style={{ animationDelay: '2s', animationDuration: '22s' }} />
      <div className="absolute bottom-[45%] right-[20%] w-20 h-20 rounded-full bg-accent/8 blur-xl animate-float" 
           style={{ animationDelay: '5s', animationDuration: '26s' }} />
      
      {/* Accent particles with glow */}
      <div className="absolute top-[20%] right-[8%] w-3 h-3 rounded-full bg-primary/40 shadow-[0_0_10px_rgba(var(--primary),0.4)] animate-pulse" 
           style={{ animationDelay: '0.5s' }} />
      <div className="absolute top-[55%] left-[15%] w-3 h-3 rounded-full bg-accent/35 shadow-[0_0_8px_rgba(var(--accent),0.3)] animate-pulse" 
           style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-[30%] right-[12%] w-3 h-3 rounded-full bg-primary/40 shadow-[0_0_10px_rgba(var(--primary),0.4)] animate-pulse" 
           style={{ animationDelay: '3.5s' }} />
      <div className="absolute top-[80%] left-[35%] w-3 h-3 rounded-full bg-accent/35 shadow-[0_0_8px_rgba(var(--accent),0.3)] animate-pulse" 
           style={{ animationDelay: '5.5s' }} />
      <div className="absolute top-[45%] right-[25%] w-3 h-3 rounded-full bg-primary/30 shadow-[0_0_8px_rgba(var(--primary),0.3)] animate-pulse" 
           style={{ animationDelay: '7s' }} />
    </div>
  );
}
