'use client'

import { useRouter } from 'next/navigation'

const featureButtons = [
  'Kiểm Kê Tài Sản',
  'Theo Dõi Tuân Thủ',
  'Phân Tích Dự Báo',
  'Bảng Điều Hành',
]

const backgroundImage =
  'url("https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-sI8C1sQSPjWHPjlAwLfVxVQ1Kxftfn.jpeg")'
const hospitalLogo =
  'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-0nM8YW6UBIrrldfSpAqv8PkslJDz8r.png'
const lifecycleWheel =
  'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/removed_bg_clean-uvnAoaBoKsZuxTZ8w9af2wFtG66u72.png'

function LoginFields({ onLogin }: { onLogin: () => void }) {
  return (
    <>
      <div>
        <label className="mb-2 block text-sm font-bold text-blue-950">Tên đăng nhập</label>
        <input
          type="text"
          placeholder="Nhập tên đăng nhập"
          className="w-full rounded-2xl border border-slate-200/80 bg-white px-4 py-3 text-sm text-slate-900 shadow-[0_8px_22px_rgba(15,23,42,0.06)] outline-none transition focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-bold text-blue-950">Mật khẩu</label>
        <input
          type="password"
          placeholder="Nhập mật khẩu"
          className="w-full rounded-2xl border border-slate-200/80 bg-white px-4 py-3 text-sm text-slate-900 shadow-[0_8px_22px_rgba(15,23,42,0.06)] outline-none transition focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
        />
      </div>

      

      <button
        type="button"
        onClick={onLogin}
        className="mt-2 w-full rounded-2xl border-b-4 border-blue-900 bg-gradient-to-b from-blue-500 to-blue-700 py-3.5 text-sm font-bold text-white shadow-[0_4px_0_#1e3a8a,0_10px_22px_rgba(29,78,216,0.34)] transition-all duration-100 hover:brightness-105 active:translate-y-1"
      >
        Đăng Nhập
      </button>
    </>
  )
}

