import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Navigation, Search, X } from 'lucide-react';
import { geocodeAddress, getCurrentLocation, createAddressAutocomplete, LocationData } from '../../utils/geolocation';

interface LocationPickerProps {
  value: string;
  onChange: (location: LocationData) => void;
  placeholder?: string;
  className?: string;
  required?: boolean;
}

const LocationPicker: React.FC<LocationPickerProps> = ({
  value,
  onChange,
  placeholder = "Enter address",
  className = "",
  required = false
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);

  useEffect(() => {
    const initializeAutocomplete = async () => {
      if (inputRef.current) {
        try {
          const autocomplete = createAddressAutocomplete(
            inputRef.current,
            (place) => {
              if (place.geometry && place.geometry.location) {
                const locationData: LocationData = {
                  address: place.formatted_address || place.name || '',
                  coordinates: {
                    lat: place.geometry.location.lat(),
                    lng: place.geometry.location.lng()
                  },
                  placeId: place.place_id,
                  formattedAddress: place.formatted_address
                };
                onChange(locationData);
                setShowSuggestions(false);
              }
            }
          );
          autocompleteRef.current = autocomplete;
        } catch (error) {
          console.error('Failed to initialize autocomplete:', error);
        }
      }
    };

    initializeAutocomplete();
  }, [onChange]);

  const handleUseCurrentLocation = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const position = await getCurrentLocation();
      const locationData: LocationData = {
        address: `Current Location (${position.lat.toFixed(4)}, ${position.lng.toFixed(4)})`,
        coordinates: position
      };
      onChange(locationData);
    } catch (error) {
      setError('Unable to get your current location. Please enter an address manually.');
      console.error('Geolocation error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleManualGeocode = async () => {
    if (!value.trim()) return;

    setIsLoading(true);
    setError(null);

    try {
      const result = await geocodeAddress(value);
      if (result) {
        const locationData: LocationData = {
          address: result.formattedAddress,
          coordinates: result.coordinates,
          placeId: result.placeId,
          formattedAddress: result.formattedAddress,
          city: result.city,
          state: result.state,
          country: result.country,
          postalCode: result.postalCode
        };
        onChange(locationData);
      } else {
        setError('Address not found. Please try a different address.');
      }
    } catch (error) {
      setError('Failed to find the address. Please try again.');
      console.error('Geocoding error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    onChange({
      address: newValue,
      coordinates: { lat: 0, lng: 0 }
    });
    setShowSuggestions(newValue.length > 2);
  };

  const handleSuggestionClick = (suggestion: string) => {
    onChange({
      address: suggestion,
      coordinates: { lat: 0, lng: 0 }
    });
    setShowSuggestions(false);
    handleManualGeocode();
  };

  return (
    <div className={`relative ${className}`}>
      <div className="relative">
        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={handleInputChange}
          placeholder={placeholder}
          className="w-full pl-10 pr-20 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          required={required}
        />
        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex space-x-1">
          <button
            type="button"
            onClick={handleUseCurrentLocation}
            disabled={isLoading}
            className="p-1 text-gray-400 hover:text-blue-600 transition-colors disabled:opacity-50"
            title="Use current location"
          >
            <Navigation className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleManualGeocode}
            disabled={isLoading || !value.trim()}
            className="p-1 text-gray-400 hover:text-blue-600 transition-colors disabled:opacity-50"
            title="Search address"
          >
            <Search className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Loading indicator */}
      {isLoading && (
        <div className="absolute right-12 top-1/2 transform -translate-y-1/2">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
        </div>
      )}

      {/* Error message */}
      {error && (
        <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded text-red-600 text-sm flex items-center">
          <X className="w-4 h-4 mr-2" />
          {error}
        </div>
      )}

      {/* Suggestions dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-48 overflow-y-auto">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => handleSuggestionClick(suggestion)}
              className="w-full px-4 py-2 text-left hover:bg-gray-50 text-sm"
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LocationPicker;
