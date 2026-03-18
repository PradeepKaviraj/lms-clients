'use client'

type Props = {
  columns: string[]
  children: React.ReactNode
}

export default function DataTable({ columns, children }: Props) {
  return (
    <div className="w-full overflow-x-auto">
      <div className="min-w-[900px] bg-white rounded-xl border border-gray-200">

        <table className="w-full text-left">

          <thead className="bg-[#F6F6F6] text-sm md:text-lg text-[#002582] font-bold">
            <tr>
              {columns.map((col) => (
                <th
                  key={col}
                  className="px-6 py-4 whitespace-nowrap"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>{children}</tbody>

        </table>

      </div>
    </div>
  )
}
