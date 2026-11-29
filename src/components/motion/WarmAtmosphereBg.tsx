export function WarmAtmosphereBg({
  variant = 'footer',
  className = '',
}: {
  variant?: 'pill' | 'footer' | 'hero'
  className?: string
}) {
  if (variant === 'pill') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        <div
          className="animate-orb-a absolute -left-6 -top-8 h-24 w-24 rounded-full opacity-55 blur-xl will-change-transform"
          style={{
            background: 'radial-gradient(circle, #C2A16C 0%, rgba(194, 161, 108, 0) 70%)',
          }}
        />
        <div
          className="animate-orb-b absolute -right-6 -bottom-8 h-24 w-28 rounded-full opacity-60 blur-xl will-change-transform"
          style={{
            background: 'radial-gradient(circle, #806044 0%, rgba(128, 96, 68, 0) 72%)',
          }}
        />
        <div
          className="animate-orb-c absolute left-1/3 top-0 h-20 w-24 rounded-full opacity-50 blur-xl will-change-transform"
          style={{
            background: 'radial-gradient(circle, #35251E 0%, rgba(53, 37, 30, 0) 72%)',
          }}
        />
      </div>
    )
  }

  if (variant === 'hero') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        <div
          className="animate-orb-a absolute -left-[12%] -top-[18%] h-[34rem] w-[34rem] rounded-full opacity-50 blur-[96px] will-change-transform"
          style={{
            background: 'radial-gradient(circle, #806044 0%, rgba(128, 96, 68, 0) 70%)',
          }}
        />
        <div
          className="animate-orb-b absolute right-[-10%] top-[8%] h-[30rem] w-[30rem] rounded-full opacity-35 blur-[96px] will-change-transform"
          style={{
            background: 'radial-gradient(circle, #C2A16C 0%, rgba(194, 161, 108, 0) 70%)',
          }}
        />
        <div
          className="animate-orb-c absolute bottom-[-22%] left-[25%] h-[36rem] w-[42rem] rounded-full opacity-70 blur-[100px] will-change-transform"
          style={{
            background: 'radial-gradient(circle, #35251E 0%, rgba(53, 37, 30, 0) 72%)',
          }}
        />
      </div>
    )
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div
        className="animate-orb-a absolute -bottom-28 left-[8%] h-[28rem] w-[32rem] rounded-full opacity-50 blur-[96px] will-change-transform"
        style={{
          background: 'radial-gradient(circle, #806044 0%, rgba(128, 96, 68, 0) 70%)',
        }}
      />
      <div
        className="animate-orb-b absolute -bottom-24 right-[10%] h-[26rem] w-[28rem] rounded-full opacity-30 blur-[96px] will-change-transform"
        style={{
          background: 'radial-gradient(circle, #C2A16C 0%, rgba(194, 161, 108, 0) 70%)',
        }}
      />
      <div
        className="animate-orb-c absolute -top-24 left-1/3 h-[26rem] w-[36rem] rounded-full opacity-70 blur-[96px] will-change-transform"
        style={{
          background: 'radial-gradient(circle, #35251E 0%, rgba(53, 37, 30, 0) 72%)',
        }}
      />
    </div>
  )
}
