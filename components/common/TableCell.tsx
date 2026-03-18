'use client'

type Props = {
  children: React.ReactNode
  className?: string
}

export default function TableCell({ children, className = '' }: Props) {
  return (
    <td
      className={`
        px-6 py-5
        text-sm md:text-lg
        text-[#464255]
        whitespace-nowrap
        ${className}
      `}
    >
      {children}
    </td>
  )
}




