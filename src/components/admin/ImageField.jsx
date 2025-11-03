import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import MediaPicker from './MediaPicker';
import PropTypes from 'prop-types';

/**
 * ImageField Component
 * 
 * Form field for selecting images from media library
 * 
 * @param {string} label - Field label
 * @param {string} value - Current image URL
 * @param {function} onChange - Function called when image changes
 * @param {string} helperText - Helper text below the field
 */
const ImageField = ({ label, value, onChange, helperText }) => {
  const [isPickerOpen, setIsPickerOpen] = useState(false);

  const handleSelect = (url) => {
    onChange(url);
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>

      <div className="space-y-3">
        {/* Preview */}
        {value && (
          <div className="relative w-full h-48 rounded-lg overflow-hidden border border-gray-300">
            <img
              src={value}
              alt="Preview"
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Select Button */}
        <button
          type="button"
          onClick={() => setIsPickerOpen(true)}
          className="w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary transition-colors flex items-center justify-center gap-2 text-gray-600 hover:text-primary"
        >
          <ImageIcon className="w-5 h-5" />
          <span>{value ? 'Change Image' : 'Select Image'}</span>
        </button>

        {helperText && (
          <p className="text-sm text-gray-500">{helperText}</p>
        )}
      </div>

      {/* Media Picker Modal */}
      <MediaPicker
        isOpen={isPickerOpen}
        onClose={() => setIsPickerOpen(false)}
        onSelect={handleSelect}
        selectedUrl={value}
      />
    </div>
  );
};

ImageField.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  helperText: PropTypes.string,
};

export default ImageField;

