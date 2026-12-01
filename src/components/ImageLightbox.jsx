import { useEffect, useRef } from 'react';

export default function ImageLightbox({ images, activeIndex, onClose, onChangeIndex }) {
  const dialogRef = useRef(null);
  const pressedOutsideRef = useRef(false);
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < images.length;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    const handleClose = () => onClose();
    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onChangeIndex((activeIndex - 1 + images.length) % images.length);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onChangeIndex((activeIndex + 1) % images.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, images.length, onChangeIndex]);

  const isPointerOutside = (e) => {
    const dialog = dialogRef.current;
    if (!dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  const handlePointerDown = (e) => {
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      pressedOutsideRef.current = isPointerOutside(e);
    }
  };

  const handlePointerUp = (e) => {
    if (
      !('closedBy' in HTMLDialogElement.prototype) &&
      pressedOutsideRef.current &&
      isPointerOutside(e)
    ) {
      dialogRef.current?.close();
    }
    pressedOutsideRef.current = false;
  };

  const currentImage = isOpen ? images[activeIndex] : null;

  return (
    <dialog
      ref={dialogRef}
      className="react-lightbox-dialog"
      aria-label="Gallery image preview"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      {...{ closedby: 'any' }}
    >
      {currentImage && (
        <div className="react-lightbox-frame">
          <button
            type="button"
            className="react-lightbox-close"
            aria-label="Close gallery preview"
            onClick={() => dialogRef.current?.close()}
          >
            <i className="fa fa-times" />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                className="react-lightbox-nav react-lightbox-prev"
                aria-label="Previous image"
                onClick={() => onChangeIndex((activeIndex - 1 + images.length) % images.length)}
              >
                <i className="fa fa-chevron-left" />
              </button>
              <button
                type="button"
                className="react-lightbox-nav react-lightbox-next"
                aria-label="Next image"
                onClick={() => onChangeIndex((activeIndex + 1) % images.length)}
              >
                <i className="fa fa-chevron-right" />
              </button>
            </>
          )}

          <img src={currentImage.src} alt={currentImage.alt || 'Gallery image'} />
        </div>
      )}
    </dialog>
  );
}
