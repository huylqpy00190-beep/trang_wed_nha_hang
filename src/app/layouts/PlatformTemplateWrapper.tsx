import React from 'react';
import { PlatformFloatingBar } from '../../shared/components';
import { TemplateId } from '../../shared/models';

interface PlatformTemplateWrapperProps {
  templateId: TemplateId;
  children: React.ReactNode;
}

/**
 * Platform-level utility wrapper:
 * Does NOT impose any layout, header, or CSS on the template itself (Rule 8).
 * Only mounts the collapsible floating Gallery/Language switcher (which hides in preview iframe).
 */
export const PlatformTemplateWrapper: React.FC<PlatformTemplateWrapperProps> = ({
  templateId,
  children,
}) => {
  return (
    <>
      {children}
      <PlatformFloatingBar currentTemplateId={templateId} />
    </>
  );
};
