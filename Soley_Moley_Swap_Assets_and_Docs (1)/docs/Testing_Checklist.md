# Testing record and final checks

## Completed during preparation

- Combined brand, style, and size filters returned the expected Timberland sample.
- Price-low-to-high sorting began at $35.
- An unmatched search showed an empty state; Reset restored 26 samples.
- Native dialog opened, closed with Escape, and exposed labeled controls.
- Saved favorite remained after a page refresh.
- New local listing accepted a new brand and appeared under Newest first.
- The new local listing could be deleted through its dialog.
- A non-HTTPS image URL displayed a useful validation error.
- Mobile menu opened and its aria-expanded state changed to true.
- Desktop, 820px tablet, and 390px phone layouts reviewed in Chromium.
- Static integrity check passed for files, internal links, IDs, labels, and JS syntax.

## Final manual checks to perform

- Open the public live demo and GitHub links while signed out.
- Recheck the hosted video and documentation URLs.
- Try Firefox and Safari, including native dialog and storage behavior.
- Try a real phone and tablet, including touch controls and the listing form.
- Tab through every page, save button, filter, and dialog control.
- Confirm form submission cannot pass with missing fields or invalid numbers.
- Check broken-image fallback, denied storage, corrupted storage, and multi-tab updates.
- Review captions, synthetic narration, and reflection before submitting.

The completed checks are a focused prototype review, not a claim of complete cross-browser coverage or accessibility certification.
