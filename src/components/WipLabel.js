import React from 'react';

// Tag values that mark a project as still in development (hr / en).
export const WIP_LABELS = ['U izradi', 'In development'];

// "U izradi" marker: a small strip of yellow-and-black roadworks tape whose
// stripes slowly slide, followed by the label. Used in the /projekti card tag
// row and on the project detail page.
function WipLabel({ label, className = '' }) {
  return (
    <span className={`wip-label ${className}`.trim()}>
      <span className="wip-label-tape" aria-hidden="true" />
      {label}
    </span>
  );
}

export default WipLabel;
