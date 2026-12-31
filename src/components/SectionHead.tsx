/** One centred heading style for every homepage section, with a small zari divider. */
export function SectionHead({ title, text }: { title: string; text?: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <h2 className="title">{title}</h2>
      <div className="mt-4 flex items-center justify-center gap-3 text-zari" aria-hidden="true">
        <span className="h-px w-16 bg-current" /><span className="size-2.5 rotate-45 bg-current" /><span className="h-px w-16 bg-current" />
      </div>
      {text && <p className="mt-5 text-base text-muted">{text}</p>}
    </div>
  );
}
