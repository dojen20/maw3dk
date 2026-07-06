@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  * {
    @apply border-neutral-200;
  }
  
  html {
    @apply scroll-smooth;
  }
  
  body {
    @apply bg-neutral-50 text-neutral-900 antialiased;
    font-family: 'IBM Plex Sans Arabic', 'Tajawal', system-ui, sans-serif;
  }
}

@layer components {
  /* Glassmorphism Card */
  .glass-card {
    @apply bg-white/70 backdrop-blur-xl border border-white/20 shadow-glass rounded-2xl;
  }
  
  .glass-card-dark {
    @apply bg-primary-950/80 backdrop-blur-xl border border-white/10 shadow-glass-lg rounded-2xl;
  }
  
  /* Primary Button */
  .btn-primary {
    @apply px-6 py-3 bg-primary-900 text-white font-medium rounded-xl 
           transition-all duration-300 ease-out
           hover:bg-primary-800 hover:shadow-lg hover:shadow-primary-900/25
           active:scale-95 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2;
  }
  
  /* Secondary Button */
  .btn-secondary {
    @apply px-6 py-3 bg-secondary-500 text-white font-medium rounded-xl 
           transition-all duration-300 ease-out
           hover:bg-secondary-600 hover:shadow-lg hover:shadow-secondary-500/25
           active:scale-95 focus:outline-none focus:ring-2 focus:ring-secondary-500 focus:ring-offset-2;
  }
  
  /* Outline Button */
  .btn-outline {
    @apply px-6 py-3 border-2 border-primary-900 text-primary-900 font-medium rounded-xl 
           transition-all duration-300 ease-out bg-transparent
           hover:bg-primary-900 hover:text-white
           active:scale-95 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2;
  }
  
  /* Ghost Button */
  .btn-ghost {
    @apply px-4 py-2 text-neutral-600 font-medium rounded-lg 
           transition-all duration-300 ease-out bg-transparent
           hover:bg-neutral-100 hover:text-neutral-900
           active:scale-95 focus:outline-none focus:ring-2 focus:ring-neutral-400 focus:ring-offset-2;
  }
  
  /* Input Field */
  .input-field {
    @apply w-full px-4 py-3 bg-white border-2 border-neutral-200 rounded-xl 
           text-neutral-900 placeholder-neutral-400
           transition-all duration-300 ease-out
           focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-none
           hover:border-neutral-300;
  }
  
  /* Input Field RTL Support */
  .input-field-rtl {
    @apply input-field text-right;
  }
  
  /* Stat Card */
  .stat-card {
    @apply glass-card p-6 transition-all duration-300 ease-out
           hover:shadow-soft hover:-translate-y-1;
  }
  
  /* Navigation Link */
  .nav-link {
    @apply flex items-center gap-3 px-4 py-3 text-neutral-600 font-medium rounded-xl
           transition-all duration-300 ease-out
           hover:bg-neutral-100 hover:text-primary-900
           focus:outline-none focus:ring-2 focus:ring-primary-500/20;
  }
  
  .nav-link-active {
    @apply nav-link bg-primary-900 text-white hover:bg-primary-800 hover:text-white;
  }
  
  /* Page Container */
  .page-container {
    @apply min-h-screen bg-gradient-to-br from-neutral-50 via-white to-neutral-100;
  }
  
  /* Section Title */
  .section-title {
    @apply text-2xl font-bold text-primary-950 mb-2;
  }
  
  .section-subtitle {
    @apply text-neutral-500 text-sm;
  }
  
  /* Status Badge */
  .badge {
    @apply inline-flex items-center px-3 py-1 rounded-full text-sm font-medium;
  }
  
  .badge-success {
    @apply badge bg-secondary-100 text-secondary-800;
  }
  
  .badge-warning {
    @apply badge bg-accent-100 text-accent-800;
  }
  
  .badge-danger {
    @apply badge bg-red-100 text-red-800;
  }
  
  .badge-info {
    @apply badge bg-primary-100 text-primary-800;
  }
}

@layer utilities {
  /* Animation utilities */
  .animate-in {
    animation: fadeIn 0.5s ease-out forwards;
  }
  
  .animate-slide-up {
    animation: slideUp 0.5s ease-out forwards;
  }
  
  /* Gradient backgrounds */
  .bg-gradient-navy {
    background: linear-gradient(135deg, #0B1020 0%, #1a1f3a 100%);
  }
  
  .bg-gradient-emerald {
    background: linear-gradient(135deg, #10B981 0%, #059669 100%);
  }
  
  /* Text gradient */
  .text-gradient {
    @apply bg-clip-text text-transparent bg-gradient-to-r from-primary-900 to-primary-700;
  }
  
  /* Focus styles */
  .focus-ring {
    @apply focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2;
  }
}

/* Custom animations */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* RTL specific styles */
[dir="rtl"] {
  .rtl-flip {
    transform: scaleX(-1);
  }
}
