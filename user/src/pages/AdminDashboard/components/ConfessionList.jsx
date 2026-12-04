import { Box, useMediaQuery, useTheme } from "@mui/material";
import ConfessionListItem from "./ConfessionListItem";
import ConfessionTable from "./ConfessionTable";

export default function ConfessionList({ items, onSelect, onPost, onDelete }) {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));

  // Desktop: Table layout (like the screenshot)
  if (isDesktop) {
    return (
      <ConfessionTable
        items={items}
        onSelect={onSelect}
        onPost={onPost}
        onDelete={onDelete}
      />
    );
  }

  // Mobile / Tablet: Existing card grid (unchanged)
  return (
    <Box
      component="ul"
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, minmax(0, 1fr))",
          lg: "repeat(3, minmax(0, 1fr))",
        },
        gridAutoRows: "1fr",
        gap: 2,
        listStyle: "none",
        m: 0,
        p: { xs: 0, sm: 3 },
      }}
    >
      {items.map((item, index) => (
        <Box
          component="li"
          key={item._id}
          sx={{ display: "flex", minWidth: 0 }}
        >
          <ConfessionListItem
            item={item}
            number={items.length - index}
            onSelect={onSelect}
          />
        </Box>
      ))}
    </Box>
  );
}
