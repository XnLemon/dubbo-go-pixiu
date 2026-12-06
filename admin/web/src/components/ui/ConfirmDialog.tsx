/*
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

import { useEffect } from 'react'
import { AlertTriangle } from 'lucide-react'
import type { Locale } from '../../i18n'

type ConfirmDialogProps = {
  readonly open: boolean
  readonly locale?: Locale
  readonly title: string
  readonly description?: string
  readonly confirmLabel?: string
  readonly cancelLabel?: string
  readonly tone?: 'danger' | 'primary'
  readonly busy?: boolean
  readonly onConfirm: () => void
  readonly onCancel: () => void
}

export function ConfirmDialog({
  open,
  locale = 'zh-CN',
  title,
  description,
  confirmLabel,
  cancelLabel,
  tone = 'danger',
  busy = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !busy) onCancel()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, busy, onCancel])

  if (!open) return null

  const isEnglish = locale === 'en-US'
  const resolvedCancel = cancelLabel || (isEnglish ? 'Cancel' : '取消')
  const resolvedConfirm = confirmLabel || (isEnglish ? 'Confirm' : '确认')
  const resolvedDesc =
    description ||
    (isEnglish ? 'This action cannot be undone.' : '此操作无法撤销，请确认后再继续。')

  return (
    <dialog
      open
      className="drawer-backdrop modal-backdrop"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      aria-describedby="confirm-dialog-desc"
    >
      <button
        type="button"
        className="drawer-backdrop-dismiss"
        aria-label={resolvedCancel}
        disabled={busy}
        onClick={onCancel}
      />
      <div className="confirm-dialog">
        <div className="confirm-dialog-head">
          <div className={`confirm-dialog-icon${tone === 'primary' ? ' primary' : ''}`}>
            <AlertTriangle size={18} />
          </div>
          <div>
            <h3 id="confirm-dialog-title">{title}</h3>
            <p id="confirm-dialog-desc">{resolvedDesc}</p>
          </div>
        </div>
        <div className="confirm-dialog-actions">
          <button type="button" className="secondary" disabled={busy} onClick={onCancel}>
            {resolvedCancel}
          </button>
          <button
            type="button"
            className={tone === 'danger' ? 'danger-btn' : 'primary'}
            disabled={busy}
            onClick={onConfirm}
          >
            {resolvedConfirm}
          </button>
        </div>
      </div>
    </dialog>
  )
}
