'use client';

import AppIcon from '@/components/ui/AppIcon';
import React from 'react';
import { EntityKind, NewOrderCopy, ParsedEntity } from '@/data/newOrderMock';

const CHIP_STYLE: Record<EntityKind, { className: string; icon: string }> = {
  address: { className: 'bg-[#d3e4fe] text-[#0059bb]', icon: 'location_on' },
  name: { className: 'bg-[#d8e2ff] text-[#001a41]', icon: 'person' },
  phone: { className: 'bg-[#64ff92] text-[#00210b]', icon: 'call' },
  altPhone: { className: 'bg-[#bbf7d0] text-[#00210b]', icon: 'phone_forwarded' },
  cod: { className: 'bg-[#dce9ff] text-[#0b1c30] font-bold tabular-nums', icon: 'payments' },
  note: { className: 'bg-[#fef3c7] text-[#78350f]', icon: 'sticky_note_2' },
};

type Segment = { text: string; entity?: ParsedEntity };

function buildSegments(text: string, entities: ParsedEntity[]): Segment[] {
  const found = entities
    .map((entity) => ({ entity, start: text.indexOf(entity.match) }))
    .filter((item) => item.start >= 0 && item.entity.match.length > 0)
    .sort((a, b) => a.start - b.start);

  const segments: Segment[] = [];
  let cursor = 0;
  for (const { entity, start } of found) {
    if (start < cursor) continue; // overlapping match, skip it
    if (start > cursor) segments.push({ text: text.slice(cursor, start) });
    segments.push({ text: entity.match, entity });
    cursor = start + entity.match.length;
  }
  if (cursor < text.length) segments.push({ text: text.slice(cursor) });
  return segments;
}

interface ParsedEntityHighlightsProps {
  t: NewOrderCopy;
  sourceText: string;
  entities: ParsedEntity[];
}

export default function ParsedEntityHighlights({ t, sourceText, entities }: ParsedEntityHighlightsProps) {
  const segments = buildSegments(sourceText, entities);
  const visibleCount = segments.filter((s) => s.entity).length;

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-[#bbcbb9]/20">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[12px] uppercase text-[#565e74] font-bold tracking-wider">
          {t.parsedHighlights}
        </span>
        {visibleCount > 0 && (
          <span className="text-[12px] font-medium text-[#006d32] flex items-center gap-1">
            <AppIcon name="check_circle" className="text-[16px]" />
            {visibleCount} {t.entitiesDetected}
          </span>
        )}
      </div>

      <div className="p-4 bg-[#eff4ff] rounded-lg leading-loose text-[14px] text-[#0b1c30] border border-[#bbcbb9]/30 font-bangla">
        {visibleCount === 0 ? (
          <span className="text-[#565e74] text-[13px]">{t.noEntities}</span>
        ) : (
          segments.map((segment, i) => {
            if (!segment.entity) return <React.Fragment key={i}>{segment.text}</React.Fragment>;
            const style = CHIP_STYLE[segment.entity.kind];
            return (
              <span
                key={i}
                title={segment.entity.kind}
                className={`inline-flex items-center px-2 py-0.5 mx-0.5 rounded text-[13px] font-semibold border border-[#bbcbb9]/40 ${style.className}`}
              >
                <AppIcon name={style.icon} className="text-[14px] mr-1" />
                {segment.entity.label || segment.text}
              </span>
            );
          })
        )}
      </div>
    </div>
  );
}
