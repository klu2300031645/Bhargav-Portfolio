import { useEffect, useState } from 'react'
import { Download } from 'lucide-react'

function ResumeButton({ className = 'button button-primary' }) {
  const [available, setAvailable] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    fetch('/resume.pdf', { method: 'HEAD', signal: controller.signal })
      .then((response) => setAvailable(response.ok && response.headers.get('content-type')?.includes('application/pdf')))
      .catch((error) => {
        if (error.name !== 'AbortError') setAvailable(false)
      })
    return () => controller.abort()
  }, [])

  if (!available) {
    return (
      <button
        className={`${className} resume-unavailable`}
        type="button"
        disabled
        title="Add your actual resume PDF as public/resume.pdf to enable this download"
      >
        <Download size={17} />
        <span>Resume PDF pending</span>
      </button>
    )
  }

  return (
    <a className={className} href="/resume.pdf" download="resume.pdf">
      <Download size={17} />
      <span>Download Resume</span>
    </a>
  )
}

export default ResumeButton
