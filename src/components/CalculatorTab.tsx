import { Box, Link, List, ListItem, Typography } from "@mui/material";

import { CalculatorForm } from "@/components/CalculatorForm";
import { ResultTable } from "@/components/ResultTable";
import {
  changeListItemStyle,
  changeListStyle,
  formCardStyle,
  introParagraphStyle,
  linkStyle,
  pageHeaderStyle,
} from "@/components/calculatorFormStyles";
import { errorBannerSx } from "@/components/appStyles";
import type { FeeCalculator } from "@/hooks/useFeeCalculator";

const NEWS_RELEASE_URL =
  "https://www.lta.gov.sg/content/ltagov/en/newsroom/2026/2/news-releases/updates-foreign-registered-vehicles-entering-singapore.html";

export function CalculatorTab({ calculator }: { calculator: FeeCalculator }) {
  const { form, errors, result, resetVersion, set, submit, quickFill, clear } =
    calculator;

  return (
    <Box>
      <Box sx={{ "& > .MuiTypography-root": { marginBottom: "20px" } }}>
        <Typography component="h1" style={pageHeaderStyle}>
          Calculate Fees and Charges for Foreign Vehicles in Singapore
        </Typography>
        <Typography sx={introParagraphStyle}>
          Use the calculator to estiamte your vehicle's entry and exit tolls and
          other applicable charges before your next visit to Singapore.
        </Typography>
        <Typography sx={introParagraphStyle}>
          Note: The calculator provides an estiamte. Actual fees and charges may
          vary depending on changes made by the relevant authorities.
        </Typography>
        <Box>
          <Typography sx={{ ...introParagraphStyle, mb: 0 }}>
            <b>Changes to VEP and ERP fees from 1 January 2027</b>
            <br />
            As announced on 6 February 2026, the following changes will take
            effect from 1 January 2027:
          </Typography>
          <List sx={changeListStyle}>
            <ListItem sx={changeListItemStyle}>Revised daily VEP fee</ListItem>
            <ListItem sx={changeListItemStyle}>
              Removal of VEP-free days and hours for cars and motorcycles
            </ListItem>
            <ListItem sx={changeListItemStyle}>
              Daily flat-rate Electronic Road Pricing (ERP) fee on ERP
              operational days for foreign-registered vehicles without an
              On-Board Unit (OBU)
            </ListItem>
          </List>
        </Box>
        <Typography sx={introParagraphStyle}>
          Read the&nbsp;
          <Link sx={linkStyle} href={NEWS_RELEASE_URL} target="_blank">
            news release
          </Link>
          &nbsp;and refer to the relevant OneMotoring pages for more
          information.
        </Typography>

        <Typography sx={introParagraphStyle}>
          <b>Calculate your fees and charges</b>
        </Typography>
      </Box>

      <Box data-testid="calculator-card" sx={formCardStyle}>
        <CalculatorForm
          form={form}
          errors={errors}
          resetVersion={resetVersion}
          onFieldChange={set}
          onCalculate={submit}
          onQuickFill={quickFill}
          onReset={clear}
        />

        {result && !("error" in result) && <ResultTable result={result} />}

        {result && "error" in result && (
          <Box sx={{ ...errorBannerSx, marginTop: 2 }}>{result.error}</Box>
        )}
      </Box>
    </Box>
  );
}
