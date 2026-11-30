interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <div className="bg-bg-base">
      <div className="container-content pt-10 pb-8">
        <div className="max-w-2xl">
          <div className="eyebrow mb-2">{eyebrow}</div>
          <h1 className="heading-1 mb-3">{title}</h1>
          {description && <p className="lede">{description}</p>}
        </div>
      </div>
    </div>
  );
}