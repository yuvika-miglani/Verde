import React from 'react';
import { motion } from 'framer-motion';
import './RollingGallery.css';

const RollingGallery = () => {
  const galleryItems = [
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" },
    { id: 1, title: "Urban Planning", image: "🏙️" },
    { id: 2, title: "CO₂ Mapping", image: "🌍" },
    { id: 3, title: "Green Architecture", image: "🏛️" },
    { id: 4, title: "Sustainability", image: "🌱" },
    { id: 5, title: "Data Analytics", image: "📊" },
    { id: 6, title: "3D Visualization", image: "📐" },
  ];

  return (
    <div className="rolling-gallery">
      <div className="gallery-track">
        {[...galleryItems, ...galleryItems].map((item, index) => (
          <motion.div
            key={`${item.id}-${index}`}
            className="gallery-item"
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="gallery-image">{item.image}</div>
            <div className="gallery-title">{item.title}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};


export default RollingGallery;
