interface ExtraProps {
  title: string
  children: React.ReactNode
}

export function Extra({ title, children }: ExtraProps) {
  return (
    <div>
      <h3 className="text-xl font-bold mb-4">{title}</h3>
      {children}
    </div>
  )
}
