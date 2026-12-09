import { useEffect } from 'react'

const BASE = 'Thinkitive Technologies'

// Sets the browser tab title for the current page.
export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — ${BASE}` : `${BASE} — Let's Build Something Extraordinary`
  }, [title])
}
