import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

const LazyImage = ({
  placeholder = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjMTExIi8+Cjwvc3ZnPg==",
  className = "",
  alt,
  src,
  ...props
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleLoad = () => {
    setIsLoaded(true);
  };

  const handleError = () => {
    setHasError(true);
    setIsLoaded(true);
  };

  return (
    <div ref={imgRef} className={`relative overflow-hidden ${className}`}>
      {!isLoaded && (
        <motion.img
          className="absolute inset-0 w-full h-full object-cover blur-sm scale-110"
          animate={{ opacity: isLoaded ? 0 : 1 }}
          transition={{ duration: 0.3 }}
          initial={{ opacity: 1 }}
          src={placeholder}
          alt=""
        />
      )}

      {isInView && (
        <motion.img
          src={src}
          alt={alt}
          className={`w-full h-full object-cover transition-all duration-300 ${
            isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-105"
          }`}
          initial={{ opacity: 0, scale: 1.1 }}
          onLoad={handleLoad}
          onError={handleError}
          animate={{
            opacity: isLoaded ? 1 : 0,
            scale: isLoaded ? 1 : 1.1,
          }}
          transition={{
            ease: "easeOut",
            duration: 0.6,
          }}
          style={{
            willChange: isLoaded ? "auto" : "transform, opacity",
          }}
          {...props}
        />
      )}

      {hasError && (
        <motion.div
          className="absolute inset-0 bg-gray-800 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <span className="text-gray-400 text-sm">Image failed to load</span>
        </motion.div>
      )}
    </div>
  );
};

export default LazyImage;
