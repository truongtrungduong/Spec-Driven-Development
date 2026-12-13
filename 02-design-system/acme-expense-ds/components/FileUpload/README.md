# FileUpload

Attach receipts: a drag-and-drop zone on web, and *Take photo* (camera) + *Choose file* tiles on mobile, with a file list showing progress and errors.

**Web.** Click or drag; the zone highlights on hover and turns solid on drag-over. **Mobile.** *Take photo* is the primary tile and opens the rear camera (`capture="environment"`); *Choose file* opens the photo library / files. Both tiles are ≥ 88pt tall.
**States.** default, hover, focus, pressed / drag-over, disabled (claim already submitted), error (none attached, wrong type, too large), loading (reading the receipt). Each file row: uploaded (size + ✓), uploading (progress bar, cancel), failed (message, retry, remove).

**Consumer provides:** `files` `[{name, size, status: 'done'|'uploading'|'error', progress, error}]`, upload handlers, `accept` (default JPG, PNG, PDF), `error`, `platform`.

- Accept JPG, PNG, PDF up to 10 MB; say so in the hint, not only on failure.
- Failed files stay in the list with the reason until removed.
