'use client';

import React, { useEffect } from 'react';
import { Modal as BootstrapModal } from 'react-bootstrap';

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  className = '',
  footer,
  showFooter = true,
  showHeader = true,
  showCloseButton = true
}) {
  return (
    <BootstrapModal
      show={isOpen}
      onHide={onClose}
      centered
      backdrop="static"
      keyboard={true}
      className={className}
    >
      {showHeader && (
        <BootstrapModal.Header>
          {title && <BootstrapModal.Title as="h3">{title}</BootstrapModal.Title>}
          {showCloseButton && (
            <button type="button" className="btn-x-close" onClick={onClose}>
              <i className="icon-cross" />
            </button>
          )}
        </BootstrapModal.Header>
      )}

      {(!showHeader && showCloseButton) && (
        <BootstrapModal.Header className='d-flex justify-content-end'>
          <button type="button" className="btn-x-close" onClick={onClose}>
            <i className="icon-cross" />
          </button>
        </BootstrapModal.Header>
      )}

      <BootstrapModal.Body>{children}</BootstrapModal.Body>

      {showFooter && (
        <BootstrapModal.Footer>
          {footer || (
            <>
              <button type="button" className="btn btn-outline-primary" onClick={onClose}>
                Cancel
              </button>
              <button type="button" className="btn btn-primary">
                Save
              </button>
            </>
          )}
        </BootstrapModal.Footer>
      )}
    </BootstrapModal>
  );
}
