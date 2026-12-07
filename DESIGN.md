# Veira mobile design

Preserve the established Turkish interface: midnight #15182c surfaces, gold #e8ca79 actions, ivory #f7f1df headings and muted #c4c5d8 text. Georgia/serif display headings complement the existing sans-serif controls. Collage photos, torn paper and washi remain the signature artwork.

Premium uses a compact native dialog with two equally sized monthly/yearly options, clear localized recurring prices, a restore action and real policy links. No rotating headings or added ambient effects. Existing shared toast feedback is reused. Store-derived prices override Turkish reference prices. The purchase button stays unavailable until the selected store product loads.

PNG export belongs to the board export service: native file/share sheet on phones, a PNG download in browsers. Cancellation produces no false success. Never grant Premium from localStorage.

Board galleries share `BoardGalleryCard` and `.veira-template-card` in `veira-site/assets/veira-interface.css`. The existing `--workspace-accent` supplies a static 30% gold rim and 9% soft glow around previews; hover may strengthen it. No looping sparkle, blur filters or motion. Preview aspect ratios and layout remain fixed by the selected board format; light mode uses a quieter glow.

Gallery refinement: the complete card (preview, title, format and actions) receives a static gold halo with two shadows at 16%/10% of the shared accent. Preview edge borders are removed. A subtle panel fill and 7px inner spacing separate cards without hard outlines.


The board editor uses the existing workspace tokens and a canvas-first layout. BoardEditor owns three visible tool modes: photos, words and decorations. Photo crop positions (x/y in percent, zoom 1–2.5) live with each saved board, are shown in saved previews and are passed to PNG rendering. Mobile keeps a compact canvas visible above the controls; desktop uses adjacent canvas/tools. Bulk photo import preserves unsuccessful slots and reports errors. Save-and-return only leaves after a successful local save. Layer controls include non-drag movement, selection and a bounded undo history. Existing three free templates stay free; the four new goal-focused collages use existing Premium rules.

The approved Hayalimdeki Yaşam artwork is preserved as a full-resolution 1199×1312 PNG in a separate original-artwork template. It is a flattened design, explicitly labeled as such: embedded photos/text are not editable; users can add layers above it. Other selected board formats contain the image without cropping, with cream padding. The original-size option exports pixels identical to the source when no added layers exist. This is visual fidelity, not a claim of editable reconstruction.
