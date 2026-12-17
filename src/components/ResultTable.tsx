import { fmtDt, fmtDuration } from "@/utils/formatters";
import { CalculationResult } from "@/utils/calculations";
import { CUTOFF_2027 } from "@/config/constants";
import {
  isPublicHoliday,
  getPublicHolidayTitle,
  getCalendarDate,
  getDateDifferenceDays,
} from "@/utils/dateUtils";
import {
  Box,
  Card,
  CardContent,
  Link,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { resultStyles } from "@/utils/resultStyles";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { linkStyle } from "./calculatorFormStyles";
import { ChargeBreakdownTable } from "./ChargeBreakdownTable";

interface ResultTableProps {
  result: CalculationResult;
}

export function ResultTable({ result }: ResultTableProps) {
  const entryDt = new Date(result.entryDatetime);
  const departureDt = new Date(result.departDatetime);
  const entryDate = getCalendarDate(entryDt);
  const deptDate = getCalendarDate(departureDt);
  const totalDays = getDateDifferenceDays(entryDate, deptDate) + 1;
  const vehicleTypeLabels: Record<string, string> = {
    cars: "Car",
    motorcycles: "Motorcycle",
    vans: "Van / Light Goods Vehicle",
    heavyGoods: "Heavy Goods Vehicle",
    taxis: "Taxi",
    buses: "Bus",
  };
  const vehicleTypeLabel =
    vehicleTypeLabels[result.vehicleCategory] || result.vehicleCategory;
  let hasPublicHoliday = false;
  const holidayTitles = new Set<string>();
  for (let i = 0; i < totalDays; i++) {
    const d = new Date(entryDate);
    d.setDate(entryDate.getDate() + i);
    if (isPublicHoliday(d)) {
      hasPublicHoliday = true;
      const title = getPublicHolidayTitle(d);
      if (title) {
        holidayTitles.add(title);
      }
    }
  }
  const holidayTitlesText = Array.from(holidayTitles).join(", ");
  const straddlesBoundary = entryDt < CUTOFF_2027 && departureDt >= CUTOFF_2027;

  return (
    <Box data-testid="result-table" sx={resultStyles.wrapper}>
      <Box
        aria-hidden
        sx={{
          mb: 2,
          borderBottom: "1px solid #d9dde5",
          width: "100%",
        }}
      />

      {straddlesBoundary && (
        <Card sx={resultStyles.infoCard}>
          <CardContent sx={resultStyles.noticeContent}>
            <InfoOutlinedIcon sx={resultStyles.InfoIcon} />
            <span>
              <strong>
                Your trip straddles the 1 January 2027 rate change.
              </strong>{" "}
              <br />
              Duration of stay up to 31 December 2026 will be charged at current
              rates, and stay duration from 1 January 2027 will be charged at
              the new rates.
            </span>
          </CardContent>
        </Card>
      )}

      {totalDays > 14 && (
        <Card sx={resultStyles.infoCard}>
          <CardContent sx={resultStyles.noticeContent}>
            <InfoOutlinedIcon sx={resultStyles.InfoIcon} />
            For Foreign cars and motorcycles, please note that your vehicle is
            allowed in Singapore for up to 14 days from the date of your last
            entry, or up to the expiry date of your vehicle's insurance and road
            tax, whichever is earlier.
          </CardContent>
        </Card>
      )}

      {hasPublicHoliday && (
        <Card sx={resultStyles.infoCard}>
          <CardContent sx={resultStyles.noticeContent}>
            <InfoOutlinedIcon sx={resultStyles.InfoIcon} />
            The Date Range you chose contains{" "}
            {holidayTitlesText || "Public Holiday"}.
          </CardContent>
        </Card>
      )}

      <Typography variant="h6" sx={{ fontWeight: 700 }}>
        Result: For Foreign-registered vehicles only
      </Typography>

      {/* Form key info display */}
      <TableContainer sx={resultStyles.tableContainer}>
        <Table sx={resultStyles.tableStyle}>
          <TableHead>
            <TableRow sx={resultStyles.tableHead}>
              <TableCell sx={resultStyles.tableHeaderCell}>
                Information
              </TableCell>
              <TableCell
                sx={{ ...resultStyles.tableHeaderCell, textAlign: "right" }}
              ></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow sx={resultStyles.itemRow}>
              <TableCell
                sx={{ ...resultStyles.tableCell, ...resultStyles.itemCell }}
              >
                Vehicle Type
              </TableCell>
              <TableCell
                sx={{ ...resultStyles.tableCell, ...resultStyles.amountCell }}
              >
                {vehicleTypeLabel}
              </TableCell>
            </TableRow>
            <TableRow sx={resultStyles.itemRow}>
              <TableCell
                sx={{ ...resultStyles.tableCell, ...resultStyles.itemCell }}
              >
                Entry
              </TableCell>
              <TableCell
                sx={{ ...resultStyles.tableCell, ...resultStyles.amountCell }}
              >
                {fmtDt(entryDt, result.entryCheckpoint)}
              </TableCell>
            </TableRow>
            <TableRow sx={resultStyles.itemRow}>
              <TableCell
                sx={{ ...resultStyles.tableCell, ...resultStyles.itemCell }}
              >
                Departure
              </TableCell>
              <TableCell
                sx={{ ...resultStyles.tableCell, ...resultStyles.amountCell }}
              >
                {fmtDt(departureDt, result.departCheckpoint)}
              </TableCell>
            </TableRow>
            <TableRow sx={resultStyles.itemRow}>
              <TableCell
                sx={{ ...resultStyles.tableCell, ...resultStyles.itemCell }}
              >
                Duration of Stay
              </TableCell>
              <TableCell
                sx={{ ...resultStyles.tableCell, ...resultStyles.amountCell }}
              >
                {fmtDuration(totalDays)}
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>

      <ChargeBreakdownTable result={result} departureDt={departureDt} />

      <Box
        aria-hidden
        sx={{
          mt: 1.25,
          mb: 1.25,
          borderBottom: "1px solid #d9dde5",
          width: "100%",
        }}
      />

      <Card data-testid="disclaimer" sx={resultStyles.disclaimerCard}>
        <CardContent>
          <Typography component="p" sx={resultStyles.disclaimerContent}>
            <strong style={{ textDecoration: "underline" }}>
              Important Information
            </strong>
            <br />
            <br />
            <strong>Estimated Charges</strong>
            <br />
            Please be advised that the information derived from this computation
            table is a rough indication on the payable fees/charges amount. It
            is subjected to change as may be required or determined by the
            authority.
            <br />
            <br />
            <strong>Disclaimer of Liability</strong>
            <br />
            With respect to information available from this site, neither the
            Land Transport Authority nor any of their employees assumes any
            legal liability or responsibility for the accuracy, completeness, or
            usefulness of any information. Please note that the information in
            this computation table should not be taken against the
            provider/authority.
            <br />
            <br />
            For more information, please click on the following links: <br />
            <Link
              sx={linkStyle}
              href="https://www.onemotoring.lta.gov.sg/content/onemotoring/home/driving/entering_and_exiting_singapore/cars-and-motorcycles-registered-in-malaysia.html"
              target="_blank"
            >
              Cars and Motorcycles Registered in Malaysia
            </Link>{" "}
            <br />
            <Link
              sx={linkStyle}
              href="https://www.onemotoring.lta.gov.sg/content/onemotoring/home/driving/entering_and_exiting_singapore/foreign-vehicles-not-registered-in-malaysia.html"
              target="_blank"
            >
              Foreign Passengers Cars and Motorcycles not Registered in Malaysia
            </Link>{" "}
            <br />
            <Link
              sx={linkStyle}
              href="https://www.onemotoring.lta.gov.sg/content/onemotoring/home/driving/entering_and_exiting_singapore/buses--taxis-and-goods-vehicle-registered-in-asean-countries.html"
              target="_blank"
            >
              Buses, Taxis and Good Vehicles not Registered in ASEAN Countries
            </Link>{" "}
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
