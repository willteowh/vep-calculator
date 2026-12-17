import { Box, GlobalStyles } from "@mui/material";

import { CalculatorTab } from "@/components/CalculatorTab";
import { wrapSx } from "@/components/appStyles";
import { useFeeCalculator } from "@/hooks/useFeeCalculator";

export default function VEPCalculator() {
  const calculator = useFeeCalculator();

  return (
    <>
      <GlobalStyles
        styles={{
          "@keyframes spin": {
            "0%": { transform: "rotate(0deg)" },
            "100%": { transform: "rotate(360deg)" },
          },
        }}
      />
      <Box sx={wrapSx}>
        <CalculatorTab calculator={calculator} />
      </Box>
    </>
  );
}
