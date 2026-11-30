'use client'

import { useRouter } from 'next/navigation'
import { useCallback, useEffect, useState } from 'react'
import { toast } from 'sonner'
import type { Event } from '~/app/utils/shared-types'
import {
  buildHouseholdsFromCsvRows,
  buildImportInvites,
  defaultImportEventIds,
  downloadGuestCsvTemplate,
  type GuestCsvRowOutput,
  type ParsedCsvRow,
  parseCsvFile,
} from '~/components/guest-list/guest-csv-import.schema'
import { Button } from '~/components/ui/button'
import { Checkbox } from '~/components/ui/checkbox'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '~/components/ui/dialog'
import { FileDropzone } from '~/components/ui/file-dropzone'
import { api } from '~/trpc/react'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type Step = 'upload' | 'preview'

type ValidRow = ParsedCsvRow & { valid: true; data: GuestCsvRowOutput }

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

type PreviewTableProps = { rows: ParsedCsvRow[] }

function PreviewTable({ rows }: PreviewTableProps) {
  return (
    <div className='max-h-80 overflow-auto rounded-md border'>
      <table className='w-full text-sm'>
        <thead className='sticky top-0 bg-muted'>
          <tr>
            {['#', 'First Name', 'Last Name', 'Household', 'Tag', 'Plus1', 'Status'].map((h) => (
              <th key={h} className='px-3 py-2 text-left font-medium text-muted-foreground'>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.rowNumber}
              className={
                row.valid ? 'border-border border-t' : 'border-border border-t bg-destructive/5'
              }
            >
              <td className='px-3 py-2 text-muted-foreground'>{row.rowNumber}</td>
              <td className='px-3 py-2'>{row.raw.firstName || '—'}</td>
              <td className='px-3 py-2'>{row.raw.lastName || '—'}</td>
              <td className='px-3 py-2 text-muted-foreground'>{row.raw.household || '—'}</td>
              <td className='px-3 py-2 text-muted-foreground'>{row.raw.tag || '—'}</td>
              <td className='px-3 py-2 text-muted-foreground'>
                {row.raw.plus1 === '1' ? 'Yes' : '—'}
              </td>
              <td className='px-3 py-2'>
                {row.valid ? (
                  <span className='font-medium text-success text-xs'>Valid</span>
                ) : (
                  <span className='font-medium text-destructive text-xs'>
                    {row.errors.join('; ')}
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Main dialog
// ---------------------------------------------------------------------------

type CsvUploadDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  events: Event[]
}

export function CsvUploadDialog({ open, onOpenChange, events }: CsvUploadDialogProps) {
  const router = useRouter()
  const [step, setStep] = useState<Step>('upload')
  const [parsedRows, setParsedRows] = useState<ParsedCsvRow[]>([])
  const [fileName, setFileName] = useState('')
  const [isParsing, setIsParsing] = useState(false)
  const [invitedEventIds, setInvitedEventIds] = useState<string[]>(() =>
    defaultImportEventIds(events)
  )

  const validRows = parsedRows.filter((r): r is ValidRow => r.valid)
  const invalidCount = parsedRows.length - validRows.length

  // Reset dialog state when it closes
  useEffect(() => {
    if (!open) {
      setStep('upload')
      setParsedRows([])
      setFileName('')
      setIsParsing(false)
      setInvitedEventIds(defaultImportEventIds(events))
    }
  }, [open, events])

  const tagsQuery = api.guestTag.getAll.useQuery(undefined, { enabled: open })
  const utils = api.useUtils()
  const createTagMutation = api.guestTag.create.useMutation()
  const [isCreatingTags, setIsCreatingTags] = useState(false)

  const bulkCreateMutation = api.household.bulkCreate.useMutation({
    onSuccess: ({ created, failed }) => {
      if (failed > 0) {
        toast.warning(
          `Imported ${created} household${created === 1 ? '' : 's'}, ${failed} skipped due to errors.`
        )
      } else {
        toast.success(`Successfully imported ${created} household${created === 1 ? '' : 's'}!`)
      }
      void utils.guestTag.getAll.invalidate()
      router.refresh()
      onOpenChange(false)
    },
    onError: (error) => {
      toast.error(error.message || 'Failed to import guests. Please try again.')
    },
  })

  const isImporting = isCreatingTags || bulkCreateMutation.isPending

  const handleClose = useCallback(() => {
    onOpenChange(false)
  }, [onOpenChange])

  const handleFile = useCallback(async (file: File) => {
    setFileName(file.name)
    setIsParsing(true)
    try {
      const rows = await parseCsvFile(file)
      setParsedRows(rows)
      setStep('preview')
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to parse CSV file'
      toast.error(message)
    } finally {
      setIsParsing(false)
    }
  }, [])

  const handleImport = async () => {
    if (validRows.length === 0) return
    const invites = buildImportInvites(events, invitedEventIds)
    const rows = validRows.map(({ data }) => data)

    const tagIdsByName: Record<string, string> = Object.fromEntries(
      (tagsQuery.data ?? []).map((tag) => [tag.name.toLowerCase(), tag.id])
    )
    // First spelling of each new tag name wins, e.g. "DKFR" over a later "dkfr"
    const missingTagNames = [
      ...new Map(
        rows.flatMap((row) => (row.tag ? [[row.tag.toLowerCase(), row.tag] as const] : []))
      ).entries(),
    ].filter(([key]) => tagIdsByName[key] === undefined)

    setIsCreatingTags(true)
    try {
      for (const [key, name] of missingTagNames) {
        const tag = await createTagMutation.mutateAsync({ name })
        tagIdsByName[key] = tag.id
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to create tags')
      return
    } finally {
      setIsCreatingTags(false)
    }

    bulkCreateMutation.mutate({
      households: buildHouseholdsFromCsvRows(rows, { invites, tagIdsByName }),
    })
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className='max-w-2xl'>
        {step === 'upload' ? (
          <>
            <DialogHeader>
              <DialogTitle>Import Guests from CSV</DialogTitle>
              <DialogDescription>
                Upload a CSV with Firstname, Lastname, Household, Tag and Plus1 columns. Rows with
                the same Household number are grouped together, and the first one is the primary
                contact. Plus1 = 1 adds an unnamed tag-along.
              </DialogDescription>
            </DialogHeader>

            <FileDropzone
              onFile={handleFile}
              accept={{ 'text/csv': ['.csv'] }}
              label='Drag & drop a CSV file, or click to browse'
              sublabel='.csv files only'
              disabled={isParsing}
            />

            <DialogFooter className='mt-2 flex-row items-center justify-between sm:justify-between'>
              <Button variant='ghost' size='sm' type='button' onClick={downloadGuestCsvTemplate}>
                Download Template
              </Button>
              <Button variant='outline' type='button' onClick={handleClose}>
                Cancel
              </Button>
            </DialogFooter>
          </>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Preview Import</DialogTitle>
              <DialogDescription>
                {fileName} &mdash; {validRows.length} valid row{validRows.length !== 1 ? 's' : ''}
                {invalidCount > 0 && (
                  <span className='text-destructive'>
                    {' '}
                    &middot; {invalidCount} row{invalidCount !== 1 ? 's' : ''} with errors (will be
                    skipped)
                  </span>
                )}
              </DialogDescription>
            </DialogHeader>

            <PreviewTable rows={parsedRows} />

            {events.length > 0 && (
              <fieldset className='space-y-2'>
                <legend className='font-medium text-sm'>Invite imported guests to</legend>
                {events.map((event) => (
                  <div key={event.id} className='flex items-center gap-2'>
                    <Checkbox
                      id={`import-invite-${event.id}`}
                      checked={invitedEventIds.includes(event.id)}
                      disabled={isImporting}
                      onCheckedChange={(checked) =>
                        setInvitedEventIds((prev) =>
                          checked === true
                            ? [...prev, event.id]
                            : prev.filter((id) => id !== event.id)
                        )
                      }
                    />
                    <label htmlFor={`import-invite-${event.id}`} className='text-sm'>
                      {event.name}
                    </label>
                  </div>
                ))}
              </fieldset>
            )}

            <DialogFooter className='mt-2 flex-row items-center justify-between sm:justify-between'>
              <Button
                variant='ghost'
                size='sm'
                type='button'
                onClick={() => setStep('upload')}
                disabled={isImporting}
              >
                Back
              </Button>
              <div className='flex gap-2'>
                <Button
                  variant='outline'
                  type='button'
                  onClick={handleClose}
                  disabled={isImporting}
                >
                  Cancel
                </Button>
                <Button
                  type='button'
                  onClick={handleImport}
                  disabled={validRows.length === 0 || isImporting}
                >
                  {isImporting
                    ? 'Importing…'
                    : `Import ${validRows.length} Guest${validRows.length !== 1 ? 's' : ''}`}
                </Button>
              </div>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
