import { useState } from "react";
import { resourceUrl } from "../utils/urls";

export default function OrganizationBadge({
  src,
  label,
  monogram,
  large = false,
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const imageSrc = resourceUrl(src, { image: true });

  return (
    <span
      className={`organization-badge ${large ? "organization-badge-large" : ""}`}
      aria-label={`${label} logo`}
      title={label}
    >
      {imageSrc && !imageFailed ? (
        <img
          src={imageSrc}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <span aria-hidden="true">{monogram}</span>
      )}
    </span>
  );
}
