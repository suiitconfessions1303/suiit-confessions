import { Box, Typography, Button, Stack } from "@mui/material";
import { colors } from "../theme";
import { timeAgo } from "../utils";

const EyeIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
    <circle cx="12" cy="12" r="3"></circle>
  </svg>
);
const CheckIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);
const TrashIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="3 6 5 6 21 6"></polyline>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
  </svg>
);

export default function ConfessionTable({ items, onSelect, onPost, onDelete }) {
  return (
    <Box
      sx={{
        width: "100%",
        backgroundColor: "#13111a",
        borderRadius: "16px",
        border: `1px solid ${colors.line}`,
        overflow: "hidden",
      }}
    >
      {/* Header Row */}
      <Box
        sx={{
          display: "grid",
          // Adjusted columns to match the 4 headers perfectly
          gridTemplateColumns: "80px minmax(200px, 1fr) 150px 260px",
          alignItems: "center",
          px: 3,
          py: 2,
          borderBottom: `1px solid ${colors.line}`,
          backgroundColor: "#1a1622",
        }}
      >
        {["Sl. No.", "Confession (Preview)", "Received", "Actions"].map(
          (head) => (
            <Typography
              key={head}
              sx={{ color: colors.muted, fontSize: "14px", fontWeight: 500 }}
            >
              {head}
            </Typography>
          ),
        )}
      </Box>

      {/* Data Rows */}
      <Stack
        divider={
          <Box sx={{ height: "1px", backgroundColor: colors.line, mx: 3 }} />
        }
      >
        {items.map((item, index) => {
          const isPending = item.status === "Pending";

          // Truncate message to 40 characters
          const truncatedMessage =
            item.message.length > 40
              ? `${item.message.substring(0, 40)}...`
              : item.message;

          return (
            <Box
              key={item._id}
              sx={{
                display: "grid",
                // Must match header gridTemplateColumns
                gridTemplateColumns: "80px minmax(200px, 1fr) 150px 260px",
                alignItems: "center",
                px: 3,
                py: 2,
                transition: "background-color 0.2s",
                "&:hover": { backgroundColor: "rgba(255,255,255,0.02)" },
              }}
            >
              {/* ID */}
              <Typography
                sx={{
                  color: colors.textSoft,
                  fontSize: "14px",
                  fontWeight: 600,
                }}
              >
                #{items.length - index}
              </Typography>

              {/* Preview */}
              <Typography
                sx={{
                  color: colors.text,
                  fontSize: "14px",
                  pr: 2,
                }}
              >
                {truncatedMessage}
              </Typography>

              {/* Received */}
              <Typography sx={{ color: colors.muted, fontSize: "14px" }}>
                {timeAgo(item.submittedAt)}
              </Typography>

              {/* Actions */}
              <Stack
                direction="row"
                spacing={1.5}
                sx={{ alignItems: "center" }}
              >
                <Button
                  size="small"
                  startIcon={<EyeIcon />}
                  onClick={() => onSelect(item._id)}
                  sx={{
                    color: colors.textSoft,
                    backgroundColor: "#211d2b",
                    border: `1px solid ${colors.line}`,
                    textTransform: "none",
                    fontSize: "13px",
                    px: 2,
                    borderRadius: "8px",
                    "&:hover": { backgroundColor: "#2a2436" },
                  }}
                >
                  View
                </Button>

                {isPending && (
                  <Button
                    size="small"
                    startIcon={<CheckIcon />}
                    onClick={() => onPost?.(item._id)}
                    sx={{
                      color: "#fff",
                      backgroundColor: "#9d6bff",
                      textTransform: "none",
                      fontSize: "13px",
                      px: 2,
                      borderRadius: "8px",
                      "&:hover": { backgroundColor: "#8a55e6" },
                    }}
                  >
                    Post
                  </Button>
                )}

                {/* Delete Button styled like View */}
                <Button
                  size="small"
                  startIcon={<TrashIcon />}
                  onClick={() => onDelete(item._id)}
                  sx={{
                    color: "#f44336",
                    backgroundColor: "rgba(244, 67, 54, 0.08)",
                    border: `1px solid rgba(244, 67, 54, 0.2)`,
                    textTransform: "none",
                    fontSize: "13px",
                    px: 2,
                    borderRadius: "8px",
                    "&:hover": {
                      backgroundColor: "rgba(244, 67, 54, 0.15)",
                      borderColor: `rgba(244, 67, 54, 0.3)`,
                    },
                  }}
                >
                  Delete
                </Button>
              </Stack>
            </Box>
          );
        })}
      </Stack>
    </Box>
  );
}
