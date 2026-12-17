import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
} from "@mui/material";

import { buttonSx } from "@/components/appStyles";
import type { TestRunner } from "@/hooks/useTestRunner";
import type { SortBy, StatusFilter } from "@/utils/testRunner";

const FILTERS: {
  value: StatusFilter;
  label: string;
  on: string;
  off: string;
}[] = [
  { value: "all", label: "All", on: "text.secondary", off: "action.selected" },
  { value: "failed", label: "Failed", on: "error.main", off: "error.light" },
  { value: "running", label: "Running", on: "info.main", off: "info.light" },
  {
    value: "not-run",
    label: "Not Run",
    on: "text.secondary",
    off: "action.selected",
  },
  {
    value: "passed",
    label: "Passed",
    on: "success.main",
    off: "success.light",
  },
];

export function TestFilters({ runner }: { runner: TestRunner }) {
  const { statusFilter, sortBy, setStatusFilter, setSortBy } = runner;

  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        gap: 1,
        alignItems: "center",
        marginBottom: 1.5,
      }}
    >
      {FILTERS.map(({ value, label, on, off }) => (
        <Button
          variant="contained"
          color="primary"
          key={value}
          sx={{
            ...buttonSx,
            px: 1.75,
            py: 1,
            bgcolor: statusFilter === value ? on : off,
            color:
              statusFilter === value && value !== "not-run" && value !== "all"
                ? "common.white"
                : "text.primary",
          }}
          onClick={() => setStatusFilter(value)}
        >
          {label}
        </Button>
      ))}

      <FormControl size="small" sx={{ minWidth: 150, ml: "auto" }}>
        <InputLabel id="test-sort-label">Sort by</InputLabel>
        <Select
          labelId="test-sort-label"
          id="test-sort"
          label="Sort by"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortBy)}
        >
          <MenuItem value="id">Test ID</MenuItem>
          <MenuItem value="status">Status</MenuItem>
          <MenuItem value="delta">Largest Delta</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}
