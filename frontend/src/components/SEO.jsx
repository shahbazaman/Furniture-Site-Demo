import { useEffect } from "react"

export default function SEO({ title, description, jsonLd }) {
  useEffect(() => {
    if (title) {
      document.title = title
    }
    if (description) {
      let meta = document.querySelector('meta[name="description"]')
      if (!meta) {
        meta = document.createElement("meta")
        meta.setAttribute("name", "description")
        document.head.appendChild(meta)
      }
      meta.setAttribute("content", description)
    }

    const scriptId = "ruvari-jsonld"
    let script = document.getElementById(scriptId)
    if (jsonLd) {
      if (!script) {
        script = document.createElement("script")
        script.id = scriptId
        script.type = "application/ld+json"
        document.head.appendChild(script)
      }
      script.textContent = JSON.stringify(jsonLd)
    } else if (script) {
      script.remove()
    }

    return () => {
      const existing = document.getElementById(scriptId)
      if (existing && jsonLd) existing.remove()
    }
  }, [title, description, jsonLd])

  return null
}
