import React, { useMemo, useState } from 'react';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import worldAtlas from 'world-atlas/countries-110m.json';
import { COUNTRIES } from '../lib/countries';
import type { ParticipatingCountry } from '../types';

interface WorldMapProps {
  participatingCountries: ParticipatingCountry[];
  selectedCountry: string;
  onSelectCountry: (countryName: string) => void;
}

export const WorldMap: React.FC<WorldMapProps> = ({
  participatingCountries,
  selectedCountry,
  onSelectCountry,
}) => {
  const [hoveredName, setHoveredName] = useState<string | null>(null);

  const participatingByNumeric = useMemo(() => {
    const map = new Map<string, ParticipatingCountry>();
    for (const item of participatingCountries) {
      const info = COUNTRIES.find(
        (c) =>
          c.name.toLowerCase() === item.country.toLowerCase() ||
          c.code.toLowerCase() === item.countryCode.toLowerCase()
      );
      if (info) {
        map.set(info.numeric, item);
      }
    }
    return map;
  }, [participatingCountries]);

  const geographies = useMemo(() => {
    const topology = worldAtlas as unknown as Topology<{
      countries: GeometryCollection;
    }>;
    const fc = feature(topology, topology.objects.countries);
    const projection = geoNaturalEarth1().fitSize([920, 440], fc);
    const pathGenerator = geoPath().projection(projection);

    return fc.features.map((feat, idx) => {
      const idStr = String(feat.id ?? '').padStart(3, '0');
      const d = pathGenerator(feat) || '';
      const matchedCatalog = COUNTRIES.find((c) => c.numeric === idStr);
      const participating = participatingByNumeric.get(idStr);
      const label =
        participating?.country ||
        matchedCatalog?.name ||
        (feat.properties && typeof (feat.properties as { name?: string }).name === 'string'
          ? (feat.properties as { name: string }).name
          : '');
      return {
        key: `${idStr}-${idx}`,
        idStr,
        d,
        label,
        participating,
      };
    });
  }, [participatingByNumeric]);

  const hoveredParticipating = useMemo(() => {
    if (!hoveredName) return null;
    return participatingCountries.find(
      (p) => p.country.toLowerCase() === hoveredName.toLowerCase()
    );
  }, [hoveredName, participatingCountries]);

  return (
    <div className="rounded-2xl border border-[#C9DDF5] bg-white p-4 sm:p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="font-editorial text-xl text-[#172B55]">
            Participating Nations Map
          </h3>
          <p className="text-xs text-[#172B55]/70 mt-0.5">
            {participatingCountries.length > 0
              ? `${participatingCountries.length} ${
                  participatingCountries.length === 1 ? 'country has' : 'countries have'
                } shared approved voices. Click any highlighted country to explore.`
              : 'No countries highlighted yet — nations appear here once an approved message is received.'}
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs text-[#172B55]/75">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-xs bg-[#1746B8] inline-block" />
            Approved Voice
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-xs bg-[#E4F0FC] border border-[#C9DDF5] inline-block" />
            Awaiting First Voice
          </span>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-xl bg-[#F7FAFE] border border-[#E4F0FC]">
        <svg
          viewBox="0 0 920 440"
          className="w-full h-auto block"
          role="img"
          aria-label="Interactive world map of countries with approved Project Dignité messages"
        >
          <g>
            {geographies.map((geo) => {
              const isActive = Boolean(geo.participating);
              const isSelected =
                isActive &&
                selectedCountry.toLowerCase() === geo.participating!.country.toLowerCase();

              return (
                <path
                  key={geo.key}
                  d={geo.d}
                  fill={
                    isSelected
                      ? '#172B55'
                      : isActive
                        ? '#1746B8'
                        : '#E4F0FC'
                  }
                  stroke={isActive ? '#FFFFFF' : '#C9DDF5'}
                  strokeWidth={isSelected ? 1.4 : 0.7}
                  className={
                    isActive
                      ? 'cursor-pointer transition-colors duration-150 hover:fill-[#172B55]'
                      : 'transition-colors duration-150'
                  }
                  onMouseEnter={() => {
                    if (geo.label) setHoveredName(geo.label);
                  }}
                  onMouseLeave={() => setHoveredName(null)}
                  onClick={() => {
                    if (geo.participating) {
                      onSelectCountry(
                        isSelected ? 'All' : geo.participating.country
                      );
                    }
                  }}
                />
              );
            })}
          </g>
        </svg>

        {hoveredName && (
          <div className="pointer-events-none absolute bottom-3 left-3 rounded-lg bg-[#172B55]/95 px-3 py-1.5 text-xs text-white shadow-sm">
            {hoveredParticipating ? (
              <span>
                {hoveredParticipating.countryFlag} {hoveredParticipating.country} ·{' '}
                {hoveredParticipating.count}{' '}
                {hoveredParticipating.count === 1 ? 'message' : 'messages'}
              </span>
            ) : (
              <span>{hoveredName} · Awaiting first approved message</span>
            )}
          </div>
        )}
      </div>

      {participatingCountries.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectCountry('All')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              selectedCountry === 'All'
                ? 'bg-[#1746B8] text-white'
                : 'bg-[#E4F0FC] text-[#172B55] hover:bg-[#C9DDF5]'
            }`}
          >
            All Participating ({participatingCountries.length})
          </button>
          {participatingCountries.map((pc) => {
            const active = selectedCountry.toLowerCase() === pc.country.toLowerCase();
            return (
              <button
                key={pc.country}
                type="button"
                onClick={() => onSelectCountry(active ? 'All' : pc.country)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#172B55] text-white'
                    : 'bg-[#F7FAFE] border border-[#C9DDF5] text-[#172B55] hover:bg-[#E4F0FC]'
                }`}
              >
                {pc.countryFlag} {pc.country} ({pc.count})
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
