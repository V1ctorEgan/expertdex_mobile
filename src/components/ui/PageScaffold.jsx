export function PageScaffold({ title, subtitle, children, footer }) {
  return (

    <div className="">
    <div className="flex min-h-full flex-col px-4 pb-8 pt-6 sm:px-5 ">
      {(title || subtitle) && (
        <header className="mb-6 space-y-1.5">
          {title && (
            <h1 className="text-xl font-bold tracking-tight text-[var(--color-text-primary)]">
              {title}
            </h1>
          )}
          {subtitle && (
            <p className="text-sm font-medium leading-relaxed text-[var(--color-text-secondary)]">
              {subtitle}
            </p>
          )}
        </header>
      )}
      <div className="flex-1 space-y-4">{children}</div>
      {footer && <div className="mt-8">{footer}</div>}
    </div>


    </div>
  );
}