export default function Page() {
  const router = useRouter()
  const goToDashboard = () => router.push('/dashboard')

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-100">
     <div
  className="absolute inset-0"
  style={{
    backgroundImage,
    backgroundPosition: 'center top',
    backgroundSize: '30%',
    backgroundRepeat: 'repeat',
  }}
/>
<div className="absolute inset-0 bg-white/5" />

      <div className="relative hidden min-h-screen items-center justify-center p-2 lg:flex">
<div className="flex min-h-[760px] w-full max-w-[1280px] overflow-hidden rounded-[30px] border border-white/10 bg-transparent shadow-[0_16px_40px_rgba(15,23,42,0.10)]">
  <div className="flex w-full flex-col">
            <header className="flex min-h-26 items-center justify-between gap-6 bg-gradient-to-r from-blue-950 via-blue-900 to-blue-800 px-7 py-5">
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-blue-100 bg-white shadow-lg">
                  <img src={hospitalLogo} alt="Hospital Logo" className="h-12 w-12" />
                </div>
                <div className="min-w-0">
                  <div className="truncate text-[1.05rem] font-black tracking-wide text-white xl:text-[1.18rem]">
                    BỆNH VIỆN NHI ĐỒNG 1
                  </div>
                  <div className="text-sm font-medium text-blue-100">Hệ thống quản lý y tế</div>
                  <div className="mt-0.5 text-sm italic text-blue-200">
                    Tận tâm chăm sóc, nâng niu tiếng cười trẻ thơ
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 text-right">
                <div>
                  <div className="text-[1.05rem] font-bold text-white">Medis</div>
                  <div className="text-sm text-blue-100">Nền tảng thông minh</div>
                </div>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-blue-300 bg-gradient-to-br from-blue-400 to-blue-600 shadow-lg">
                  <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      d="M10.5 1.5H4.75A2.25 2.25 0 002.5 3.75v12.5A2.25 2.25 0 004.75 18.5h10.5a2.25 2.25 0 002.25-2.25V7m-12-5.5h4.5m-4.5 3h9m-9 3h9m-9 3h6"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      fill="none"
                    />
                  </svg>
                </div>
              </div>
            </header>

            <div className="grid flex-1 grid-cols-[1.68fr_0.98fr]">
              <section className="flex flex-col justify-between bg-[linear-gradient(180deg,rgba(244,248,255,0.92)_0%,rgba(255,255,255,0.88)_100%)] px-8 py-8">
                <div className="mx-auto w-full max-w-3xl text-center">
                  <h1 className="text-[3.8rem] font-black uppercase leading-none tracking-[0.03em] text-blue-950">
                    AssetCore Platform
                  </h1>
                  <p className="mt-4 text-[1.05rem] font-bold text-blue-700">
                    Quản trị trang thiết bị y tế theo định hướng WHO
                  </p>
                  <p className="mx-auto mt-4 max-w-2xl text-[0.98rem] leading-8 text-slate-600">
                    AssetCore giúp chuẩn hóa quản lý vòng đời thiết bị y tế, tăng khả năng giám sát
                    vận hành, tối ưu bảo trì và hỗ trợ điều hành tập trung dựa trên dữ liệu.
                  </p>
                </div>

                <div className="flex flex-1 items-center justify-center py-4">
                  <img
                    src={lifecycleWheel}
                    alt="AssetCore WHO Driven Asset Lifecycle Platform"
                    className="h-auto w-full max-w-[520px] drop-shadow-[0_24px_60px_rgba(15,23,42,0.18)]"
                  />
                </div>

                <div className="mx-auto grid w-full max-w-[700px] grid-cols-4 gap-3">
                  {featureButtons.map((label) => (
                    <button
                      key={label}
                      type="button"
                      className="rounded-xl border-b-4 border-blue-900 bg-gradient-to-b from-blue-500 to-blue-700 px-3 py-3 text-sm font-bold text-white shadow-[0_4px_0_#1e3a8a,0_10px_20px_rgba(29,78,216,0.3)] transition-all duration-100 hover:brightness-105 active:translate-y-1"
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </section>

              <aside className="flex flex-col justify-between border-l border-slate-200/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.96)_0%,rgba(248,250,252,0.92)_100%)] px-8 py-10">
                <div>
                  <div className="mb-10 flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 shadow-sm">
                      <img src={hospitalLogo} alt="Logo" className="h-8 w-8" />
                    </div>
                    <div>
                      <h2 className="text-[1.85rem] font-black leading-tight text-blue-950">
                        Đăng Nhập Hệ Thống
                        <br />
                        AssetCore
                      </h2>
                      <p className="mt-2 text-base font-medium text-blue-700">
                        Nền tảng quản trị thiết bị y tế thông minh.
                      </p>
                    </div>
                  </div>

                  <form className="space-y-5">
                    <LoginFields onLogin={goToDashboard} />
                  </form>
                </div>

                <div className="pt-8">
                  <div className="flex items-center gap-3 text-sm">
                    <a href="#" className="font-medium text-blue-900 hover:underline">
                      Quên mật khẩu
                    </a>
                    <span className="h-px flex-1 bg-slate-200" />
                  </div>

                  <div className="mt-5 border-t border-slate-200 pt-5 text-center">
                    <p className="text-sm font-medium leading-7 text-blue-950">
                      <span className="font-bold">Medis.core</span> | Giải pháp Quản lý Thông minh -
                      Hiệu quả - Toàn diện
                    </p>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </div>

      <div className="relative flex min-h-screen items-start justify-center p-6 lg:hidden">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,72,140,0.18)_0%,rgba(255,255,255,0.08)_100%)] backdrop-blur-[1px]" />
        <div className="relative mt-5 w-full max-w-[430px] rounded-[28px] border border-white/60 bg-white/12 p-6 shadow-[0_25px_55px_rgba(15,23,42,0.24)] backdrop-blur-xl">
          <div className="mb-8 flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/70 bg-white/15 shadow-sm">
              <img src={hospitalLogo} alt="Logo" className="h-8 w-8" />
            </div>
            <div>
              <h2 className="text-[2rem] font-black leading-tight text-blue-950">
                Đăng Nhập Hệ Thống
                <br />
                AssetCore
              </h2>
              <p className="mt-1.5 text-base font-medium text-blue-700">
                Nền tảng quản trị thiết bị y tế thông minh.
              </p>
            </div>
          </div>

          <form className="space-y-5">
            <LoginFields onLogin={goToDashboard} />
          </form>

          <div className="pt-32">
            <div className="flex items-center gap-3 text-sm">
              <a href="#" className="font-medium text-blue-900 hover:underline">
                Quên mật khẩu
              </a>
              <span className="h-px flex-1 bg-white/70" />
            </div>

            <div className="mt-6 border-t border-white/55 pt-5 text-center">
              <p className="text-sm font-medium leading-8 text-blue-950">
                <span className="font-bold">Medis.core</span> | Giải pháp Quản lý Thông minh - Hiệu
                quả - Toàn diện
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
