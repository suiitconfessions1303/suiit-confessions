import { useState } from "react";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import DownloadIcon from "@mui/icons-material/Download";
import DeleteIcon from '@mui/icons-material/Delete';
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import { Box, Button, Chip, IconButton, Typography } from "@mui/material";
import { colors } from "../theme";
import { formatDateTime } from "../utils";
import { downloadConfessionCards } from "../downloadConfession";

/** One row of the details list: label on the left, value on the right (stacked on phones). */
function DetailRow({ label, value, last = false }) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", sm: "180px minmax(0, 1fr)" },
        columnGap: 3,
        rowGap: 0.5,
        py: 1.75,
        borderBottom: last ? "none" : `1px solid ${colors.line}`,
      }}
    >
      <Typography
        component="dt"
        sx={{ color: colors.muted, fontSize: "13px", fontWeight: 500 }}
      >
        {label}
      </Typography>
      <Typography
        component="dd"
        sx={{
          m: 0,
          color: colors.textSoft,
          fontSize: "14px",
          lineHeight: 1.6,
          overflowWrap: "anywhere",
        }}
      >
        {value}
      </Typography>
    </Box>
  );
}

export default function ConfessionDetail({ item, busy, onDelete, onClose }) {
  const meta = item.metadata || {};
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState("");

  const wordCount = item.message?.trim()
    ? item.message.trim().split(/\s+/).length
    : 0;

  async function handleDownload() {
    setDownloading(true);
    setDownloadError("");
    try {
      await downloadConfessionCards(item);
    } catch {
      setDownloadError("Couldn't create the card. Please try again.");
    } finally {
      setDownloading(false);
    }
  }

  const details = [
    {
      label: "Browser",
      value: `${meta.browserName || "Unknown"} ${meta.browserVersion || ""}`.trim(),
    },
    {
      label: "Operating system",
      value: `${meta.osName || "Unknown"} ${meta.osVersion || ""}`.trim(),
    },
    { label: "Device", value: meta.deviceType || "Unknown" },
    { label: "Submission ID", value: item._id },
    { label: "User agent", value: meta.userAgent || "Unavailable" },
  ];

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: 0,
        width: "100%",
        height: "100%",
        backgroundColor: colors.surface,
      }}
    >
      {/* Header */}
      <Box
        component="header"
        sx={{
          flexShrink: 0,
          position: "sticky",
          top: 0,
          zIndex: 2,
          p: { xs: 2, sm: 3 },
          borderBottom: `1px solid ${colors.line}`,
          backgroundColor: colors.surface,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: 1.5, sm: 2 },
            maxWidth: 820,
            mx: "auto",
          }}
        >
          <IconButton
            aria-label="Back to inbox"
            onClick={onClose}
            size="small"
            sx={{
              width: 36,
              height: 36,
              flexShrink: 0,
              color: colors.muted,
              border: `1px solid ${colors.line}`,
              borderRadius: "10px",
              "&:hover": {
                color: colors.text,
                backgroundColor: colors.accentBg,
                borderColor: colors.accent,
              },
              "&:focus-visible": {
                outline: `2px solid ${colors.accent}`,
                outlineOffset: 2,
              },
            }}
          >
            <ArrowBackIcon fontSize="small" />
          </IconButton>

          <Box sx={{ minWidth: 0, flexGrow: 1 }}>
            <Typography
              variant="h2"
              component="h2"
              sx={{
                fontSize: { xs: "17px", sm: "19px" },
                fontWeight: 600,
                lineHeight: 1.3,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              Confession
            </Typography>
            <Typography
              component="time"
              dateTime={item.submittedAt}
              sx={{
                display: "block",
                color: colors.muted,
                fontSize: "12.5px",
                lineHeight: 1.4,
                mt: 0.25,
              }}
            >
              Received {formatDateTime(item.submittedAt)}
            </Typography>
          </Box>

          <Chip
            icon={<VerifiedOutlinedIcon sx={{ fontSize: 16 }} />}
            label="Verified"
            size="small"
            sx={{
              display: { xs: "none", sm: "inline-flex" },
              flexShrink: 0,
              color: colors.textSoft,
              backgroundColor: colors.accentBg,
              border: `1px solid ${colors.line}`,
              fontWeight: 500,
              "& .MuiChip-icon": { color: colors.accent },
            }}
          />
        </Box>
      </Box>

      {/* Body */}
      <Box
        sx={{
          flexGrow: 1,
          minHeight: 0,
          overflowY: "auto",
          p: { xs: 2, sm: 3 },
          scrollbarWidth: "thin",
          scrollbarColor: `${colors.lineStrong} transparent`,
        }}
      >
        <Box sx={{ maxWidth: 820, mx: "auto" }}>
          {/* Message */}
          <Box component="section" aria-labelledby="confession-message">
            <Typography
              id="confession-message"
              component="h3"
              sx={{
                mb: 1.5,
                color: colors.textSoft,
                fontSize: "14px",
                fontWeight: 600,
              }}
            >
              Message
            </Typography>

            <Box
              sx={{
                p: { xs: 2.5, sm: 4 },
                borderRadius: "12px",
                border: `1px solid ${colors.lineStrong}`,
                borderLeft: `3px solid ${colors.accent}`,
                backgroundColor: colors.surfaceDeep,
              }}
            >
              <Typography
                sx={{
                  color: colors.text,
                  fontFamily: '"Playfair Display", Georgia, serif',
                  fontSize: { xs: "17px", sm: "20px", md: "21px" },
                  lineHeight: 1.75,
                  whiteSpace: "pre-wrap",
                  overflowWrap: "anywhere",
                  maxWidth: "68ch",
                }}
              >
                {item.message}
              </Typography>
            </Box>

            <Typography
              sx={{ mt: 1, color: colors.muted, fontSize: "12.5px" }}
            >
              {wordCount} {wordCount === 1 ? "word" : "words"}
            </Typography>
          </Box>

          {/* Details */}
          <Box component="section" aria-labelledby="confession-details" sx={{ mt: { xs: 4, sm: 5 } }}>
            <Typography
              id="confession-details"
              component="h3"
              sx={{
                mb: 1,
                color: colors.textSoft,
                fontSize: "14px",
                fontWeight: 600,
              }}
            >
              Submission details
            </Typography>

            <Box
              sx={{
                px: { xs: 2, sm: 3 },
                borderRadius: "12px",
                border: `1px solid ${colors.line}`,
              }}
            >
              <Box component="dl" sx={{ m: 0 }}>
                <DetailRow
                  label="Verified email"
                  value={item.email || "Unavailable"}
                />
                {details.map((d, i) => (
                  <DetailRow
                    key={d.label}
                    label={d.label}
                    value={d.value}
                    last={i === details.length - 1}
                  />
                ))}
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Footer */}
      <Box
        component="footer"
        sx={{
          flexShrink: 0,
          position: "sticky",
          bottom: 0,
          zIndex: 2,
          p: { xs: 2, sm: 3 },
          borderTop: `1px solid ${colors.line}`,
          backgroundColor: colors.surface,
        }}
      >
        <Box sx={{ maxWidth: 820, mx: "auto" }}>
          {downloadError && (
            <Typography
              role="alert"
              sx={{
                mb: 1.5,
                color: colors.danger,
                fontSize: "13px",
                fontWeight: 500,
              }}
            >
              {downloadError}
            </Typography>
          )}

          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "row", sm: "row" },
              alignItems: { xs: "stretch", sm: "center" },
              justifyContent: "space-between",
              gap: 1.5,
            }}
          >
            <Button
              variant="outlined"
              color="error"
              disabled={busy}
              startIcon={<DeleteIcon />}
              onClick={() => onDelete(item._id)}
              sx={{
                borderRadius: "10px",
                px: 2.5,
                py: 1,
                textTransform: "none",
                fontWeight: 600,
                borderColor: "rgba(244, 67, 54, 0.35)",
                "&:hover": {
                  borderColor: "#f44336",
                  backgroundColor: "rgba(244, 67, 54, 0.08)",
                },
              }}
            >
              {busy ? "Deleting…" : "Delete"}
            </Button>

            <Button
              variant="contained"
              disabled={downloading}
              startIcon={<DownloadIcon />}
              onClick={handleDownload}
              sx={{
                backgroundColor: colors.accent,
                color: "#170e26",
                borderRadius: "10px",
                px: 3,
                py: 1,
                textTransform: "none",
                fontWeight: 700,
                boxShadow: "none",
                "&:hover": {
                  backgroundColor: "#c0adff",
                  boxShadow: "none",
                },
                "&.Mui-disabled": {
                  backgroundColor: colors.accent,
                  color: "#170e26",
                  opacity: 0.5,
                },
              }}
            >
              {downloading ? "Preparing…" : "Download card"}
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}