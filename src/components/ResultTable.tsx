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
  const isBrowserYear2027 = new Date().getFullYear() >= 2027;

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
            Please note that the above charges shown in the table do not include
            any fines or outstanding charges your vehicle might have incurred in
            its past/current visit to Singapore, and do not take into
            consideration the 10 VEP-fee free days (applicable for
            foreign-registered cars and motorcycles). Click{" "}
            <Link
              sx={linkStyle}
              href="https://www.onemotoring.lta.gov.sg/content/onemotoring/home/driving/entering_and_exiting_singapore/cars-and-motorcycles-registered-in-malaysia.html"
              target="_blank"
            >
              here
            </Link>{" "}
            to enquire VEP-fee free days.
            <br />
            <br />
            <strong>Disclaimers</strong>
            <br />• Please be advised that the information derived from this
            computation table is a rough indication on the payable fees/charges
            amount. It is subjected to change as may be required or determined
            by the authority. <br />
            <br />
            • DISCLAIMER OF LIABILITY: With respect to information available
            from this site, neither the Land Transport Authority nor any of
            their employees assumes any legal liability or responsibility for
            the accuracy, completeness, or usefulness of any information. Please
            note that the information in this computation table should not be
            taken against the provider/authority. <br />
            <br />• From 15 February 2017, all foreign-registered cars will have
            to pay a Reciprocal Road Charge (RRC) on a per-entry basis when they
            enter Singapore via Tuas and Woodlands checkpoints. The RRC will be
            collected together with the Vehicle Entry Permit (VEP), toll charges
            and fixed Electronic Road Pricing (ERP) fees upon departure at Tuas
            or Woodlands Checkpoint. <br />
            {!isBrowserYear2027 && (
              <>
                <br />• For all foreign-registered cars, you will automatically
                be on the fixed ERP fee scheme if no In-vehicle Unit (IU) is
                installed in your vehicle. An ERP fee of S$5 daily is payable if
                you use ERP-priced roads during the ERP operating hours. <br />
                <br />• For vehicles with IUs, please note that separate ERP
                charges will apply. Click{" "}
                <Link
                  sx={linkStyle}
                  href="https://www.onemotoring.lta.gov.sg/content/onemotoring/home/driving/ERP.html"
                  target="_blank"
                >
                  here
                </Link>{" "}
                to enquire ERP rates*. <br />
              </>
            )}
            <br />• From 1 January 2027, the revised VEP fees for
            foreign-registered cars and motorcycles will apply on weekdays
            (excluding Singapore public holidays). A flat-rate ERP fee will also
            apply on ERP operational days for all foreign-registered vehicles,
            except taxis, without On-Board Units (OBUs). Charges will be
            automatically deducetd from the Autopass's stored value when exiting
            Singapore. Visit the LTA OneMotoring website or refer to the news
            release for more information. Please click here to learn more about
            ERP and applicable charges. <br />
            <br />• From 1 January 2027, the ASEAN Public Service Vhicle Permit
            (PSVP) fee for Malaysia-registerd taxis entering Singapore will be
            increased to S$15 per trip, up from the current S$2 per month. Visit
            the LTA OneMotoring website or refer to the news release for more
            informaton. <br />
            <br />
            • All terms and conditions outlined in the application for the
            International Circulation Permit (ICP), Visitor's Permit (VP), ASEAN
            Goods Vehicle Permit (GVP) and ASEAN Public Service Vehicle Permit
            (PSVP) remains in force for other foreign-registered vehicles into
            Singapore, other than Vehicle Entry Permit (VEP) for
            foreign-registered cars and motorcycles. <br />
            <br />
            • Please note that the charges shown in this table do not include
            any fines or outstanding charges your vehicle might have incurred in
            its past/current visit to Singapore. <br />
            <br />
            • Foreign-registered vehicles detected at Woodlands or Tuas
            Checkpoint without valid LTA's VEP/GVP/PSVP approval email, Autopass
            card, insurance and road tax or are in violation of Singapore
            regulations will be turned back from Singapore. If the vehicle is
            found within Singapore, it would be subject to enforcement action
            including vehicle seizure.
            <br />
            <br />• Should you require any information on keeping or using a
            vehicle in Singapore, please log on to our{" "}
            <Link
              sx={linkStyle}
              href="https://www.onemotoring.lta.gov.sg/content/onemotoring/home/driving/entering_and_exiting_singapore.html"
              target="_blank"
            >
              website
            </Link>{" "}
            or call our hotlines at (02)-62255582 (from Malaysia) or at
            1800-2255-582 (for calls made in Singapore). <br />
            {!isBrowserYear2027 && (
              <>
                <br />* These rates are applicable to foreign-registered cars
                installed with IUs, otherwise, a flat rate of S$5 per day is
                payable irrespective of the number of gantries passed through on
                that day by the foreign-registered car. Please click{" "}
                <Link
                  sx={linkStyle}
                  href="https://www.onemotoring.lta.gov.sg/content/onemotoring/home/driving/ERP.html"
                  target="_blank"
                >
                  here
                </Link>{" "}
                to learn more about ERP and applicable charges.
              </>
            )}
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
