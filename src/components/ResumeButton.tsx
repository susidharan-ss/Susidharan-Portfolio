import { Download } from 'lucide-react'
import { useState } from 'react'
import { profile } from '../content/portfolio'
import { Button } from './ui'

export function ResumeButton({ variant = 'primary' }: { variant?: 'primary' | 'secondary' | 'dark' }) {
  const [note, setNote] = useState(false)
  const has = profile.resumeUrl.trim().length > 0
  return (
    <div className="relative inline-block">
      <Button
        variant={variant}
        href={has ? profile.resumeUrl : undefined}
        download={has}
        onClick={has ? undefined : () => setNote(true)}
      >
        <Download size={16} aria-hidden="true" /> Download Resume
      </Button>
      {note && !has && (
        <p role="status" className="absolute left-0 top-full z-20 mt-2 w-60 rounded-xl bg-surface2 p-3 text-xs leading-snug text-white shadow-soft">
          Resume not added yet. Set <code>resumeUrl</code> in <code>src/content/portfolio.ts</code>.
        </p>
      )}
    </div>
  )
}
