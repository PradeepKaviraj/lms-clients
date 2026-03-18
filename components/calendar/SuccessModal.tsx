'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import ThumpsUp from '../../public/icons/ThumpsUpModal.png'

type SuccessModalProps = {
  open: boolean
  onClose: () => void
}

export default function SuccessModal({ open, onClose }: SuccessModalProps) {
  const router = useRouter()

  // Hard guard — no DOM, no animation, no side effects
  if (!open) return null

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop">

        {/* Modal */}
        <div className="bg-white px-6 py-10 md:px-20 md:py-15 w-[90%] max-w-2xl  rounded-2xl p-8 text-center modal">

          {/* Success Icon */}
          <div className="flex justify-center ">
            <div className=" flex items-center justify-center rounded-full thumb">
              <Image src={ThumpsUp} alt="Success Icon" width={200} height={54} />
            </div>
          </div>

          {/* Title */}
          <h2 className="text-3xl font-semibold text-gray-900 mb-2">
            Session Created Successfully !
          </h2>

          {/* Subtitle */}
          <p className="text-[1.75rem] text-gray-500 mb-6">
            View your schedules at one place.
          </p>

          {/* CTA */}
          <button
            onClick={() => {
              onClose()
              router.push('/admin/calendar/sessionform')
            }}
            className="bg-[#002582] text-white px-14 py-3 rounded-xl text-2xl transition-transform active:scale-95"
          >
            Next
          </button>
        </div>
      </div>

      {/* Scoped animation layer */}
      <style jsx>{`
        /* Backdrop fade */
        .backdrop {
          animation: fadeIn 200ms ease-out forwards;
        }

        /* Modal entrance */
        .modal {
          animation: modalIn 240ms ease-out forwards;
        }

        /* Icon micro-interaction */
        .thumb {
          transform: scale(0);
          animation: popIn 420ms ease-out forwards;
          animation-delay: 140ms;
        }

        /* ===== Keyframes ===== */

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes modalIn {
          from {
            opacity: 0;
            transform: translateY(12px) scale(0.96);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes popIn {
          0% {
            opacity: 0;
            transform: scale(0);
          }
          60% {
            opacity: 1;
            transform: scale(1.15);
          }
          100% {
            transform: scale(1);
          }
        }
      `}</style>
    </>
  )
}
