import { useEffect } from 'react';
import { IconButton } from './Button';

export function Modal({ title, onClose, children }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-space-md">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-surface-container-lowest rounded-2xl p-space-lg shadow-xl">
        <div className="flex items-center justify-between mb-space-md">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">{title}</h2>
          <IconButton icon="close" label="Cerrar" iconClass="" onClick={onClose} />
        </div>
        {children}
      </div>
    </div>
  );
}

// Modal de crear/editar controlado por useEditor(): el título cambia según se cree o se edite
export function EditorModal({ editor, newTitle, editTitle, children }) {
  if (!editor.isOpen) return null;
  return (
    <Modal title={editor.isNew ? newTitle : editTitle} onClose={editor.close}>
      {children}
    </Modal>
  );
}
