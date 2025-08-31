export default function VoucherCard() {
  return (
    <div className="flex">
      <div className="relative flex w-92 h-auto bg-gray-900 text-white overflow-hidden">
        {/* Gerigi kiri */}
        <div>
          <div className="absolute left-[-10px] top-2 h-[19px] w-[19px] bg-white rounded-r-full z-10" />
          <div className="absolute left-[-10px] top-8 h-[19px] w-[19px] bg-white rounded-r-full z-10" />
          <div className="absolute left-[-10px] top-14 h-[19px] w-[19px] bg-white rounded-r-full z-10" />
          <div className="absolute left-[-10px] top-20 h-[19px] w-[19px] bg-white rounded-r-full z-10" />
          <div className="absolute left-[-10px] top-26 h-[19px] w-[19px] bg-white rounded-r-full z-10" />
        </div>

        {/* Gerigi kanan */}
        <div>
          <div className="absolute right-[-10px] top-2 h-[19px] w-[19px] bg-white rounded-l-full z-10" />
          <div className="absolute right-[-10px] top-8 h-[19px] w-[19px] bg-white rounded-l-full z-10" />
          <div className="absolute right-[-10px] top-14 h-[19px] w-[19px] bg-white rounded-l-full z-10" />
          <div className="absolute right-[-10px] top-20 h-[19px] w-[19px] bg-white rounded-l-full z-10" />
          <div className="absolute right-[-10px] top-26 h-[19px] w-[19px] bg-white rounded-l-full z-10" />
        </div>

        {/* Garis putus-putus */}
        <div className="absolute left-1/2 top-0 h-full w-px border-l-2 border-dashed border-white z-20" />

        {/* Konten kiri */}
        <div className="flex-1 px-4 py-3 z-30">
          <p className="text-sm">Use by</p>
          <p className="text-md font-bold">20 JANUARY 2025</p>
          <p className="text-xs mt-1">
            Enjoy free delivery on your first purchase!
          </p>
          <div className="flex items-center mt-2">
            <div className="bg-white text-black px-2 py-1 rounded text-xs font-mono">
              DV-F140
            </div>
            <button className="ml-2 bg-gray-700 text-xs px-3 py-1 rounded">
              DETAIL
            </button>
          </div>
        </div>

        {/* Konten kanan */}
        <div className="flex-1 flex flex-col justify-center items-center px-4 z-30 text-center border-l border-gray-700">
          <p className="text-sm">Up to</p>
          <p className="text-2xl font-bold">25 % OFF</p>
          <p className="text-xs mt-1 leading-tight">
            DELIVERY DISCOUNT
            <br />
            VOUCHER
          </p>
        </div>
      </div>
    </div>
  );
}
