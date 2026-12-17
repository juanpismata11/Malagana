import { useEffect } from 'react'

export default function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · Malagana León` : 'Malagana — A place to land · León'
  }, [title])
}
