export default function LogoCloud() {
  return (
    <div>
      <p className="mt-24 text-xs uppercase text-zinc-400 text-center font-bold tracking-[0.3em]">
        Brought to you by
      </p>
      <div className="grid grid-cols-1 place-items-center	my-12 space-y-4 sm:mt-8 sm:space-y-0 md:mx-auto md:max-w-2xl sm:grid sm:gap-6 sm:grid-cols-5">
        <div className="flex items-center justify-start h-12">
          <a href="https://nextjs.org" aria-label="Next.js Link">
            <img
              src="/nextjs.svg"
              alt="Next.js Logo"
              className="h-6 sm:h-12 text-white"
            />
          </a>
        </div>
        <div className="flex items-center justify-start h-12">
          <a href="https://vercel.com" aria-label="Vercel.com Link">
            <img
              src="/vercel.svg"
              alt="Vercel.com Logo"
              className="h-6 text-white"
            />
          </a>
        </div>
        <div className="flex items-center justify-start h-12">
          <a href="https://stripe.com" aria-label="stripe.com Link">
            <img
              src="/stripe.svg"
              alt="stripe.com Logo"
              className="h-12 text-white"
            />
          </a>
        </div>
        <div className="flex items-center justify-start h-12">
          <a href="https://supabase.io" aria-label="supabase.io Link">
            <img
              src="/supabase.svg"
              alt="supabase.io Logo"
              className="h-10 text-white"
            />
          </a>
        </div>
        <div className="flex items-center justify-start h-12">
          <a href="https://github.com" aria-label="github.com Link">
            <img
              src="/github.svg"
              alt="github.com Logo"
              className="h-8 text-white"
            />
          </a>
        </div>
      </div>
      <p className="mt-24 text-xs uppercase text-zinc-400 text-center font-bold tracking-[0.3em]">
        Team Members
      </p>
      <div className="flex flex-wrap justify-center gap-6 my-12 md:mx-auto md:max-w-7xl">
        {[
          { name: 'Aman Shahid', roll: '23-CY-33', leader: true },
          { name: 'Abdullah Ikhlaq', roll: '23-CY-41', leader: true },
          { name: 'Abdul Wasay Khan', roll: '23-CY-10', leader: true },
          { name: 'Sabat Bin Jamil', roll: '23-CY-03' },
          { name: 'Ayan Atif', roll: '23-CY-11' },
          { name: 'Ukasha Khalid', roll: '23-CY-39' },
          { name: 'Zain ul Abideen', roll: '23-CY-59' }
        ].map((member) => (
          <div 
            key={member.roll} 
            className={`relative flex flex-col items-center p-6 transition-all duration-200 border rounded-lg bg-zinc-900 w-full sm:w-44 
              ${member.leader 
                ? 'border-white/50 ring-1 ring-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)]' 
                : 'border-zinc-800 hover:border-zinc-700'
              }`}
          >
            {/* Leader Badge */}
            {member.leader && (
              <span className="absolute -top-3 px-2 py-0.5 text-[10px] font-bold tracking-widest uppercase bg-white text-black rounded-full whitespace-nowrap">
                Leader
              </span>
            )}

            {/* Avatar Circle */}
            <div className={`flex shrink-0 items-center justify-center w-12 h-12 mb-4 text-xl font-bold rounded-full 
              ${member.leader ? 'bg-white text-black' : 'bg-zinc-800 text-zinc-200'}`}>
              {member.name.charAt(0)}
            </div>
            
            {/* Name: Added text-center to handle multi-line wrap */}
            <h3 className={`text-sm font-medium text-center leading-tight min-h-[2.5rem] flex items-center
              ${member.leader ? 'text-white' : 'text-zinc-300'}`}>
              {member.name}
            </h3>
            
            <p className="mt-2 text-xs text-zinc-500 font-mono">{member.roll}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
