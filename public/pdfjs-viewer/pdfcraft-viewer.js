// PDFCraft additions to the PDF.js viewer, loaded by viewer.html.
(function () {
  const POINTS_PER_INCH = 72;
  const MIN_RESOLUTION = 150;
  const MAX_RESOLUTION = 300;
  // Limits for the images of one page and of one whole print job.
  const MAX_PAGE_PIXELS = 36e6;
  const MAX_JOB_PIXELS = 900e6;

  // Resolution for a print job: 300 dpi, less for large sheets and
  // long documents, never below the 150 dpi default of PDF.js.
  function printResolution(pages) {
    const areas = pages.map(({ width, height }) => (width * height) / POINTS_PER_INCH ** 2);
    const largest = Math.max(...areas);
    const total = areas.reduce((sum, area) => sum + area, 0);
    const limit = Math.sqrt(Math.min(MAX_PAGE_PIXELS / largest, MAX_JOB_PIXELS / total));
    return Math.max(MIN_RESOLUTION, Math.min(MAX_RESOLUTION, Math.floor(limit)));
  }

  let editors = null;

  window.pdfcraftViewer = {
    printResolution,
    // Finish text or a drawing that is still being edited.
    commitEditing() {
      editors?.commitOrRemove();
    },
  };

  // The viewer announces itself on the embedding page's document.
  function onViewerLoaded(event) {
    if (event.detail.source !== window) return;
    const app = window.PDFViewerApplication;
    const options = window.PDFViewerApplicationOptions;
    options.set('workerSrc', `${options.get('workerSrc')}?v=2`);

    const beforePrint = app.beforePrint;
    app.beforePrint = function () {
      window.pdfcraftViewer.commitEditing();
      if (this.pdfViewer.pageViewsReady) {
        options.set('printResolution', printResolution(this.pdfViewer.getPagesOverview()));
      }
      return beforePrint.call(this);
    };
    app.initializedPromise.then(() => {
      app.eventBus.on('annotationeditoruimanager', ({ uiManager }) => { editors = uiManager; });
    });
  }
  const host = window.parent.document;
  host.addEventListener('webviewerloaded', onViewerLoaded);
  window.addEventListener('pagehide', () => host.removeEventListener('webviewerloaded', onViewerLoaded));
})();
