const PageHeader = ({ eyebrow, title, description, action }) => (
  <div className="flex items-start justify-between gap-4 mb-7">
    <div>
      {eyebrow && (
        <p className="text-[11px] font-mono uppercase tracking-widest text-forest-600 mb-1.5">
          {eyebrow}
        </p>
      )}
      <h1 className="font-display text-3xl text-ink-900">{title}</h1>
      {description && <p className="text-sm text-ink-600 mt-1.5 max-w-xl">{description}</p>}
    </div>
    {action}
  </div>
);

export default PageHeader;