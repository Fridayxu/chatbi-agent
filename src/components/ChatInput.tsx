import { useState, useRef, useCallback, KeyboardEvent, ChangeEvent } from 'react';
import { useT, MessageKeys } from '../i18n';
import styles from './ChatInput.module.css';

interface Props {
  onSend: (text: string, files?: { name: string; content: string; mimeType: string }[]) => void;
  onStop: () => void;
  onClear: () => void;
  disabled: boolean;
}

const PRESET_KEYS = ['preset.1', 'preset.screenshotEdgeOne', 'preset.skill.sandboxAlgorithms'] as const;

function guessMime(name: string): string {
  const ext = name.split('.').pop()?.toLowerCase();
  const map: Record<string, string> = {
    csv: 'text/csv', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    xls: 'application/vnd.ms-excel', json: 'application/json',
    txt: 'text/plain', pdf: 'application/pdf', png: 'image/png',
  };
  return map[ext || ''] || 'application/octet-stream';
}

function fmtSize(bytes: number): string {
  if (bytes < 1024) return `${bytes}B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)}KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)}MB`;
}

export default function ChatInput({ onSend, onStop, onClear, disabled }: Props) {
  const [value, setValue] = useState('');
  const [attachedFiles, setAttachedFiles] = useState<{ name: string; content: string; mimeType: string; size: number }[]>([]);
  const [processingFiles, setProcessingFiles] = useState(false);
  const [fileError, setFileError] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { t } = useT();
  const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB hard limit

  const handleSend = useCallback(() => {
    const trimmed = value.trim();
    if ((!trimmed && attachedFiles.length === 0) || disabled) return;
    onSend(trimmed, attachedFiles.length > 0 ? attachedFiles : undefined);
    setValue('');
    setAttachedFiles([]);
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  }, [value, disabled, onSend, attachedFiles]);

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInput = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 140)}px`;
  };

  const handlePreset = (text: string) => {
    if (disabled) return;
    onSend(text);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setFileError('');
    const fileList = Array.from(files);

    // Check sizes first
    const tooBig = fileList.find(f => f.size > MAX_FILE_SIZE);
    if (tooBig) {
      setFileError(`文件 ${tooBig.name} 过大 (${(tooBig.size / 1024 / 1024).toFixed(1)}MB)，最大支持 50MB`);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    setProcessingFiles(true);
    let processed = 0;
    const results: { name: string; content: string; mimeType: string; size: number }[] = [];

    fileList.forEach(file => {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = (reader.result as string).split(',')[1];
        results.push({
          name: file.name,
          content: base64,
          mimeType: file.type || guessMime(file.name),
          size: file.size,
        });
        processed++;
        if (processed === fileList.length) {
          setAttachedFiles(prev => [...prev, ...results]);
          setProcessingFiles(false);
        }
      };
      reader.onerror = () => {
        setFileError(`读取 ${file.name} 失败`);
        setProcessingFiles(false);
      };
      reader.readAsDataURL(file);
    });

    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeFile = (index: number) => {
    setAttachedFiles(prev => prev.filter((_, i) => i !== index));
    setFileError('');
  };

  return (
    <div className={styles.bar}>
      <div className={styles.presets}>
        {PRESET_KEYS.map(key => (
          <button
            key={key}
            className={styles.presetChip}
            onClick={() => handlePreset(t(key as MessageKeys))}
            disabled={disabled}
          >
            {t(key as MessageKeys)}
          </button>
        ))}
      </div>

      {/* Attached files display */}
      {attachedFiles.length > 0 && (
        <div className={styles.fileList}>
          {attachedFiles.map((f, i) => (
            <span key={i} className={styles.fileChip}>
              📎 {f.name} <span className={styles.fileSize}>({fmtSize(f.size)})</span>
              <button className={styles.fileRemove} onClick={() => removeFile(i)}>✕</button>
            </span>
          ))}
        </div>
      )}

      {/* File error */}
      {fileError && (
        <div className={styles.fileError}>{fileError}</div>
      )}

      {/* File processing indicator */}
      {processingFiles && (
        <div className={styles.fileProcessing}>⏳ 正在读取文件...</div>
      )}

      <div className={`${styles.inputWrap} ${disabled ? styles.inputDisabled : ''}`}>
        {/* File upload button */}
        <button
          className={styles.attachBtn}
          onClick={() => fileInputRef.current?.click()}
          disabled={disabled}
          aria-label="上传文件"
          title="上传CSV或Excel文件"
        >
          <svg viewBox="0 0 24 24" fill="none" width="18" height="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>
          </svg>
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv,.xlsx,.xls,.json,.txt,.pdf"
          onChange={handleFileChange}
          style={{ display: 'none' }}
          multiple
        />

        <textarea
          ref={textareaRef}
          className={styles.textarea}
          placeholder={t("chat.placeholder")}
          value={value}
          onChange={e => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onInput={handleInput}
          rows={1}
          disabled={disabled}
        />
        <button
          className={`${styles.sendBtn} ${(!value.trim() && attachedFiles.length === 0) || disabled ? styles.sendDisabled : ''}`}
          onClick={handleSend}
          disabled={(!value.trim() && attachedFiles.length === 0) || disabled}
          aria-label={t("aria.send")}
        >
          <svg viewBox="0 0 20 20" fill="none" width="16" height="16">
            <path d="M3 10L17 3l-4 7 4 7L3 10z" fill="currentColor"/>
          </svg>
        </button>
        <button
          className={styles.clearBtn}
          onClick={onClear}
          disabled={disabled}
          aria-label={t("aria.clearHistory")}
          title={t("aria.clearHistory")}
        >
          <svg viewBox="0 0 24 24" fill="none" width="16" height="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6"/>
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
            <path d="M10 11v6"/>
            <path d="M14 11v6"/>
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
          </svg>
        </button>
        {disabled && (
          <button
            className={styles.stopBtn}
            onClick={onStop}
            aria-label={t("aria.stopGeneration")}
            title={t("aria.stopGeneration")}
          >
            <svg viewBox="0 0 20 20" fill="none" width="14" height="14">
              <rect x="4" y="4" width="12" height="12" rx="2" fill="currentColor"/>
            </svg>
          </button>
        )}
      </div>
      <p className={styles.hint}>{t("chat.hint")}</p>
    </div>
  );
}
