/** The label strip above each preview: code, name, variant, its role and whether it is new to this build. */
export function PatternBar({ id, code, name, variant, role, isNew, job }: { id?: string; code: string; name: string; variant: string; role: 'workhorse' | 'signature' | 'frame'; isNew?: boolean; job: string }) {
  return (
    <div id={id} className="pk-bar scroll-mt-28">
      <div className="wrap py-4 flex flex-wrap items-center gap-x-5 gap-y-2">
        <span className="pk-code">{code}</span>
        <p className="text-[15px] font-medium">
          {name} <span className="muted">· {variant}</span>
        </p>
        <span className="caps-micro muted">{role}</span>
        {isNew && <span className="tag tag--outline">new</span>}
        <p className="basis-full lg:basis-auto lg:ml-auto text-[13px] muted max-w-[60ch]">{job}</p>
      </div>
    </div>
  )
}
