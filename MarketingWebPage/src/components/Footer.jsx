import { BrandLogo } from './Navbar'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-950 py-8 text-[0.9rem] text-muted">
      <div className="container-x flex flex-wrap items-center justify-between gap-4">
        <BrandLogo small />
        <span>© {new Date().getFullYear()} Thinkitive Technologies. All rights reserved.</span>
      </div>
    </footer>
  )
}
