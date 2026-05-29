import { useEffect, useState } from "react";

const GENERIC_PLACEHOLDER = "/images/placeholder-water-purifier.svg";

function placeholderFromSource(src) {
  if (!src) return GENERIC_PLACEHOLDER;
  const fileName = src.split("/").pop();
  const baseName = fileName?.replace(/\.[^.]+$/, "");
  return baseName ? `/images/${baseName}-placeholder.svg` : GENERIC_PLACEHOLDER;
}

export default function ProductImage({ src, alt, className }) {
  const [imageSrc, setImageSrc] = useState(src || GENERIC_PLACEHOLDER);
  const [fallbackStep, setFallbackStep] = useState(0);

  useEffect(() => {
    setImageSrc(src || GENERIC_PLACEHOLDER);
    setFallbackStep(0);
  }, [src]);

  const handleError = () => {
    if (fallbackStep === 0) {
      setImageSrc(placeholderFromSource(src));
      setFallbackStep(1);
      return;
    }

    if (fallbackStep === 1) {
      setImageSrc(GENERIC_PLACEHOLDER);
      setFallbackStep(2);
    }
  };

  return (
    <img
      src={imageSrc}
      alt={alt}
      loading="lazy"
      className={className}
      onError={handleError}
    />
  );
}
