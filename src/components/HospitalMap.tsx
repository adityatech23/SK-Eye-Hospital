import { useCallback, useState } from 'react';
import {
  AdvancedMarker,
  APILoadingStatus,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';
import { useHospitalData } from '../context/HospitalDataContext.tsx';

function HospitalMapInner() {
  const { content } = useHospitalData();
  const status = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  const { lat, lng, isPlaceholderLocation } = content.profile.mapCoordinates;
  const center = { lat, lng };
  const externalMapsUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

  const handleClose = useCallback(() => setInfoOpen(false), []);

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-[#F3F8FC] p-6 text-center border border-[#DCE8F2] rounded-2xl">
        <MapPin className="w-8 h-8 text-[#1677C8] mb-3" />
        <p className="text-base font-semibold text-[#12304A]">
          {content.profile.name} Location Map
        </p>
        <p className="mt-1 text-sm text-[#475569] max-w-md">
          {content.profile.address}, {content.profile.cityStateZip}
        </p>
        <a
          href={externalMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1677C8] text-white text-sm font-medium hover:bg-[#125FA3] transition-colors"
        >
          Open in Google Maps
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden border border-[#DCE8F2] bg-[#F3F8FC]">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={center}
        defaultZoom={15}
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={center}
          title={content.profile.name}
          onClick={() => setInfoOpen(true)}
        >
          <Pin background="#1677C8" borderColor="#12304A" glyphColor="#FFFFFF" />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow anchor={marker} onCloseClick={handleClose} maxWidth={260}>
            <div className="p-1 text-left">
              <p className="text-sm font-semibold text-[#12304A]">{content.profile.name}</p>
              <p className="text-xs text-[#475569] mt-1">{content.profile.address}</p>
              {isPlaceholderLocation && (
                <p className="text-[11px] text-[#1677C8] mt-1">
                  Placeholder coordinates — update via Staff Content Review
                </p>
              )}
              <a
                href={externalMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#1677C8] hover:underline"
              >
                Get Directions
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}

export function HospitalMap({ className = '' }: { className?: string }) {
  const { content } = useHospitalData();
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const { lat, lng, isPlaceholderLocation } = content.profile.mapCoordinates;
  const externalMapsUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

  return (
    <div className={`flex flex-col ${className}`}>
      <div className="w-full h-[380px] md:h-[440px]">
        {apiKey ? (
          <APIProvider
            apiKey={apiKey}
            libraries={['marker']}
            language="en"
            region="IN"
          >
            <HospitalMapInner />
          </APIProvider>
        ) : (
          <div className="flex flex-col items-center justify-center h-full bg-[#F3F8FC] p-6 text-center border border-[#DCE8F2] rounded-2xl">
            <MapPin className="w-8 h-8 text-[#1677C8] mb-3" />
            <p className="text-base font-semibold text-[#12304A]">
              Google Maps API Key Required
            </p>
            <p className="mt-1 text-sm text-[#475569] max-w-md">
              Configure VITE_GOOGLE_MAPS_API_KEY to render the interactive map for{' '}
              {content.profile.name}.
            </p>
            <a
              href={externalMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1677C8] text-white text-sm font-medium hover:bg-[#125FA3] transition-colors"
            >
              View Coordinates in Google Maps
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        )}
      </div>
      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
        <span>
          {isPlaceholderLocation
            ? 'Map Pin Status: Placeholder coordinates awaiting exact hospital address update'
            : `Location Coordinates: ${lat.toFixed(4)}, ${lng.toFixed(4)}`}
        </span>
        <a
          href={externalMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-medium text-[#1677C8] hover:underline"
        >
          Open in Google Maps
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
