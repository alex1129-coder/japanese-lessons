interface TextProps {
  children: React.ReactNode
}

export function Text({ children }: TextProps) {
  return (
    <div className="text-lg leading-[2.2] p-5 bg-muted/30 border-l-4 border-primary/30 rounded-lg">
      {children}
    </div>
  )
}
