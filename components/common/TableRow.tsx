'use client'

type Props = {
  children: React.ReactNode
  selected?: boolean
  onClick?: () => void
}

export default function TableRow({
  children,
  selected = false,
  onClick
}: Props) {
  return (
    <tr
      onClick={onClick}
      className={`
        relative cursor-pointer transition-all border-t border-gray-100
        ${selected ? 'bg-[#FFF9F1] shadow-[inset_4px_0_0_#FF6B6B]' : 'hover:bg-gray-50'}
      `}
    >
      {children}
    </tr>
  )
}





