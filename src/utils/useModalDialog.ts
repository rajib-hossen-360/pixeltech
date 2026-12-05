import { useEffect, useRef } from 'react';

/**
 * Attribute bag for `closedby="any"` cast cleanly for React 18 TypeScript definitions.
 */
export const DIALOG_LIGHT_DISMISS = { closedby: 'any' } as Record<string, string>;

/**
 * Synchronizes a native `<dialog>` element with React open state using `showModal()`,
 * native close/Esc handling, and a progressive-enhancement fallback for `closedby="any"`.
 */
export function useModalDialog(isOpen: boolean, onClose: () => void) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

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
    if (!dialog) return;

    const handleNativeClose = () => {
      onCloseRef.current();
    };

    dialog.addEventListener('close', handleNativeClose);

    // Fallback light-dismiss for browsers lacking `closedby="any"` (e.g. Safari)
    let cleanupLightDismiss: (() => void) | undefined;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (event: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        );
      };

      const onPointerDown = (event: PointerEvent) => {
        pressedOutside = isOutside(event);
      };

      const onPointerUp = (event: PointerEvent) => {
        if (pressedOutside && isOutside(event) && dialog.open) {
          dialog.close();
        }
        pressedOutside = false;
      };

      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      cleanupLightDismiss = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleNativeClose);
      cleanupLightDismiss?.();
    };
  }, []);

  return dialogRef;
}
