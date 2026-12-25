import React, { useEffect, useState } from 'react'
import type { LabelPosition } from '@agentprismform/render'
import FormItem from './FormItem'
import { isWebFieldFilled, type WebModernSkin } from '../modernSkin'
import type { WebTelemetryHandler } from '../inputExperience'
import type { WebCustomControlsMap, WebRenderControlFn } from '../customControls'
import { useWebMessages } from '../i18n'
import { useFormWebHostHandlers } from '../hostHandlers'
import {
  WEB_LOAN_QUOTE_DISCLAIMER,
  resolveWebGroupPresentation,
  resolveWebLoanQuoteFromFields,
} from '../compoundCards'

interface FormGroupProps {
  group: any
  fields: Record<string, any>
  onFieldChange?: (payload: { key: string; value: any; eventType?: string }) => void
  selectedKey?: string | null
  onSelect?: (key: string) => void
  themeLabelPosition?: LabelPosition
  formCore?: any
  skin?: WebModernSkin
  collapsible?: boolean
  showTrustBar?: boolean
  readOnly?: boolean
  onTelemetry?: WebTelemetryHandler
  customControls?: WebCustomControlsMap
  renderControl?: WebRenderControlFn
}

export default function FormGroup({
  group,
  fields,
  onFieldChange,
  selectedKey,
  onSelect,
  themeLabelPosition,
  formCore,
  skin = 'tdesign',
  collapsible = false,
  showTrustBar = false,
  readOnly = false,
  onTelemetry,
  customControls,
  renderControl,
}: FormGroupProps) {
  const msg = useWebMessages()
  const hostHandlers = useFormWebHostHandlers()
  const items = group.items || []
  const isModern = skin !== 'tdesign'
  const [collapsed, setCollapsed] = useState(false)
  const presentation = resolveWebGroupPresentation(group)
  const [ocrCollapsed, setOcrCollapsed] = useState(false)
  const [ocrBusy, setOcrBusy] = useState(false)
  const [ocrIsDemo, setOcrIsDemo] = useState(false)
  const [ocrError, setOcrError] = useState('')

  const ocrHasValues = Boolean(
    presentation?.type === 'credential-ocr-card' &&
      String(fields[presentation.nameKey]?.value || '').trim() &&
      String(fields[presentation.idcardKey]?.value || '').trim(),
  )
  const ocrHasError = Boolean(
    presentation?.type === 'credential-ocr-card' &&
      (fields[presentation.nameKey]?.errMsg ||
        fields[presentation.idcardKey]?.errMsg ||
        (presentation.expiryKey && fields[presentation.expiryKey]?.errMsg)),
  )
  useEffect(() => {
    if (ocrHasError && ocrCollapsed) setOcrCollapsed(false)
  }, [ocrHasError, ocrCollapsed])

  const loanQuote =
    presentation?.type === 'loan-quote-card'
      ? resolveWebLoanQuoteFromFields(presentation, fields)
      : null

  const formatMoney = (n?: number) =>
    typeof n === 'number' && Number.isFinite(n)
      ? `¥${n.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
      : '—'

  const maskId = (raw: string) => {
    const s = raw.replace(/\s+/g, '')
    return s.length >= 10 ? `${s.slice(0, 6)}********${s.slice(-4)}` : s
  }

  const handleOcrScan = async () => {
    if (presentation?.type !== 'credential-ocr-card' || !hostHandlers?.recognizeCredentialOcr || ocrBusy) {
      return
    }
    setOcrBusy(true)
    setOcrError('')
    try {
      const res = await hostHandlers.recognizeCredentialOcr({
        imagePath: '',
        groupKey: group.key,
        presentation,
      })
      if (res?.name) onFieldChange?.({ key: presentation.nameKey, value: String(res.name), eventType: 'ocrFill' })
      if (res?.idcard) onFieldChange?.({ key: presentation.idcardKey, value: String(res.idcard), eventType: 'ocrFill' })
      if (presentation.expiryKey && res?.expiry !== undefined) {
        onFieldChange?.({ key: presentation.expiryKey, value: res.expiry, eventType: 'ocrFill' })
      }
      setOcrIsDemo(Boolean(res?.isDemo))
      if (res?.name && res?.idcard) setOcrCollapsed(true)
    } catch (err: any) {
      setOcrError(err?.message || '识别失败，请展开手动填写')
    } finally {
      setOcrBusy(false)
    }
  }

  const visibleItems = items.filter((item: any) => {
    const f = fields[item.key]
    return typeof f?.visible === 'boolean' ? f.visible : item.visible !== false
  })
  const filledCount = visibleItems.filter((it: any) => isWebFieldFilled(fields[it.key]?.value)).length
  const errorCount = visibleItems.filter((it: any) => Boolean(fields[it.key]?.errMsg)).length

  useEffect(() => {
    if (errorCount > 0 && collapsed) setCollapsed(false)
  }, [errorCount, collapsed])

  useEffect(() => {
    if (!collapsible && collapsed) setCollapsed(false)
  }, [collapsible, collapsed])

  // 运行态自动隐藏空分组（如 schema-init 默认的空白 group_basic），编辑器选中态保留空卡片占位
  if (!onSelect && visibleItems.length === 0) return null

  return (
    <div
      data-group-key={group.key}
      style={{ margin: `0 var(--fs-group-margin-x, 16px) var(--fs-group-margin-y, 12px)` }}
    >
      {showTrustBar && (
        <div
          data-testid="web-modern-trust-bar"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '7px 12px',
            marginBottom: 10,
            borderRadius: 10,
            background: 'var(--fs-brand-soft, #E6F4FF)',
            color: 'var(--fs-brand, #1677FF)',
            fontSize: 12,
            lineHeight: '16px',
          }}
        >
          <span>{msg.trustBarText}</span>
        </div>
      )}

      {(group.title || collapsible) && (
        <div
          data-group-title-layout={themeLabelPosition === 'top' ? 'vertical' : 'horizontal'}
          onClick={collapsible ? () => setCollapsed((c) => !c) : undefined}
          style={{
            padding: '12px 0 8px',
            display: 'flex',
            flexDirection: themeLabelPosition === 'top' && !isModern ? 'column' : 'row',
            alignItems: themeLabelPosition === 'top' && !isModern ? 'flex-start' : 'center',
            justifyContent: 'space-between',
            gap: themeLabelPosition === 'top' ? 4 : 8,
            fontSize: 'var(--fs-group-title-font-size, 14px)',
            color: 'var(--fs-group-title-color, var(--td-text-color-secondary, rgba(0, 0, 0, 0.6)))',
            lineHeight: '22px',
            fontWeight: isModern ? 600 : 400,
            cursor: collapsible ? 'pointer' : 'default',
            userSelect: collapsible ? 'none' : undefined,
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <span>{group.title || msg.defaultGroupTitle}</span>
            {errorCount > 0 && isModern ? (
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  padding: '1px 6px',
                  borderRadius: 999,
                  background: '#FEF2F2',
                  color: '#DC2626',
                }}
              >
                {msg.groupErrorBadge(errorCount)}
              </span>
            ) : null}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            {group.description ? (
              <span style={{ fontSize: 12, color: 'var(--td-text-color-placeholder, rgba(0, 0, 0, 0.4))' }}>
                {group.description}
              </span>
            ) : null}
            {isModern && visibleItems.length > 0 ? (
              <span
                style={{
                  fontSize: 11,
                  padding: '1px 7px',
                  borderRadius: 999,
                  background:
                    filledCount === visibleItems.length ? '#ECFDF5' : 'rgba(15, 23, 42, 0.05)',
                  color: filledCount === visibleItems.length ? '#059669' : '#64748B',
                }}
              >
                {filledCount}/{visibleItems.length}
              </span>
            ) : null}
            {collapsible ? (
              <span
                aria-hidden="true"
                style={{
                  fontSize: 13,
                  color: '#94A3B8',
                  transform: collapsed ? 'rotate(-90deg)' : 'rotate(0deg)',
                  transition: 'transform 0.16s ease',
                  display: 'inline-block',
                }}
              >
                ▾
              </span>
            ) : null}
          </span>
        </div>
      )}

      {!collapsed && presentation?.type === 'credential-ocr-card' && (
        <div style={{ marginBottom: 8 }} data-testid="web-ocr-card">
          {ocrCollapsed && ocrHasValues ? (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 14px',
                borderRadius: 14,
                background: 'linear-gradient(135deg, #eff6ff 0%, #f8fafc 100%)',
                border: '1px solid rgba(37, 99, 235, 0.2)',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <strong style={{ fontSize: 15, color: '#0f172a' }}>
                    {String(fields[presentation.nameKey]?.value || '')}
                  </strong>
                  <span style={{ fontSize: 10, fontWeight: 600, color: '#15803d', background: '#dcfce7', padding: '1px 6px', borderRadius: 999 }}>
                    {ocrIsDemo ? '演示识别' : '已核验'}
                  </span>
                </div>
                <div style={{ fontSize: 13, color: '#334155', fontFamily: 'ui-monospace, monospace' }}>
                  {maskId(String(fields[presentation.idcardKey]?.value || ''))}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOcrCollapsed(false)}
                style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--fs-brand, #0f52ba)', padding: '4px 10px', borderRadius: 999, background: '#fff', border: '1px solid rgba(15, 82, 186, 0.25)', cursor: 'pointer' }}
              >
                修改
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {hostHandlers?.recognizeCredentialOcr ? (
                <button
                  type="button"
                  onClick={handleOcrScan}
                  style={{ padding: '10px 14px', borderRadius: 12, background: 'var(--fs-brand-soft, #eef4ff)', border: '1px dashed var(--fs-brand, #0f52ba)', color: 'var(--fs-brand, #0f52ba)', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}
                >
                  {ocrBusy ? '识别中…' : presentation.title || '拍摄 / 上传身份证自动识别'}
                </button>
              ) : null}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#64748b' }}>
                <span>{hostHandlers?.recognizeCredentialOcr ? '也可直接手动填写下方字段' : '请直接手动填写下方身份证信息'}</span>
                {ocrHasValues ? (
                  <button type="button" onClick={() => setOcrCollapsed(true)} style={{ border: 'none', background: 'transparent', color: 'var(--fs-brand, #0f52ba)', fontSize: 11, cursor: 'pointer' }}>
                    收起名片
                  </button>
                ) : null}
              </div>
              {ocrError ? <span style={{ fontSize: 11, color: '#dc2626' }}>{ocrError}</span> : null}
            </div>
          )}
        </div>
      )}

      {!collapsed && presentation?.type === 'loan-quote-card' && loanQuote && (
        <div
          data-testid="web-loan-quote-card"
          style={{
            marginBottom: 8,
            padding: '12px 14px',
            borderRadius: 14,
            background: 'linear-gradient(135deg, #0f172a 0%, #1d4ed8 100%)',
            color: '#fff',
            boxShadow: '0 4px 14px rgba(15, 23, 42, 0.14)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 11, opacity: 0.82 }}>
                {loanQuote.method === 'equal_p' ? '首月参考月供' : loanQuote.method === 'interest_only' ? '每月参考付息' : '参考月供'}
              </div>
              <div style={{ fontSize: 20, fontWeight: 700 }}>
                {loanQuote.ok ? formatMoney(loanQuote.monthlyPayment) : '—'}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 11, opacity: 0.82 }}>参考总利息</div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>
                {loanQuote.ok ? formatMoney(loanQuote.totalInterest) : '—'}
              </div>
            </div>
          </div>
          <div style={{ marginTop: 6, fontSize: 10, opacity: 0.72 }}>
            {loanQuote.disclaimer || WEB_LOAN_QUOTE_DISCLAIMER}
          </div>
        </div>
      )}

      {!collapsed && !(presentation?.type === 'credential-ocr-card' && ocrCollapsed && ocrHasValues) && (
        <div
          style={{
            background: 'var(--fs-color-card-bg, var(--td-bg-color-container, #fff))',
            borderRadius: 'var(--fs-group-radius, var(--td-radius-large, 9px))',
            border: isModern ? 'var(--fs-card-border, 1px solid rgba(15, 23, 42, 0.06))' : undefined,
            boxShadow: isModern ? 'var(--fs-card-shadow, 0 2px 12px rgba(15, 23, 42, 0.035))' : undefined,
            overflow: 'hidden',
          }}
        >
          {items.length === 0 ? (
            <div style={{ padding: '20px 16px', textAlign: 'center', color: 'var(--td-text-color-placeholder, rgba(0, 0, 0, 0.4))', fontSize: 12 }}>
              {msg.emptyGroupText}
            </div>
          ) : (
            items.map((item: any, i: number) => {
              const field = fields[item.key]
              return (
                <FormItem
                  key={item.key || i}
                  item={item}
                  field={field}
                  onFieldChange={onFieldChange}
                  isLast={i === items.length - 1}
                  selected={selectedKey === item.key}
                  onSelect={onSelect}
                  themeLabelPosition={themeLabelPosition}
                  formCore={formCore}
                  readOnly={readOnly}
                  onTelemetry={onTelemetry}
                  customControls={customControls}
                  renderControl={renderControl}
                />
              )
            })
          )}
        </div>
      )}
    </div>
  )
}
