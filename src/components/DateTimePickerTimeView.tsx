import Box from "@mui/material/Box";
import type { SxProps, Theme } from "@mui/material/styles";
import { renderMultiSectionDigitalClockTimeView } from "@mui/x-date-pickers/timeViewRenderers";

/** Mirrors MUI's `@media (pointer: fine)` default so the variant check below matches the picker's own. */
export const DESKTOP_PICKER_MEDIA_QUERY = "@media (pointer: fine)";

/** Height (px) of the fixed header ("hat") above the hour / minute columns. */
const HAT_HEIGHT = 48;

/** MUI's own cap for the picker view height (px); the lists are re-capped below to leave room for the hat. */
const MUI_VIEW_HEIGHT = 336;

const HAT_LABELS = ["HH", "MM"] as const;

type TimeViewProps = Parameters<
  typeof renderMultiSectionDigitalClockTimeView
>[0];

const hatSx: SxProps<Theme> = {
  display: "grid",
  gridTemplateColumns: "repeat(2, 1fr)",
  height: HAT_HEIGHT,
  flexShrink: 0,
  borderBottom: 1,
  borderColor: "divider",
  bgcolor: "background.paper",
  "& > span": {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "0.875rem",
    fontWeight: 600,
    color: "text.secondary",
  },
  "& > span + span": {
    borderLeft: 1,
    borderColor: "divider",
  },
};

/**
 * Hour / minute columns with a fixed "HH | MM" header on top.
 *
 * The header sits outside the scrolling lists, so it stays put while the
 * columns scroll. It is purely visual (`aria-hidden`): each list already
 * carries its own "Hours" / "Minutes" accessible label from MUI.
 */
function TimeViewWithHat(props: TimeViewProps) {
  const { sx, ...clockProps } = props;
  const inheritedSx = Array.isArray(sx) ? sx : sx ? [sx] : [];

  return (
    // The picker lays the time view out as a grid item (`gridColumn: 3`), so
    // the layout rules in `sx` belong on this wrapper, not on the clock.
    <Box sx={{ gridColumn: 3, display: "flex", flexDirection: "column" }}>
      <Box aria-hidden="true" sx={hatSx} data-testid="time-picker-hat">
        {HAT_LABELS.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </Box>
      {renderMultiSectionDigitalClockTimeView({
        ...clockProps,
        sx: [
          ...inheritedSx,
          // Lists fill the popup minus the hat so the last entry stays reachable.
          {
            "& .MuiMultiSectionDigitalClockSection-root": {
              maxHeight: MUI_VIEW_HEIGHT - HAT_HEIGHT,
            },
          },
        ],
      })}
    </Box>
  );
}

/**
 * `viewRenderers` for DateTimePicker: swaps the default hour / minute columns
 * for the same columns with a fixed HH / MM header. Apply to desktop mode only
 * (touch devices use the analogue clock, which has no columns to label).
 */
export const timeViewRenderersWithHat = {
  hours: (props: TimeViewProps) => <TimeViewWithHat {...props} />,
  minutes: (props: TimeViewProps) => <TimeViewWithHat {...props} />,
};
